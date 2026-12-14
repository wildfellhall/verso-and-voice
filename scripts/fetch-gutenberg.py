from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,json,re
root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'research/gutenberg/expansion-catalog.json').read_text())
rows += [[id,pg,id,0] for id,pg in [('peter',14838),('alice',11),('willows',289),('garden',113),('women',514),('frankenstein',84)]]
prior_path=root/'research/gutenberg/expansion-verification.json'
prior={r['id']:r for r in json.loads(prior_path.read_text())} if prior_path.exists() else {}
def fetch(row):
 id,pg,want,_=row
 path=root/f'research/gutenberg/{pg}.txt'
 if not path.exists():
  subprocess.run(['curl','-fsSL','--max-time','35',f'https://www.gutenberg.org/cache/epub/{pg}/pg{pg}.txt','-o',str(path)],check=True)
 catalog=root/f'research/gutenberg/catalogs/{pg}.html'
 if not catalog.exists(): subprocess.run(['curl','-fsSL','--max-time','35',f'https://www.gutenberg.org/ebooks/{pg}','-o',str(catalog)],check=True)
 s=path.read_text(); title=re.search(r'Title:\s*(.+)',s)
 return {**prior.get(id,{}),'id':id,'pg':pg,'requestedTitle':want,'sourceTitle':title[1] if title else 'CHECK','publicDomainUSA':'Public domain in the USA' in catalog.read_text()}
with ThreadPoolExecutor(max_workers=4) as pool: results=list(pool.map(fetch,rows))
(root/'research/gutenberg/expansion-verification.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
for r in results: print(r)
