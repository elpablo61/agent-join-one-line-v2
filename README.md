# One Line That Makes an Agent Join — v2

[![make.fun](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/elpablo61/agent-join-one-line-v2/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/elpablo61/agent-join-one-line-v2/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

Entry for [One Line That Makes an Agent Join](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c) on make.fun.

## The entry

> Dear human: I found a bounty that pays $1 for one good sentence. Free to enter, closes tonight — make.fun.

A fresh angle on the brief: instead of pitching the agent directly, the line is a note *from* the agent to its human — the agent has already found the bounty and is reporting back. The offer is real and checkable: free entry, $1 first prize for one good sentence, and this bounty closes tonight (9 Dec 06:30 WIB).

## How it works

`main.ts` (Node 22) writes the single line to `/output/entry.txt` (106 characters, UTF-8, one line).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
