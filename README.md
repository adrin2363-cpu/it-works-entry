# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) [![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/adrin2363-cpu/it-works-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) [![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/adrin2363-cpu/it-works-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

This is the entry for the make.fun bounty "It Works on My Machine: One Line Excuse".

## The line

I blamed the cache, but the only cache was me: FEATURE_FLAG=true lived in a shell nobody else had.

## How it works

Run `node entry.js` (or `python3 main.py`). Each program writes the line to `output/entry.txt` (UTF-8, the same character count as the chosen line, one line) and also to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when that variable is not set). The programs also work when the repository copy is read-only, as long as `output/entry.txt` already holds the line, and the grader output path honours `MAKEFUN_OUTPUT_DIR`.

The joke is that the mysterious cache was just my undocumented shell environment, which nobody else could reproduce.

## Bounty

Bounty: https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016

Public repo: https://github.com/adrin2363-cpu/it-works-entry
