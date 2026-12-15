"""Rebuild lab/index.html from index.html, so every change to the main page also lands in LAB.

LAB = the same page + a few LAB-only bits, which are read from the current lab/index.html and kept:
  - <base href="../"> right after <head> (so ./assets/... resolves from /lab/)
  - "(LAB) " before the <title>
  - the extra credit sentence after "Non-commercial academic project."
  - the extra <script> tags just before </body> (MQTT + lab/presence.js)
Run by tools/bump_version.py; can also be run alone:  python3 tools/build_lab.py
"""
import re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
main = (root / "index.html").read_text(encoding="utf-8")
labp = root / "lab/index.html"
lab = labp.read_text(encoding="utf-8") if labp.exists() else ""

CREDIT = "Non-commercial academic project."
m = re.search(re.escape(CREDIT) + r"([^<]*)</p>", lab)
credit_extra = m.group(1) if m else ""
# LAB-only scripts: every <script src=...> in lab that main does not have (by path, ignoring ?v=)
strip = lambda s: re.sub(r"\?v=[0-9]+", "", s)
main_srcs = {strip(x) for x in re.findall(r'<script src="([^"]+)"', main)}
extra = [t for t in re.findall(r'<script src="[^"]+"></script>', lab)
         if strip(re.search(r'src="([^"]+)"', t).group(1)) not in main_srcs]
if not extra:
    extra = ['<script src="https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js"></script>',
             '<script src="./lab/presence.js?v=1"></script>']

out = main.replace("<head>", '<head>\n<base href="../">', 1)
out = re.sub(r"<title>(?!\(LAB\) )", "<title>(LAB) ", out, count=1)
if credit_extra:
    out = out.replace(CREDIT + "</p>", CREDIT + credit_extra + "</p>", 1)
# lab's own files get the same fresh ?v= as the main page's assets
v = (re.search(r'\?v=([0-9]+)"', main) or [None, ""])[1]
if v: extra = [re.sub(r'(src="\./lab/[^"?]+)(\?v=[0-9]+)?"', r'\1?v=' + v + '"', t) for t in extra]
out = out.replace("</body>", "\n" + "\n".join(extra) + "\n</body>", 1)
labp.write_text(out, encoding="utf-8")
print("lab rebuilt:", len(extra), "lab-only scripts kept")
