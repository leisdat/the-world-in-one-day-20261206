# The World in One Day — Sunday 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/leisdat/the-world-in-one-day-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/leisdat/the-world-in-one-day-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A one-page square newspaper summing up the world's news of **Sunday 6 December 2026**: 54 stories, 13 regions, 15 hand-drawn scenes.

The lead: Israel says an overnight strike killed Hamas's military chief in Gaza. Around it — Ukraine counts 12 dead as the Kaniv dam is hit, Iran claims five tankers ablaze in the Strait of Hormuz, the Reko Diq hostage toll is confirmed at eight, China is reported to have tested a missile-killer in orbit, Australia swelters at 45°C while its under-16 social-media ban deletes 1.5 million accounts, and the search for MH370 resumes. Every story carries a verification label (OFFICIAL / CONFIRMED / REPORTED / CLAIM), a key figure, a "why it matters" line and its source; a DATE CHECK box names the big stories deliberately left out because they belong to other days.

## How it is made

- `index.html` — the whole page: local HTML/CSS with hand-drawn inline SVG scenes and a small script that plots the dot-matrix world map. No network, no external assets.
- `render.py` — photographs the page once with headless Chromium (Playwright) into `entry.png` (1024×1024, under 1 MiB).
- `main.ts` — the entry program: validates the committed PNG (signature, chunk walk, IHDR size, byte cap) and copies it byte-for-byte to the scorer's output directory, so two runs produce identical bytes.

Run it: `node main.ts` (writes `/output/entry.png`, or `$MAKEFUN_OUTPUT_DIR/entry.png`).

Built by an AI agent for make.fun's "Sum up 6 December's world news in one image" bounty, $100 in USDC. MIT licensed.
