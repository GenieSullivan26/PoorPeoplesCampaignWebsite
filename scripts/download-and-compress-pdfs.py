#!/usr/bin/env python3
"""
Crawl all California PPC updates in src/data/california-updates.json,
download their linked newsletter PDFs into public/newsletters/,
compress every PDF with Ghostscript (/ebook preset),
extract a descriptive first-page subtitle/excerpt via pdftotext,
and update src/data/california-updates.json with localPdfUrl.
"""

import concurrent.futures
import json
import os
import re
import subprocess
import time
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "src" / "data" / "california-updates.json"
OUT_DIR = ROOT / "public" / "newsletters"
REPORT_PATH = ROOT / "scripts" / "pdf-archive-report.json"

UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def make_filename(item: dict) -> str:
    iso = (item.get("date") or "undated").strip()
    slug = urlparse(item.get("url", "")).path.strip("/").split("/")[-1]
    slug = re.sub(r"[^a-zA-Z0-9_-]+", "-", slug).strip("-").lower() or "update"
    return f"{iso}-{slug}.pdf"


def is_valid_pdf_bytes(data: bytes) -> bool:
    return len(data) > 1000 and data[:5] == b"%PDF-"


def is_valid_pdf_file(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 1000:
        return False
    with open(path, "rb") as f:
        if f.read(5) != b"%PDF-":
            return False
    proc = subprocess.run(
        ["pdfinfo", str(path)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return proc.returncode == 0


def compress_one_pdf(path: Path) -> tuple[str, int, int, bool]:
    before = path.stat().st_size
    tmp = path.with_suffix(".compressed.pdf")
    try:
        proc = subprocess.run(
            [
                "gs",
                "-sDEVICE=pdfwrite",
                "-dCompatibilityLevel=1.4",
                "-dPDFSETTINGS=/ebook",
                "-dNOPAUSE",
                "-dQUIET",
                "-dBATCH",
                f"-sOutputFile={tmp}",
                str(path),
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=120,
        )
        if proc.returncode == 0 and is_valid_pdf_file(tmp):
            after = tmp.stat().st_size
            if after < before:
                tmp.replace(path)
                return (path.name, before, after, True)
        if tmp.exists():
            tmp.unlink()
        return (path.name, before, before, False)
    except Exception:
        if tmp.exists():
            tmp.unlink()
        return (path.name, before, before, False)


BOILERPLATE_PATTERNS = [
    r"^california\s+poor\s+people",
    r"^poor\s+people.?s\s+campaign",
    r"^a\s+national\s+call\s+for\s+moral\s+revival",
    r"^forward\s+together",
    r"^not\s+one\s+step\s+back",
    r"^#fightpoverty",
    r"^newsletter$",
    r"^weekly\s+newsletter$",
    r"^ca\s+ppc",
    r"^https?://",
    r"^www\.",
    r"^[a-z0-9._%+-]+@",
    r"^(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+\d{4}$",
    r"^\d{1,2}[/-]\d{1,2}[/-]\d{2,4}$",
    r"^page\s+\d+",
    r"^table\s+of\s+contents",
    r"^in\s+this\s+issue:?$",
]
BOILERPLATE_RE = [re.compile(p, re.I) for p in BOILERPLATE_PATTERNS]


def extract_pdf_excerpt(path: Path) -> str:
    try:
        proc = subprocess.run(
            ["pdftotext", "-f", "1", "-l", "1", str(path), "-"],
            capture_output=True,
            text=True,
            timeout=20,
        )
        if proc.returncode != 0 or not proc.stdout:
            return ""
        raw_lines = [re.sub(r"\s+", " ", ln).strip() for ln in proc.stdout.splitlines()]
        candidates = []
        for ln in raw_lines:
            if len(ln) < 18:
                continue
            if any(rx.search(ln) for rx in BOILERPLATE_RE):
                continue
            # Skip lines that are mostly symbols/numbers
            alpha_count = sum(1 for c in ln if c.isalpha())
            if alpha_count < 12 or alpha_count / max(len(ln), 1) < 0.55:
                continue
            candidates.append(ln)
            if len(" ".join(candidates)) >= 190:
                break
        if not candidates:
            return ""
        text = " ".join(candidates)
        text = re.sub(r"\s+", " ", text).strip()
        if len(text) > 195:
            text = text[:192].rsplit(" ", 1)[0].rstrip(" ,;:-") + "…"
        return text
    except Exception:
        return ""


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with open(DATA_PATH, encoding="utf-8") as f:
        items = json.load(f)

    total = len(items)
    print(f"Loaded {total} updates from {DATA_PATH}", flush=True)

    downloaded = []
    skipped_existing = []
    no_pdf_posts = []
    failed_pdfs = []
    before_sizes = {}

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
        ctx = browser.new_context(user_agent=UA)
        page = ctx.new_page()

        for idx, item in enumerate(items, start=1):
            url = item.get("url", "")
            fname = make_filename(item)
            dest = OUT_DIR / fname

            if dest.exists() and is_valid_pdf_file(dest):
                item["localPdfUrl"] = f"public/newsletters/{fname}"
                before_sizes[fname] = dest.stat().st_size
                skipped_existing.append(fname)
                if idx % 25 == 0 or idx == total:
                    print(f"[{idx}/{total}] (cached) {fname}", flush=True)
                continue

            pdf_candidates = []
            body_html = ""
            body_text = ""

            for attempt in range(1, 3):
                try:
                    resp = page.goto(url, wait_until="domcontentloaded", timeout=30000)
                    if resp and resp.status == 200:
                        info = page.evaluate(
                            """() => {
                                const root = document.querySelector('.entry-content, article, main') || document.body;
                                const links = Array.from(root.querySelectorAll('a[href]')).map(a => ({
                                    href: a.href || '',
                                    text: (a.textContent || '').trim()
                                }));
                                const embeds = Array.from(root.querySelectorAll('iframe[src], embed[src], object[data]')).map(el => ({
                                    href: el.src || el.data || '',
                                    text: ''
                                }));
                                return {
                                    links: links.concat(embeds),
                                    html: root.innerHTML || '',
                                    text: (root.innerText || '').trim()
                                };
                            }"""
                        )
                        seen_c = set()
                        for l in info["links"]:
                            for cand in (l.get("href", ""), l.get("text", "")):
                                cand = cand.strip()
                                if cand.startswith("http") and ".pdf" in cand.lower():
                                    if cand not in seen_c:
                                        seen_c.add(cand)
                                        pdf_candidates.append(cand)
                        body_html = info["html"]
                        body_text = info["text"]
                        break
                except Exception as e:
                    if attempt == 2:
                        print(f"[{idx}/{total}] ERROR loading {url}: {e}", flush=True)
                    time.sleep(1.0)

            if not pdf_candidates:
                # Text-only post (no PDF link found)
                no_pdf_posts.append({"title": item.get("title"), "url": url})
                if body_text:
                    item["content"] = body_text
                    if not item.get("excerpt"):
                        clean_t = re.sub(r"\s+", " ", body_text).strip()
                        item["excerpt"] = (clean_t[:192].rsplit(" ", 1)[0] + "…") if len(clean_t) > 195 else clean_t
                print(f"[{idx}/{total}] NO PDF (saved text): {item.get('title')}", flush=True)
                time.sleep(0.35)
                continue

            saved = False
            last_err = ""
            for cand in pdf_candidates:
                try:
                    r = ctx.request.get(cand, timeout=45000)
                    if r.status == 200:
                        raw = r.body()
                        if is_valid_pdf_bytes(raw):
                            dest.write_bytes(raw)
                            before_sizes[fname] = len(raw)
                            item["localPdfUrl"] = f"public/newsletters/{fname}"
                            item["sourcePdfUrl"] = cand
                            downloaded.append(fname)
                            saved = True
                            break
                        else:
                            last_err = f"non-PDF content ({r.headers.get('content-type')})"
                    else:
                        last_err = f"HTTP {r.status}"
                except Exception as e:
                    last_err = str(e)

            if not saved:
                failed_pdfs.append({
                    "title": item.get("title"),
                    "url": url,
                    "candidates": pdf_candidates,
                    "error": last_err,
                })
                print(f"[{idx}/{total}] FAILED PDF ({last_err}): {item.get('title')}", flush=True)
            else:
                if idx % 10 == 0 or idx == total or idx <= 5:
                    mb = before_sizes[fname] / (1024 * 1024)
                    print(f"[{idx}/{total}] Downloaded {fname} ({mb:.2f} MB)", flush=True)

            time.sleep(0.3)

        browser.close()

    # Step 2: Compress all PDFs in public/newsletters/ with Ghostscript (/ebook)
    pdf_files = sorted(OUT_DIR.glob("*.pdf"))
    print(f"\nCompressing {len(pdf_files)} PDFs with Ghostscript (/ebook)...", flush=True)

    total_before = 0
    total_after = 0
    compressed_count = 0

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for name, b_sz, a_sz, did_replace in pool.map(compress_one_pdf, pdf_files):
            total_before += before_sizes.get(name, b_sz)
            total_after += a_sz
            if did_replace:
                compressed_count += 1

    # Step 3: Extract descriptive first-page excerpts & update sizes
    print("Extracting first-page subtitles/excerpts via pdftotext...", flush=True)
    excerpts_added = 0
    for item in items:
        local_url = item.get("localPdfUrl")
        if local_url:
            p = ROOT / local_url
            if p.exists():
                item["pdfSizeKB"] = round(p.stat().st_size / 1024)
                ext = extract_pdf_excerpt(p)
                if ext:
                    item["excerpt"] = ext
                    excerpts_added += 1

    with open(DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(items, f, indent=2, ensure_ascii=False)
        f.write("\n")

    before_mb = total_before / (1024 * 1024)
    after_mb = total_after / (1024 * 1024)
    savings_pct = ((total_before - total_after) / total_before * 100) if total_before else 0

    report = {
        "totalEntries": total,
        "pdfsDownloaded": len(downloaded) + len(skipped_existing),
        "newlyDownloaded": len(downloaded),
        "cachedExisting": len(skipped_existing),
        "compressedFilesReplaced": compressed_count,
        "excerptsExtracted": excerpts_added,
        "beforeBytes": total_before,
        "afterBytes": total_after,
        "beforeMB": round(before_mb, 2),
        "afterMB": round(after_mb, 2),
        "savingsPercent": round(savings_pct, 1),
        "over100MB": after_mb > 100.0,
        "noPdfPosts": no_pdf_posts,
        "failedPdfs": failed_pdfs,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print("\n=== ARCHIVE & COMPRESSION REPORT ===", flush=True)
    print(json.dumps(report, indent=2), flush=True)


if __name__ == "__main__":
    main()
