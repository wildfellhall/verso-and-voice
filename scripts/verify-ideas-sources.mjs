import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createBookService} from '../server/gutenberg.mjs';
const books=JSON.parse(readFileSync('src/ideas-books.json','utf8'));
const normalize=s=>s.replace(/\s+/g,' ').trim();
const service=createBookService();
const checks=[];
for(const book of books){
 const id=book.source.match(/epub\/(\d+)/)[1],metadata=await service.meta(id);
 let text,source;
 for(const base of ['https://gutenberg.pglaf.org/cache/epub','https://mirror.cs.odu.edu/gutenberg-epub']){
  try {source=`${base}/${id}/pg${id}.txt`;const r=await fetch(source,{signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error(String(r.status));text=await r.text();break;}catch(e){if(base.includes('odu'))throw e;}
 }
 const matches=normalize(text).includes(normalize(book.excerpt));
 if(!matches||metadata.copyright!==false||!metadata.languages.includes('en'))throw Error(`Source mismatch: ${book.id}`);
 const check={id:book.id,edition:Number(id),checked:'2026-12-13',source,matched:matches,copyright:metadata.copyright,languages:metadata.languages,sha256:createHash('sha256').update(text).digest('hex')};
 checks.push(check);console.log(book.id, 'pass');
}
writeFileSync('research/gutenberg/ideas-verification.json',JSON.stringify(checks,null,2)+'\n');
console.log('Verified excerpts in memory; no complete book files saved.');
