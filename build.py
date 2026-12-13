"""Builds the site into _site/.

    python build.py            production build (drafts excluded)
    python build.py --drafts   include drafts as real pages
    python build.py --serve    preview on localhost, rebuilding on each page load
"""
import argparse
import html
import http.server
import math
import re
import shutil
import sys
from datetime import date, datetime, time, timezone
from email.utils import format_datetime
from functools import partial
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

import markdown
import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "_site"
REQUIRED = ("title", "dek", "topic")


def load_post(path):
    match = re.match(r"---\n(.*?)\n---\n?(.*)", path.read_text("utf-8"), re.S)
    if not match:
        sys.exit(f"{path}: missing front matter")
    post = {"draft": False, "featured": False, "tags": [], "cover": {}, "date": None}
    post.update(yaml.safe_load(match[1]))
    missing = [k for k in REQUIRED if not post.get(k)]
    if not post["draft"] and not isinstance(post["date"], date):
        missing.append("date (YYYY-MM-DD)")
    if missing:
        sys.exit(f"{path}: front matter needs {', '.join(missing)}")

    md = markdown.Markdown(
        extensions=["fenced_code", "codehilite", "tables", "toc"],
        extension_configs={"codehilite": {"guess_lang": False}},
    )
    post["slug"] = path.stem
    post["url"] = f"blog/{path.stem}/"
    post["html"] = md.convert(match[2])
    post["toc"] = [t for t in md.toc_tokens if t["level"] == 2]
    post["minutes"] = max(1, math.ceil(len(match[2].split()) / 200))
    return post


def related(post, posts):
    """Same-topic posts first, then newest."""
    others = [p for p in posts if p is not post]
    return sorted(others, key=lambda p: p["topic"] != post["topic"])[:3]


def check_links():
    """Fail on internal links or #anchors that go nowhere."""
    pages = {p: p.read_text("utf-8") for p in OUT.rglob("*.html")}
    broken = []
    for page, text in pages.items():
        if page.name == "404.html":  # uses absolute paths, see build()
            continue
        for link in re.findall(r'(?:href|src)="([^"]*)"', text):
            parts = urlsplit(html.unescape(link))
            if parts.scheme or parts.netloc:
                continue
            target = (page.parent / unquote(parts.path)).resolve() if parts.path else page
            if target.is_dir():
                target /= "index.html"
            anchor_ok = not parts.fragment or f'id="{parts.fragment}"' in pages.get(target, "")
            if not target.exists() or not anchor_ok:
                broken.append(f"{page.relative_to(OUT)} -> {link}")
    if broken:
        raise SystemExit("Broken links:\n  " + "\n  ".join(broken))


def build(drafts=False):
    site = yaml.safe_load((ROOT / "content/site.yaml").read_text("utf-8"))
    work = yaml.safe_load((ROOT / "content/work.yaml").read_text("utf-8"))
    site["url"] = site["url"].rstrip("/") + "/"

    everything = [load_post(p) for p in sorted((ROOT / "content/posts").glob("*.md"))]
    posts = [p for p in everything if drafts or not p["draft"]]
    posts.sort(key=lambda p: p["date"] or date.min, reverse=True)
    show_upcoming = site["show_upcoming"] and not drafts
    upcoming = [p for p in everything if p["draft"]] if show_upcoming else []

    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(ROOT / "static", OUT)

    env = Environment(
        loader=FileSystemLoader(ROOT / "templates"),
        autoescape=True, undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True,
    )
    env.filters["nice_date"] = lambda d: f"{d.day} {d:%b %Y}" if d else "Draft"
    env.filters["rfc822"] = lambda d: format_datetime(datetime.combine(d, time(), timezone.utc))
    env.globals.update(
        site=site, work=work, posts=posts, upcoming=upcoming, year=date.today().year,
        has_resume_pdf=(ROOT / "static/resume.pdf").exists(),
    )

    def render(template, path, **ctx):
        # Relative links let the same build work at a domain root or a sub-path.
        # 404.html is served for URLs at any depth, so it needs an absolute root.
        root = urlsplit(site["url"]).path if path == "404.html" else "../" * path.count("/") or "./"
        dest = OUT / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        canonical = urljoin(site["url"], path.removesuffix("index.html"))
        dest.write_text(env.get_template(template).render(root=root, canonical=canonical, **ctx), "utf-8")

    featured = next((p for p in posts if p["featured"]), posts[0] if posts else None)
    render("home.html", "index.html")
    render("blog.html", "blog/index.html", featured=featured,
           topics=sorted({p["topic"] for p in posts}))
    render("work.html", "work/index.html")
    render("404.html", "404.html")
    for post in posts:
        render("post.html", post["url"] + "index.html", post=post, related=related(post, posts))
    dated = [p for p in posts if p["date"]]
    render("feed.xml", "feed.xml", dated=dated)
    render("sitemap.xml", "sitemap.xml", dated=dated)
    (OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {site['url']}sitemap.xml\n")
    (OUT / ".nojekyll").touch()
    check_links()
    print(f"Built {len(posts)} post(s) into {OUT.name}/")


def serve(port, drafts):
    class Handler(http.server.SimpleHTTPRequestHandler):
        def do_GET(self):
            if urlsplit(self.path).path.endswith("/"):
                try:
                    build(drafts)
                except SystemExit as err:
                    self.send_error(500, "Build failed", str(err))
                    return
            super().do_GET()

    print(f"http://localhost:{port}/  (Ctrl+C to stop)")
    handler = partial(Handler, directory=str(OUT))
    http.server.HTTPServer(("127.0.0.1", port), handler).serve_forever()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--drafts", action="store_true")
    ap.add_argument("--serve", action="store_true")
    ap.add_argument("--port", type=int, default=8000)
    args = ap.parse_args()
    build(args.drafts)
    if args.serve:
        try:
            serve(args.port, args.drafts)
        except KeyboardInterrupt:
            pass
