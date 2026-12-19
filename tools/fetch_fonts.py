"""Download Baloo Bhaijaan 2 into docs/fonts so the app works offline on the TV.
Runs in GitHub Actions before the APK build; if it fails the app falls back to the online font."""
import re, urllib.request, pathlib
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
URL = "https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;600;700;800&display=swap"
out = pathlib.Path(__file__).resolve().parent.parent / "docs" / "fonts"
out.mkdir(parents=True, exist_ok=True)
css = urllib.request.urlopen(urllib.request.Request(URL, headers={"User-Agent": UA}), timeout=30).read().decode()
for i, u in enumerate(re.findall(r"url\((https://[^)]+\.woff2)\)", css)):
    name = f"baloo-{i}.woff2"
    (out / name).write_bytes(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=30).read())
    css = css.replace(u, name)
(out / "fonts.css").write_text(css, encoding="utf-8")
print("fonts:", len(list(out.glob("*.woff2"))))
