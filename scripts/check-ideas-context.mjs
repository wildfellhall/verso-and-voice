import {readFileSync,writeFileSync} from 'node:fs';
const records=JSON.parse(readFileSync('research/gutenberg/ideas-source-inspection.json','utf8'));
for(const key of ['udolpho','flatland','candide','vindication','connecticut-yankee']){
 const r=records.find(r=>r.key===key),response=await fetch(r.textSource,{signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error(`${key}: ${response.status}`);
 const raw=(await response.text()).replace(/\r/g,'');
 const headings=[...raw.matchAll(/^[ \t]*(?:VOLUME [1-4]|CHAPTER (?:\d+|[IVXLCDM]+)\.?|Section \d+\.[^\n]*|[IVXLCDM]+\.)[ \t]*$/gm)];
 const selected=headings.filter(m=>key==='udolpho'? /^VOLUME/.test(m[0])||/CHAPTER (?:VII|VIII|XI|XIV)$/.test(m[0].trim()):key==='flatland'?/Section (?:1|4|8|12|13|15|16|18|19|20|22)\./.test(m[0]):key==='candide'?/^\s*(?:I|VI|XII|XVII|XVIII|XIX|XXIV|XXX)\.$/.test(m[0]):key==='vindication'?/CHAPTER (?:3|4|9|12)\./.test(m[0]):/CHAPTER (?:I|VII|XIV|XXI|XXVIII|XXXV|XL|XLIV)\.?$/.test(m[0]));
 r.contextSamples=selected.filter(m=>m.index>raw.indexOf('*** START OF')).map(m=>({heading:m[0].trim(),offset:m.index,opening:raw.slice(m.index,m.index+1100).replace(/\s+/g,' ')}));
 if(key==='vindication'){
  const position=raw.indexOf('It is time to effect');console.log('Vindication selection in:',headings.filter(m=>m.index<position).at(-1)?.[0]);
 }
 console.log(JSON.stringify({key,samples:r.contextSamples.map(x=>({heading:x.heading,opening:x.opening.slice(0,key==='udolpho'?650:400)}))}));
}
writeFileSync('research/gutenberg/ideas-source-inspection.json',JSON.stringify(records,null,2)+'\n');
