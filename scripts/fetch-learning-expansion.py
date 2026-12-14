from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,json,re
root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'research/gutenberg/learning-expansion-catalog.json').read_text())
def fetch(row):
 id,pg,want,grade=row
 target=root/f'research/gutenberg/{pg}.txt'; catalog=root/f'research/gutenberg/catalogs/{pg}.html'
 for url,path in [(f'https://www.gutenberg.org/cache/epub/{pg}/pg{pg}.txt',target),(f'https://www.gutenberg.org/ebooks/{pg}',catalog)]:
  if not path.exists():subprocess.run(['curl','-fsSL','--retry','2','--max-time','45',url,'-o',str(path)],check=True)
 s=target.read_text(); title=re.search(r'Title:\s*(.+)',s);author=re.search(r'Author:\s*(.+)',s)
 return {'id':id,'pg':pg,'requestedTitle':want,'sourceTitle':title[1] if title else 'CHECK','sourceAuthor':author[1] if author else 'CHECK','publicDomainUSA':'Public domain in the USA' in catalog.read_text(),'checkedOn':'2026-12-13'}
with ThreadPoolExecutor(max_workers=3) as pool: results=list(pool.map(fetch,rows))
(root/'research/gutenberg/learning-expansion-verification.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
for r in results:print(r['id'],r['pg'],r['sourceTitle'],r['sourceAuthor'],r['publicDomainUSA'])
