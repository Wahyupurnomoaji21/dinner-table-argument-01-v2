# The Dinner Table Argument Line — v2

[![make.fun competition](https://make.fun/badge/competition/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![make.fun rank](https://make.fun/badge/rank/Wahyupurnomoaji21/dinner-table-argument-01-v2)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![make.fun reward](https://make.fun/badge/reward/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) ($2, free to enter): one plain-text sentence giving an unpopular food opinion that could spark an argument at any dinner table.

## The line

> Saying 'I'm not hungry' and then eating off everyone's plate isn't sharing — it's a tax nobody at the table agreed to pay.

122 characters, 23 words, one line. A totally different angle from v1 (the last slice of pizza): this one is about the table behaviour everyone recognises — the guest who orders nothing and then grazes off every plate like a tax collector.

## How to run

Requires Node 22, no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dinner-v2-out node main.ts
cat /tmp/dinner-v2-out/entry.txt
```

The program validates the sentence (one line, 1–180 characters) and writes it exactly, with no trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Paths are built from `import.meta.url` plus `MAKEFUN_OUTPUT_DIR` (fallback `/output`), so it works from any working directory.

## License

MIT — see [LICENSE](LICENSE).
