import html, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

B = Path(__file__).parent
desc = (B / "deskripsi-v4.md").read_text(encoding="utf-8").strip()
wc = len(re.findall(r"\S+", desc))
paras = "\n".join(f"<p>{html.escape(p.strip())}</p>" for p in desc.split("\n\n"))
src = (B / "submission.html").read_text(encoding="utf-8")
out = src.replace("{{DESC}}", paras).replace("{{WC}}", str(wc))
(B / "submission.rendered.html").write_text(out, encoding="utf-8")
print("word count:", wc)

with sync_playwright() as p:
    br = p.chromium.launch()
    pg = br.new_page()
    pg.goto((B / "submission.rendered.html").as_uri())
    pg.wait_for_load_state("networkidle")
    pg.evaluate("document.fonts.ready")
    over = pg.evaluate("""() => [...document.querySelectorAll('.page')].map((s,i)=>{
      const ftr=s.querySelector('.ftr'); let maxB=0;
      [...s.children].forEach(c=>{ if(c.classList.contains('ftr')||c.classList.contains('hdr')||c.classList.contains('glow')||c.classList.contains('inner')||c.classList.contains('src')||c.tagName=='STYLE') return;
        maxB=Math.max(maxB,c.getBoundingClientRect().bottom-s.getBoundingClientRect().top)});
      return {page:i+1, contentBottom:Math.round(maxB), srcTop:(s.querySelector('.src')?Math.round(s.querySelector('.src').getBoundingClientRect().top-s.getBoundingClientRect().top):null), footerTop: ftr?Math.round(ftr.getBoundingClientRect().top-s.getBoundingClientRect().top):null};
    })""")
    for o in over: print(o)
    fonts = pg.evaluate("[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family)")
    print("fonts loaded:", set(fonts))
    pg.pdf(path=str(B / sys.argv[1]), format="A4", print_background=True, prefer_css_page_size=True)
    br.close()

# Cek halaman/teks dobel
import subprocess, collections
txt = subprocess.run(["pdftotext", str(B / sys.argv[1]), "-"], capture_output=True, text=True).stdout
dup = [l for l, n in collections.Counter(l.strip() for l in txt.split("\n") if len(l.strip()) > 40).items() if n > 1]
print("DUPLICATE LINES:", len(dup))
if dup: sys.exit("Ada teks dobel, periksa halaman.")
