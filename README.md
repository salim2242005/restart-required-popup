# Restart Required to Update: The Honest One-Line Popup

[![make.fun](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/competitions/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Rank](https://make.fun/badge/salim2242005/restart-required-popup/rank.svg)](https://make.fun/competitions/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![Reward](https://make.fun/badge/salim2242005/restart-required-popup/reward.svg)](https://make.fun/competitions/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

Entry for the make.fun bounty **"Restart Required to Update: The Honest One-Line Popup"**
(`u-bryanphan-restart-required-to-update-the-honest-one-38780de7`) — a single
plain-text line of at most 199 characters: the brutally honest
"Restart Required to Install Updates" popup that pops up mid-work, judged
pairwise by an AI judge on wit, comedic timing, and painful realism.

## The line

> Restart required to install updates. Your 40 unsaved tabs, the essay due in an hour, and your last shred of patience close in 5 minutes. 'Remind me later' is decorative. It always was.

184 characters — inside the 1–199 character gate.

Why this line: it opens with the exact popup wording, then stacks three
concrete losses (40 unsaved tabs, the essay due in an hour, your last shred of
patience) against a 5-minute countdown, and lands the joke on the fake choice —
the "Remind me later" button was never real. Honest, specific, and timed at
the worst possible moment.

## Run

Requires Node 22.18 or later (runs TypeScript as-is):

```sh
node main.ts
```

It writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`)
and prints it to stdout. The output is fully deterministic: same bytes on
every run.

## License

MIT — see [LICENSE](LICENSE).
