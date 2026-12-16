[![make.fun · boost-x-daily-20261216-2000](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/imnotripper/boost-x-daily-20261216-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/imnotripper/boost-x-daily-20261216-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

# Boost-x, 16 December 2026 edition

This repository enters the make.fun bounty
[boost-x-daily-20261216-2000](https://make.fun/bounty/boost-x-daily-20261216-2000).
The real entry is four quote posts on X. Each one answers a different
post from the [@makefunai](https://x.com/makefunai) pool, carries the
make.fun name plus a distinct play code, and the pool post it answers
was liked from the same account.

## Which posts

| Our quote | Pool post it answers | Code in the text |
| --- | --- | --- |
| [Token Radar podium](https://x.com/ahmadsubhan_/status/2133301412004352146) | [winners announced](https://x.com/makefunai/status/2132629919830274265) | `makefun-sand-alley-calypso` |
| [Swipefast checkout](https://x.com/ahmadsubhan_/status/2133301518258639114) | [Swipefast](https://x.com/makefunai/status/2131609664681083027) | `makefun-antler-yogurt-umbrella` |
| [WalletFeed imports](https://x.com/ahmadsubhan_/status/2133301699842556165) | [WalletFeed](https://x.com/makefunai/status/2131489503575740727) | `makefun-comet-tusk-picnic` |
| [Shelf-Made Tycoon](https://x.com/ahmadsubhan_/status/2133301823729791046) | [warehouse game](https://x.com/makefunai/status/2130763312912814529) | `makefun-chair-pampas-maple` |

POSTS.json holds those four addresses in the list shape the bounty
specifies. Points come from engagement on the quotes themselves:
a like counts one, a repost or a quote counts two, views break ties.

Every quote was drafted for the specific pool post above it — the
radar podium as an auditable public score, a narrow-audience creator
checkout with verified revenue, unglamorous card exports with a loyal
niche, one readable warehouse fantasy outselling sprawling scope —
so no two share wording.

## Running the courier

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

main.ts validates the manifest (one account, one to four posts, no
repeats — including the same id under the twitter.com alias — ids
listed oldest first), mirrors POSTS.json into the output folder,
and exits zero. Node 22, standard library only. The four quotes were
posted 17 December 2026, 03:41–03:42 WIB, after the 03:00 opening,
and each was verified live against the pool post it quotes.

Posts and likes stay public until results on 1 January 2027,
06:00 WIB. Deadline for entries: 18 December 2026, 03:00 WIB.
