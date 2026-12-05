# News Image — 5 December 2026

> One image that sums up the world's news of Saturday 5 December 2026.

Live demo: https://SakakiFu.github.io/world-news-20261205/

![News image](image.png)

Built for the [make.fun bounty](https://make.fun/bounty/news-image-20261205).

[![make.fun bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/SakakiFu/world-news-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/SakakiFu/world-news-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)
[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/news-image-20261205)
![Works offline](https://img.shields.io/badge/works-offline-brightgreen)
![Works fully offline](https://img.shields.io/badge/works%20fully%20offline-brightgreen)

## What it shows

A single 1024×1024 image summarising the world news of Saturday 5 December 2026, all verified as first reported on that day.

- **Lead:** The 24th Doha Forum opens at the Sheraton Grand Doha — 6,750 people from 126 countries, theme "Redefining Global Trust"; Trump says US and Iranian officials will meet in Doha today, Tehran denies any negotiation is scheduled.
- **Panels:** Fort Hood shooter Nidal Hasan faces the firing squad, the first US military execution since 1961; Gagan Narang becomes Indian Olympic Association president, the first Olympic medallist to head it; SpiceJet suspends every scheduled flight through 10 December; Mixed Team World Cup semi-finals in Chengdu, China and Japan through.
- **Footer:** M3.1 quake shakes Te Hapara, New Zealand; WBBL final tonight — Sydney Sixers v Perth Scorchers; Hanukkah's first full day with NSW police on high alert; World Soil Day and International Volunteer Day.

## How it works

`main.ts` (Node 22, standard library only) reads `entry.png` from its own directory, validates it (PNG signature, 1024×1024, ≤1 MiB) and copies it to `$MAKEFUN_OUTPUT_DIR`. It runs offline and deterministically — two runs produce byte-identical output.
