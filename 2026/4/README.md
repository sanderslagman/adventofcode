# 🏷️ Day 4: Barcode Repair (2026)

*"The barcodes on the shipping containers have been too damaged to read clearly!"*

Barcodes are sequences of colors (`r`, `o`, `y`, `g`, `b`, `v`). Some spots are unreadable and marked with `?`. A special printer lets you give it a short sequence of colors, and it repeats that sequence over and over until the barcode is the right length. The goal is to find the shortest possible sequence that produces a valid barcode.

For example, `rgbrgbrgbr` can be printed with just `rgb` — the printer repeats it and cuts it off at the right length.

## Parts

- 🟩 **Part 1**: For each barcode, find the shortest instruction sequence. Add them all up.
- 🔄 **Part 2**: Treat all barcodes joined together as one giant barcode, and find its shortest instruction sequence.

## Solution

We dont actually need to know the pattern, we just need to know the lenght so it repeats, and fits the given broken code.
Instead of trying every possible sequence length and checking if it works, we look for **conflicts** first.

A conflict is two positions in the barcode that are both readable, but have different colors. If two such positions are exactly `k` apart (or any multiple of `k` apart), then a sequence of length `k` would put them on the same step of the repeating pattern — which is impossible since they need to be different colors. So that `k` is ruled out.

The algorithm:
1. Find all pairs of positions with different known colors and record their distances
2. Any sequence length that evenly divides one of those distances is ruled out
3. The answer is the smallest sequence length that isn't ruled out

If there are no conflicts at all (all readable colors are the same, or everything is `?`), then a single instruction always works.

> **Note:** Windows line endings add an invisible `\r` character to each line, which gets mistaken for a color and creates false conflicts. The code splits on `/\r?\n/` to handle this.

## Bonus: Pattern Visualization

Running the solution also generates a `patterns.txt` file showing the actual instruction sequence found for every barcode, along with its length:

```
v??g? → vgyg (4)
???? → r (1)
o??v???y → ovyvo (5)
...

Part 2 pattern (length 42): ...
```

## Run

```bash
npx tsx barcodes.ts
```
