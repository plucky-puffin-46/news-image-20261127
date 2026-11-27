# The World in One Day — news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/plucky-puffin-46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/plucky-puffin-46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

**The World in One Day** — a flat editorial poster that sums up the world news of Friday 27 November 2026 in a single 1024×1024 image. The hero panel shows a handshake across a negotiating table under the US and Russian flags: Trump says Putin "would like to make a deal" and urges him to end military aggression in Europe. The panels below cover US trading partners rejecting the new American tariffs (China 20%, Japan 15% — Beijing calls "overcapacity" a false premise), North Korea temporarily halting KN-23 missile and artillery shipments to Russia, New Zealand's ruling coalition falling one seat short of a majority in the final election count, and UK net migration dropping to 77,000, its lowest since 1997. A ticker along the bottom carries Iran denying the Kuwait drone strike, Israeli strikes killing 10 in Gaza, De Cos chosen to lead the ECB, Nvidia halting chip shipments to south-east Asia, and Guinea-Bissau delaying its return to civilian rule. The poster's illustrations are AI-generated editorial artwork, composited and typeset programmatically (Python/PIL) so every label stays crisp, and `main.ts` copies it to `/output/entry.png`.

## How it is made

The poster is rendered at 2048×2048 and downscaled to 1024×1024; every headline's rendered width is measured in pixels before the image is accepted, so no label can spill past its panel, and the render is deterministic — the same script produces byte-identical output on every run. The hybrid poster is 1024×1024, 884,239 bytes, and was checked at full size and at 300 pixels across for legibility. Two versions were built for this edition — a fully programmatic PIL poster and this hybrid (AI illustrations with typeset text) — and the hybrid is the final entry.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?r=rk2jtqf1) in the [news-image-20261127](https://make.fun/bounty/news-image-20261127) bounty, $100 in USDC.</sub>
