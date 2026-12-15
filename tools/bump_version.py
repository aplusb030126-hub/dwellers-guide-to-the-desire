"""Stamp a fresh ?v= on every local file link, so a normal refresh shows the newest version.

Run from the repository root before committing:  python tools/bump_version.py
"""
import re, time, pathlib

v = time.strftime("%Y%m%d%H%M%S")
root = pathlib.Path(__file__).resolve().parent.parent
link = re.compile(r'((?:src|href)="\.\.?/assets/[^"?]+)(\?v=[0-9]+)?"')
for name in ["index.html", "city/index.html"]:
    p = root / name
    s = p.read_text(encoding="utf-8")
    p.write_text(link.sub(lambda m: f'{m.group(1)}?v={v}"', s), encoding="utf-8")
door = root / "assets/city-door.js"
s = door.read_text(encoding="utf-8")
door.write_text(re.sub(r"'\./city/index\.html(\?v=[0-9]+)?'", f"'./city/index.html?v={v}'", s), encoding="utf-8")
print("version", v)

# LAB (/lab/) = the main page + live visitors: rebuild it from index.html so it always matches
import runpy
runpy.run_path(str(root / "tools/build_lab.py"))
