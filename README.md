# Sunday 6 December 2026 in one image

[![news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/c/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/fynix39/news-image-20261206/rank.svg)](https://make.fun/c/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/fynix39/news-image-20261206/reward.svg)](https://make.fun/c/news-image-20261206)

A newspaper front page that sums up the world's news of **Sunday 6 December
2026** in a single 1024×1024 image — an entry for the [make.fun
competition](https://make.fun/c/news-image-20261206).

## The day

- **Israel kills Hamas military chief Nafiz Sabih** in an overnight Gaza City
  airstrike — the fifth commander in the role since October 2023.
- **Eisenkot's midnight deadline** to tell Israel's president whether he can
  form a government to oust Benjamin Netanyahu, or ask for a 14-day extension.
- **Chuck Schumer will not seek reelection in 2028**, his office confirmed —
  days after Senate Democrats picked him 38–12 to stay their leader.

## What's in the image

- **45 stories** (3 BIG + 10 MID + 32 ALSO) across **12 regions** and
  **15 fields**, every one date-verified against a dated source to
  6 December 2026. (v2: six evening-verified stories added after the
  21:00 WIB build — the Bondi Beach memorial, the Bank of Japan's planned
  rate rise, the BBC licence-fee row, Peru's regional runoff, fighting
  in Somalia's Baidoa, and the ASEAN-Indo-Pacific forum in Indonesia.)
- A world map with numbered pins for the 13 lead stories, a UTC timeline of
  the day, a stat strip (80 killed in Plateau, Nigeria; 26 dead in the
  Fujian tunnel fire; 1,536,000 teen accounts cut by Meta in Australia;
  Barrow leading the Gambia count on 49.9%; Bitcoin near $45,000).
- A **DATE CHECK** box naming 16 wrong-day stories that were checked and left
  out (the Fort Hood execution, the F-16 crash near Hormuz, the US jobs
  report and 13 more), plus a NOT YET line for events still to come at build
  time (the Eisenkot decision, the Gambia declaration, the NFL Sunday games).
- Every story carries its source and a HOW SURE tag — CONFIRMED (two or more
  outlets), OFFICIAL (on the record) or REPORTED (one outlet or a claim).
- All 13 scenes are drawn in code; no photographs, no AI-generated art.

## How it runs

`main.ts` (Node 22, standard library only, no network) copies the rendered
`entry.png` to `/output/entry.png`, after checking the PNG magic bytes, the
1 MiB size cap and the 1024×1024 IHDR dimensions, and verifying the copy is
byte-for-byte identical to the source. The image itself is drawn by
`news-image-20261206-build.py` (Pillow + DejaVu) from the verified story set
in `news-image-20261206-research.md`.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
