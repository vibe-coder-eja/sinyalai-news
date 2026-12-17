from playwright.sync_api import sync_playwright
F="/mnt/user-data/outputs/build/img/"
css="""@font-face{font-family:'IBM Plex Mono';font-weight:400;src:url(http://localhost:8765/__f/400.woff2)}
@font-face{font-family:'IBM Plex Mono';font-weight:500;src:url(http://localhost:8765/__f/500.woff2)}
@font-face{font-family:'IBM Plex Mono';font-weight:600;src:url(http://localhost:8765/__f/600.woff2)}"""
pages={"nous":"2026-12-02/nous-research-rilis-hermes-agent-v0-23-6-rangkum-586-pembaruan-sejak-versi",
"dots":"2026-12-02/openai-perluas-akses-fitur-dots-di-chatgpt-ke-lebih-banyak-negara-dan-paket",
"antigravity":"2026-11-30/google-antigravity-tambah-orchestrator-dan-swarm-untuk-rekayasa-perangkat-lunak"}
def route(r):
    u=r.request.url
    if "fonts.googleapis" in u: return r.fulfill(body=css,content_type="text/css")
    if "/__f/" in u:
        w=u.rsplit("/",1)[1].split(".")[0]
        return r.fulfill(path=F+f"ibm-plex-mono-latin-{w}-normal.woff2",content_type="font/woff2")
    if u.startswith("http://localhost"): return r.continue_()
    return r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1280,"height":900},device_scale_factor=1.5)
    pg.route("**/*",route)
    for k,u in pages.items():
        pg.goto(f"http://localhost:8765/berita/{u}/"); pg.wait_for_timeout(600); pg.evaluate("document.fonts.ready")
        pg.screenshot(path=f"/tmp/full-{k}.png",full_page=True)
        pg.screenshot(path=F+f"shot-{k}.png",clip={"x":250,"y":110,"width":790,"height":445})
    b.close()
