import test from "node:test";
import assert from "node:assert/strict";
import {
  createBookService,
  gutenbergMiddleware,
  validId,
} from "../server/gutenberg.mjs";
const raw =
  "The Project Gutenberg eBook of Example\nNotice before text\n*** START OF THE PROJECT GUTENBERG EBOOK EXAMPLE ***\nA line of words.\nA second line.\n\n" +
  "Paragraph of reading. ".repeat(350) +
  "\n\nLast paragraph.\n*** END OF THE PROJECT GUTENBERG EBOOK EXAMPLE ***\nProject Gutenberg License\nKeep the notice.";
const rdf = ({
  rights = "Public domain in the USA.",
  readable = true,
  id = 11,
} = {}) => `<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:pgterms="http://www.gutenberg.org/2009/pgterms/" xmlns:dcterms="http://purl.org/dc/terms/">
<pgterms:ebook rdf:about="ebooks/${id}">
<dcterms:title>Example &amp; Reading</dcterms:title>
<dcterms:creator><pgterms:agent><pgterms:name>An Author</pgterms:name></pgterms:agent></dcterms:creator>
<dcterms:language><rdf:Description><rdf:value>en</rdf:value></rdf:Description></dcterms:language>
<dcterms:subject><rdf:Description><rdf:value>Fiction</rdf:value></rdf:Description></dcterms:subject>
<dcterms:rights>${rights ?? ""}</dcterms:rights>
<dcterms:hasFormat><pgterms:file><dcterms:format><rdf:Description><rdf:value>${readable ? "text/plain; charset=utf-8" : "application/epub+zip"}</rdf:value></rdf:Description></dcterms:format></pgterms:file></dcterms:hasFormat>
</pgterms:ebook></rdf:RDF>`;
const opds = `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom">
<link rel="next" href="https://www.gutenberg.org/ebooks/search.opds/?query=title&amp;start_index=26"/>
<entry><id>https://www.gutenberg.org/ebooks/author/1.opds</id><title>Authors</title></entry>
<entry><id>https://www.gutenberg.org/ebooks/11.opds</id><title>Example &amp; Reading</title><content type="text">An Author</content><summary>Unreviewed generated summary</summary></entry>
</feed>`;
function fixture(overrides = {}) {
  const calls = [];
  const fetcher = async (url) => {
    calls.push(url);
    if (url.endsWith(".rdf"))
      return new Response(rdf(overrides), {
        headers: { "Content-Type": "application/rdf+xml" },
      });
    return new Response(raw, { headers: { "Content-Type": "text/plain" } });
  };
  return { calls, service: createBookService(fetcher) };
}
test("on-demand reading returns only the requested section, coalesces requests and keeps source notices", async () => {
  const { service, calls } = fixture();
  const [a, b] = await Promise.all([
    service.section("11", 0),
    service.section("11", 1),
  ]);
  assert.equal(a.index, 0);
  assert.equal(b.index, 1);
  assert.ok(a.count > 1);
  assert.ok(!a.text.includes("Last paragraph"));
  assert.equal(calls.length, 2);
  assert.deepEqual(a.book.languages, ["en"]);
  assert.deepEqual(a.book.subjects, ["Fiction"]);
  assert.equal(a.book.author, "An Author");
  assert.ok(!JSON.stringify(a).includes("Keep the notice"));
  const note = await service.notice("11");
  assert.match(note.notice, /Notice before text/);
  assert.match(note.notice, /Keep the notice/);
  assert.deepEqual((await service.find("11", "Last paragraph")).matches, [2]);
  assert.equal(calls.length, 2);
});
test("unknown copyright status and missing text formats do not silently become readable", async () => {
  for (const value of ["Copyrighted", null]) {
    const { service, calls } = fixture({ rights: value });
    await assert.rejects(service.section("11"), { status: 422 });
    assert.equal(calls.length, 1);
  }
  const { service } = fixture({
    readable: false,
  });
  await assert.rejects(service.section("11"), { status: 422 });
});
test("only numeric Gutenberg identifiers and fixed provider hosts can be fetched", async () => {
  const { service, calls } = fixture();
  for (const id of ["../11", "11?q=x", "http://127.0.0.1", "0", "-1", "1.2"]) {
    assert.equal(validId(id), false);
    await assert.rejects(service.section(id));
  }
  await assert.rejects(service.search("https://example.com/private"));
  await assert.rejects(service.section("11", -1));
  assert.equal(calls.length, 0);
});
test("a failed mirror falls back to another listed mirror and rejects incomplete text", async () => {
  let mirrorCalls = 0;
  const service = createBookService(async (url) => {
    if (url.endsWith(".rdf")) return new Response(rdf());
    mirrorCalls++;
    return mirrorCalls === 1
      ? new Response("Down", { status: 503 })
      : new Response(raw);
  });
  const value = await service.section("11");
  assert.equal(mirrorCalls, 2);
  assert.match(value.source, /mirror.cs.odu.edu/);
  const bad = createBookService(
    async (url) =>
      new Response(url.endsWith(".rdf") ? rdf() : "Incomplete text"),
  );
  await assert.rejects(bad.section("11"));
});
test("search uses metadata only and exposes no generated summaries or arbitrary provider URLs", async () => {
  const calls = [];
  const service = createBookService(async (url) => {
    calls.push(url);
    return new Response(opds);
  });
  const result = await service.search("a title", 1);
  assert.equal(calls.length, 1);
  assert.equal(new URL(calls[0]).hostname, "www.gutenberg.org");
  assert.equal(new URL(calls[0]).searchParams.get("query"), "a title");
  assert.equal(result.results.length, 1);
  assert.equal(result.results[0].title, "Example & Reading");
  assert.equal(result.results[0].discoveryOnly, true);
  assert.equal(result.results[0].copyright, null);
  assert.equal(result.more, true);
  await service.search("a title", 2);
  assert.equal(new URL(calls[1]).searchParams.get("start_index"), "26");
  assert.equal(result.results[0].summaries, undefined);
  assert.equal(result.results[0].source, "https://www.gutenberg.org/ebooks/11");
});
test("HTTP reader responses prohibit persistent browser caching and reject writes", async () => {
  const { service } = fixture(),
    middleware = gutenbergMiddleware(service);
  async function run(method, url) {
    const headers = {};
    let body;
    const res = {
      setHeader: (k, v) => (headers[k] = v),
      end: (s) => (body = JSON.parse(s)),
      statusCode: 200,
    };
    await middleware({ method, url }, res, () =>
      assert.fail("unexpected fallback"),
    );
    return { headers, body, status: res.statusCode };
  }
  const result = await run("GET", "/api/gutenberg/books/11/section?index=0");
  assert.equal(result.headers["Cache-Control"], "no-store");
  assert.equal(result.status, 200);
  assert.equal(result.body.index, 0);
  assert.equal((await run("POST", "/api/gutenberg/books/11")).status, 405);
});

