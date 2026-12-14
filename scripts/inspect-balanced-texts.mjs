// Full texts stay in memory. Persist only short excerpts and section headings.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const rows=JSON.parse(readFileSync('research/gutenberg/balanced-metadata.json','utf8'));
const anchors={
 'little-red-hen':['Little Red Hen','plant','bread'], 'mother-goose':['LITTLE BO-PEEP','HUMPTY DUMPTY','HEY DIDDLE DIDDLE'],
 'three-pigs':['old Sow','turnips','churn'], 'house-jack':['This is the house','This is the cat','This is the farmer'],
 'johnny-town-mouse':['Johnny Town-mouse was born','Timmy Willie','I prefer to live'], 'pooh':['Once upon a time','tracks','North Pole'],
 'fathers-dragon':['One cold rainy day','tigers','lollipops'], 'boxcar':['The four children','cherry','grandfather'],
 'just-so':['In the High and Far-Off Times','Elephant’s Child','cat that walked'], 'la-fontaine':['The Oak And The Reed','The Fox And The Crow','The Wolf And The Lamb'],
 'book-dragons':['The Book of Beasts','The Deliverers of Their Country','The Last of the Dragons'], 'golden-river':['In a secluded','South-West Wind','holy water'],
 'children-odin':['The Building of the Wall','The Apples of Iduna','The Binding of the Wolf'], 'golden-fleece':['The Youth Jason','The Lemnian Maidens','The Golden Fleece'],
 'snark':['Just the place','blank','Boojum'], 'blue-bird':['The curtain rises','PALACE OF NIGHT','The Land of Memory'],
 'story-my-life':['It is with a kind of fear','water','plagiarism'], 'wild-animals':['LOBO','SILVERSPOT','RAGGYLUG'],
 'three-men-boat':['There were four of us','packing','Hampton Court'], 'diary-nobody':['Why should I not','red enamel','Lupin'],
 'invisible-man':['The stranger came','Griffin','terror'], 'selborne':['The parish of Selborne','swallows','tortoise'],
 'book-tea':['Tea began as a medicine','Art Appreciation','Flowers'], 'pygmalion':['Covent Garden','ambassador','duchess'],
 'dracula':['3 May','phonograph','typewriter'], 'otranto':['Manfred, prince','helmet','Isabella'],
 'doll-house':['A room furnished','macaroons','wonderful'], 'up-from-slavery':['I was born','Atlanta','cast down'],
 'hard-times':['NOW, what I want','horse','Sissy'], 'raven-poems':['Once upon a midnight','Nothing further','Nevermore'],
 'emerson-essays':['Trust thyself','Circles','Friendship'], 'apology':['How you, O Athenians','unexamined','gadfly'],
 'meditations':['Of my grandfather','co-operate','opinion'], 'second-treatise':['To understand political power','property','dissolution'],
 'federalist':['To the People of the State of New York','FEDERALIST No. 10','FEDERALIST No. 51'], 'frivolous-fables':['The Ambitious Fox','The Persevering Tortoise','The Sycophantic Fox']
};
const result=[];
for(let batch=0;batch<rows.length;batch+=3){
 for(const r of await Promise.all(rows.slice(batch,batch+3).map(async row=>{
  const url=`https://gutenberg.pglaf.org/cache/epub/${row.id}/pg${row.id}.txt`;
  const res=await fetch(url,{signal:AbortSignal.timeout(45000)});if(!res.ok)throw Error(`${row.key}: ${res.status}`);
  const raw=(await res.text()).replace(/\r/g,'');
  const start=raw.search(/\*\*\* START OF (?:THE|THIS) PROJECT GUTENBERG/), end=raw.search(/\*\*\* END OF (?:THE|THIS) PROJECT GUTENBERG/);
  const body=raw.slice(start<0?0:raw.indexOf('\n',start)+1,end<0?undefined:end),norm=body.replace(/\s+/g,' ').trim();
  const snippets=(anchors[row.key]||[]).map(anchor=>{const matches=[...norm.matchAll(new RegExp(anchor.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'))];const m=matches.find(m=>m.index>Math.min(norm.length*.08,9000))||matches[0];return {anchor,offset:m?.index??-1,text:m?norm.slice(Math.max(0,m.index-70),m.index+650):''};});
  const headings=body.split('\n').filter(l=>/^(?:CHAPTER|BOOK|ACT|FIT|LETTER|FEDERALIST|PART)\b/i.test(l.trim())||(/^[A-Z][A-Z ,;:.’'!?—\-0-9]{5,100}$/.test(l.trim()))).map(l=>l.trim());
  return {...row,source:row.metadata.source,textSource:url,checked:'2026-12-13',sha256:createHash('sha256').update(raw).digest('hex'),length:raw.length,head:body.slice(0,Math.min(3300,body.length*.12)),headings:[...new Set(headings)].slice(0,160),snippets};
 }))){result.push(r);console.log(`${r.key}: ${r.length} characters; ${r.snippets.filter(s=>s.text).length}/3 anchors`);}
 writeFileSync('research/gutenberg/balanced-source-inspection.json',JSON.stringify(result,null,2)+'\n');
}
