import json,re,sys
from pathlib import Path
rows=json.loads(Path('research/gutenberg/expansion-catalog.json').read_text())
for id,pg,title,grade in rows[int(sys.argv[1]):int(sys.argv[2])]:
 s=Path(f'research/gutenberg/{pg}.txt').read_text(); s=s[s.index('*** START'):];s=s[s.index('\n')+1:]
 print('\n###',id,pg)
 print('HEAD',s[:380].strip().replace('\n',' '))
 paras=re.split(r'\n\s*\n',s)
 prose=[re.sub(r'\s+',' ',p).strip() for p in paras if 180<len(p)<1800]
 for p in prose[:2]: print('OPEN',p[:650])
 headings=[re.sub(r'\s+',' ',l).strip() for l in s[:14000].split('\n') if re.match(r'^\s*(?:CHAPTER|Chapter|BOOK|Book|ACT|Act|STAVE|Stave|[IVXLCDM]+[. ])',l)]
 print('HEADINGS', ' | '.join(headings[:45]))
