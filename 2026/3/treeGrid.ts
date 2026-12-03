//--------------------------------------------//
//-- Tree grid (Advent of code 2026 day 3)   --//
//-- Fritzo (Sander Slagman)                 --//
//--------------------------------------------//

// Load grid from file; '#' = tree, '.' = ground
const fs = require("node:fs");
const grid: string[] = fs
  .readFileSync("./puzzleInput.txt", "utf-8")
  .trim()
  .split("\n");

const ROWS = grid.length;
const COLS = grid[0].length;

// Encode each row as a bigint bitmask: column 0 → MSB, column COLS-1 → LSB
const gridBitMask: bigint[] = grid.map((row) => {
  let bitMask = 0n;
  for (let col = 0; col < COLS; col++) {
    if (row[col] === "#") {
      bitMask |= 1n << BigInt(COLS - 1 - col);
    }
  }
  return bitMask;
});

// Part 1: Count axis-aligned squares (corners must be trees).
// For each pair of rows separated by `s` rows, AND their bitmasks to find
// columns that have trees in both rows. Shifting that result right by `s`
// and ANDing with itself finds columns where both col and col+s are set —
// each set bit is one valid axis-aligned square of side length `s`.
function part1(): void {
  let treeGridsFound: number = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let searchSpacing = 1; row + searchSpacing < ROWS; searchSpacing++) {
      const commonCols = gridBitMask[row] & gridBitMask[row + searchSpacing];
      const s = BigInt(searchSpacing);
      treeGridsFound += popcount(commonCols & (commonCols >> s));
    }
  }
  console.log(`SOLUTION: ${treeGridsFound}`);
}

// Count set bits in a bigint (Brian Kernighan's algorithm)
function popcount(byte: bigint): number {
  let count: number = 0;
  while (byte) {
    byte &= byte - 1n; // Clear the least significant bit set
    count++;
  }
  return count;
}

// Part 2: Count squares at any rotation.
// A square is defined by any two adjacent corners P1 and P2. Given edge
// vector (dr,dc), rotating it 90° clockwise gives (dc,-dr), which points
// to the other two corners: P1+(dc,-dr) and P2+(dc,-dr).
// Every valid square has 4 directed edges, so each square is counted 4
// times → divide result by 4.
function part2(): void {
  const trees: [number, number][] = [];
  const treeSet = new Set<number>();

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === "#") {
        trees.push([r, c]);
        treeSet.add(r * COLS + c);
      }
    }
  }

  const has = (r: number, c: number): boolean =>
    r >= 0 && r < ROWS && c >= 0 && c < COLS && treeSet.has(r * COLS + c);

  let count = 0;
  for (const [r1, c1] of trees) {
    for (const [r2, c2] of trees) {
      if (r1 === r2 && c1 === c2) continue;
      const dr = r2 - r1;
      const dc = c2 - c1;
      // 90° CW rotation of (dr,dc) is (dc,-dr); check the other two corners
      if (has(r2 + dc, c2 - dr) && has(r1 + dc, c1 - dr)) {
        count++;
      }
    }
  }

  console.log(`SOLUTION: ${count / 4}`);
}

console.time("part1");
part1();
console.timeEnd("part1");

console.time("part2");
part2();
console.timeEnd("part2");