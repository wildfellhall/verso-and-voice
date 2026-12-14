// Verify catalog metadata; retrieve books in memory and retain only bounded research excerpts.
import { readFileSync, writeFileSync } from 'node:fs';
import { createBookService } from '../server/gutenberg.mjs';
const service = createBookService();
const rows = JSON.parse(readFileSync('research/gutenberg/balanced-candidates.json','utf8'));
const result=[];
for (const [key,id,wanted,grade,genre] of rows) {
 try {
  const metadata=await service.meta(id);
  result.push({key,id,wanted,grade,genre,metadata});
  console.log(JSON.stringify({key,id,title:metadata.title,author:metadata.author,publicDomain:!metadata.copyright}));
 } catch(e) { result.push({key,id,wanted,error:e.message}); console.log(key,e.message); }
}
writeFileSync('research/gutenberg/balanced-metadata.json',JSON.stringify(result,null,2)+'\n');
