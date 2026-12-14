// Research selected passages in memory; never save complete book files.
import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createBookService } from '../server/gutenberg.mjs';
const service=createBookService();
const selections=[
 ['udolpho',3268,'On the pleasant banks'],['candide',19942,'Pangloss was professor'],['modest-proposal',1080,'It is a melancholy'],['erewhon',1906,'There is no security'],['flatland',201,'I call our world Flatland'],['connecticut-yankee',86,'I am an American'],['the-prince',1232,'it is much safer to be feared'],['republic',1497,'I proclaim that justice'],['on-liberty',34901,'The subject of this Essay'],['vindication',3420,'It is time to effect a revolution'],['common-sense',147,'Some writers have so confounded'],['social-contract',46333,'Man is born free; and everywhere'],['leviathan',3207,'During the time men live'],['souls-black-folk',408,'It is a peculiar sensation']
];
const records=[];
for(const [key,id,anchor] of selections){
 const metadata=await service.meta(id);
 const response=await fetch(`https://gutenberg.pglaf.org/cache/epub/${id}/pg${id}.txt`,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error(`${id}: ${response.status}`);
 const raw=await response.text(), normalized=raw.replace(/\r/g,'').replace(/\s+/g,' '),offset=normalized.toLowerCase().indexOf(anchor.toLowerCase());
 if(offset<0)throw Error(`${id}: selected passage anchor not found`);
 const starts=[...raw.replace(/\r/g,'').matchAll(/^(?:VOLUME\s+[IVX]+|BOOK\s+[IVXLCDM]+\.?|CHAPTER\s+[IVXLCDM\d]+[^\n]*|[IVX]+\.\s+[^\n]{5,100})$/gim)].map(m=>({heading:m[0],offset:m.index}));
 const record={key,id,metadata,source:`https://www.gutenberg.org/ebooks/${id}`,textSource:response.url,checked:'2026-12-13',sha256:createHash('sha256').update(raw).digest('hex'),length:raw.length,head:raw.slice(0,Math.min(12500,raw.length*.1)),headings:starts,anchor,selection:offset<0?'ANCHOR NOT FOUND':normalized.slice(Math.max(0,offset-200),offset+1800)};
 // For short essays the saved evidence is only a small excerpt, never the full essay.
 records.push(record);
 console.log(JSON.stringify({key,title:metadata.title,chars:raw.length,headings:starts.length,selection:record.selection}));
}
writeFileSync('research/gutenberg/ideas-source-inspection.json',JSON.stringify(records,null,2)+'\n');
