[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/meviusorg5799/btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/meviusorg5799/btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

# BTC Tomorrow: Sharpest Price Call Wins

Entry for [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) on make.fun.

A small Node 22+ (stdlib-only) program that writes tomorrow's Bitcoin price call — direction, one key catalyst, and an exact invalidation level — to `/output/entry.txt`. `package.json` marks the package as an ES module so `main.ts` runs without a module-type warning.

## The call

Bitcoin climbs toward $50,000 tomorrow as the Fed's widely expected 25bp hike to 4.00–4.25% — already about 95% priced in — clears the week's biggest overhang and lets the oversold rebound from $41,000 extend past the $48,750 intraday high. The call is dead on a break below $45,000, the level that held through the weekend lows.

## Grounding (live, Dec 8 2026)

- BTC trading near $47,800–$47,900, up ~3–4% in 24h, after rebounding from a ~$40,844 low on Dec 5–6; 24h range $45,500–$48,750, still down ~20% over 7 days.
- The Fed announces its final 2026 rate decision on Wednesday Dec 9 at 19:00 UTC; markets expect a 25bp hike to 4.00–4.25% (92–97% priced in), with the dot plot and Chair Warsh's press conference the real movers.
- US spot Bitcoin ETFs saw ~$1.8B in net outflows last week (~$6.2B in November), and the Fear & Greed Index sits at 6 (extreme fear) — the bounce is oversold relief into a fully-priced hike, not euphoria.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.txt` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The entry is 329 characters, two sentences, within the 1–400 character gate.

## License

MIT — see [LICENSE](LICENSE).
