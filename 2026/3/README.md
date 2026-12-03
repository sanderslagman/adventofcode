# 🌲 Day 3: Foggy Forest (2026)

*"Is this forest natural, or were the trees planted artificially?"*

The Elves need to determine if a forest is natural or artificial by analysing tree patterns. You're given a grid map where `#` represents trees and `.` represents ground. Artificial forests tend to have trees planted in geometric patterns — specifically, at the corners of squares.

## Parts

- 🟩 **Part 1**: Count all axis-aligned squares whose four corners are trees
- 🔄 **Part 2**: Count all squares at any rotation whose four corners are trees

## Solution

**Part 1** uses bitmasks. Each row is encoded as a `bigint` where set bits represent tree columns. For each pair of rows separated by spacing `s`, ANDing their bitmasks gives columns with trees in both rows. Shifting that result right by `s` and ANDing with itself finds column pairs that are also `s` apart — each set bit is one valid square.

**Part 2** uses geometry. For every ordered pair of trees (P1, P2), the edge vector `(dr, dc)` rotated 90° clockwise gives `(dc, -dr)`. The other two square corners are `P1 + (dc, -dr)` and `P2 + (dc, -dr)`. If both are trees, it's a valid square. Since each square has 4 directed edges, every square is counted 4 times — divide by 4. Itterate over all possible trees, so tree 1 against 2, 3, 4, .., then tree 2 against 3, 4, 5, ... etc. To reduce the search space, we add each tree coordinate to a set. Based on the coords of the vector math, we can just query the set. Could probably be optimized further, but as a single tree can technically be part of a large number of squares, it would be very hard.

## Run

```bash
npx tsx treeGrid.ts
```
