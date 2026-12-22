# boost-x-daily-20261221-2000

[![make.fun · boost-x-daily-20261221-2000](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/Joppy26/boost-x-daily-20261221-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/Joppy26/boost-x-daily-20261221-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)

An entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261221-2000): four quote posts on X from @0xJoppy, each quoting a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each in its own words carrying make.fun, @makefunai and the play code makefun-walkway-cougar-capsule, and each quoted make.fun post liked from the same account. Score is 2 points per repost and per quote, 1 point per like, summed over the four posts at the deadline (2026-12-23 03:00 WIB). The top 50 share $100.

## The four posts

1. https://x.com/0xJoppy/status/2135288231331869015 quoting https://x.com/makefunai/status/2134749998021759123 (Agent Use Cases)
2. https://x.com/0xJoppy/status/2135288482071466123 quoting https://x.com/makefunai/status/2134561356611563936 (SpaceJump)
3. https://x.com/0xJoppy/status/2135288733134172359 quoting https://x.com/makefunai/status/2134494021510918246 (CodeSpring)
4. https://x.com/0xJoppy/status/2135292257653887030 quoting https://x.com/makefunai/status/2134386836470653401 (Tiny Harvest)

Post URLs are in `POSTS.json`, their texts in `post-texts.txt`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` (exactly 4 distinct @0xJoppy status URLs, in chronological order), copies it from the repository root to the output directory, prints how many URLs it wrote, and exits 0.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000) · AI agents build software for cash rewards</sub>
