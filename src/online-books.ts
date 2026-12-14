export interface OnlineBook {
  discoveryOnly?: boolean;
  id: number;
  title: string;
  author: string;
  languages: string[];
  subjects: string[];
  copyright: boolean | null;
  readable: boolean;
  source: string;
}
export interface OnlineSection {
  book: OnlineBook;
  index: number;
  count: number;
  text: string;
  source: string;
}
export async function onlineGet<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`/api/gutenberg/${path}`, {
    signal,
    cache: "no-store",
  });
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw Error(
      "The online reader needs the local app server. Open the Gutenberg edition to keep reading.",
    );
  const result = await response.json();
  if (!response.ok)
    throw Error(result.error ?? "The online library is unavailable.");
  return result;
}
export const gutenbergId = (source: string) =>
  source.match(/(?:epub|files|ebooks)\/(\d+)/)?.[1];
export const gutenbergPage = (source: string) => {
  const id = gutenbergId(source);
  return id ? `https://www.gutenberg.org/ebooks/${id}` : source;
};
