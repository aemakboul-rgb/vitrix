"""Synchroniser le sitemap après validation des champs draft."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[2]
pages=json.loads((root/'app/_height/pages.json').read_text(encoding='utf-8-sig'))
path=root/'public/sitemap.xml'
xml=path.read_text(encoding='utf-8')
for p in pages:
    loc='https://www.vitres.online/'+p['slug']
    xml=re.sub(r'  <url><loc>'+re.escape(loc)+r'</loc></url>\n','',xml)
    if not p['draft']:
        xml=xml.replace('</urlset>',f'  <url><loc>{loc}</loc></url>\n</urlset>')
path.write_bytes(xml.encode())