test("Gutenberg page links retrieve only the named record, and XML entity declarations are rejected", async () => {
  const { service, calls } = fixture();
  const result = await service.search("https://www.gutenberg.org/ebooks/11");
  assert.equal(result.results[0].id, 11);
  assert.equal(calls.length, 1);
  assert.equal(calls[0], "https://gutenberg.pglaf.org/cache/epub/11/pg11.rdf");
  for (const body of [
    rdf({ id: 12 }),
    '<!DOCTYPE root [<!ENTITY xxe SYSTEM="file:///etc/passwd">]>' + rdf(),
  ]) {
    const bad = createBookService(async () => new Response(body));
    await assert.rejects(bad.meta("11"));
  }
});

test("book memory is bounded and an evicted text is fetched again", async () => {
  const calls = [];
  const service = createBookService(
    async (url) => {
      calls.push(url);
      return new Response(
        url.endsWith(".rdf")
          ? rdf({ id: Number(url.match(/pg(\d+)\.rdf/)[1]) })
          : raw,
      );
    },
    { maxBooks: 1 },
  );
  await service.section("11");
  await service.section("12");
  await service.section("11");
  assert.equal(calls.filter((url) => url.endsWith(".txt")).length, 3);
  assert.equal(calls.filter((url) => url.endsWith(".rdf")).length, 2);
});
