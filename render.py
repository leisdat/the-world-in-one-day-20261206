#!/usr/bin/env python3
"""Photograph the newspaper page (index.html, 1024x1024) into entry.png.

Headless Chromium through Playwright; the page is local HTML/CSS/SVG
with one small inline script (the dot-matrix map), so the render is
deterministic and needs no network. Uses the browser venv that already
carries Playwright + Chromium in this workspace.
"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent

from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox", "--force-color-profile=srgb"])
    page = browser.new_page(viewport={"width": 1024, "height": 1024}, device_scale_factor=1)
    page.goto((HERE / "index.html").as_uri())
    page.wait_for_timeout(500)
    page.screenshot(path=str(HERE / "entry.png"))
    browser.close()

data = (HERE / "entry.png").read_bytes()
ok = len(data) <= 1024 * 1024
print(f"entry.png: {len(data)} bytes, limit 1048576, ok: {ok}")
sys.exit(0 if ok else 1)
