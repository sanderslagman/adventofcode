//--------------------------------------------//
//-- Barcodes (Advent of code 2026 day 4)    --//
//-- Fritzo (Sander Slagman)                 --//
//--------------------------------------------//

const fs = require("node:fs");
const barcodes: string[] = fs
  .readFileSync("./puzzleInput.txt", "utf-8")
  .trim()
  .split(/\r?\n/); //<- Make sure to split on both Windows and Linux line endings, /r can be seen as a r instruction otherwhise.

const oneLongBarcode = barcodes.join("");

// For a given barcode, find the minimum number of printer instructions.
//
// Key insight: the printer assigns position i the color instructions[i % k].
// So k is INVALID if two positions i < j with different known colors satisfy
// k | (j - i)  — i.e., k divides a "conflict distance".
//
// Algorithm:
//   1. Collect all conflict distances (O(known²)).
//   2. Sieve: mark every divisor of every conflict distance as a bad k (O(d·√d)).
//   3. Return the smallest k ∈ [1,n] not marked bad (O(n)).
function minInstructions(barcode: string): number {
  const n = barcode.length;

  // Step 1: collect conflict distances
  const conflictDists: number[] = [];
  for (let i = 0; i < n; i++) {
    if (barcode[i] === "?") continue;
    for (let j = i + 1; j < n; j++) {
      if (barcode[j] !== "?" && barcode[j] !== barcode[i]) {
        conflictDists.push(j - i);
      }
    }
  }

  if (conflictDists.length === 0) return 1;

  // Step 2: sieve — mark all divisors of conflict distances as bad k values
  const bad = new Uint8Array(n + 1);
  for (const d of conflictDists) {
    for (let k = 1; k * k <= d; k++) {
      if (d % k === 0) {
        if (k <= n) bad[k] = 1;
        if (d / k <= n) bad[d / k] = 1;
      }
    }
  }

  // Step 3: first valid k
  for (let k = 1; k <= n; k++) {
    if (!bad[k]) return k;
  }
  return n;
}

// Given a barcode and a known-valid k, build the actual instruction string.
// For each slot, pick the known color at that slot position (or 'r' if all are '?').
function findPattern(barcode: string, k: number): string {
  const pattern: string[] = [];
  for (let j = 0; j < k; j++) {
    let color = "r";
    for (let i = j; i < barcode.length; i += k) {
      if (barcode[i] !== "?") { color = barcode[i]; break; }
    }
    pattern.push(color);
  }
  return pattern.join("");
}

function part1(): void {
  const total = barcodes.reduce((sum, b) => sum + minInstructions(b), 0);
  console.log(`SOLUTION: ${total}`);
}

function part2(): void {
  const total = minInstructions(oneLongBarcode);
  console.log(`SOLUTION: ${total}`);
}

function patternVisualization(): void {
  const lines: string[] = [];

  for (const b of barcodes) {
    const k = minInstructions(b);
    lines.push(`${b} → ${findPattern(b, k)} (${k})`);
  }

  const k2 = minInstructions(oneLongBarcode);
  const pattern2 = findPattern(oneLongBarcode, k2);
  lines.push(`\nPart 2 pattern (length ${k2}): ${pattern2}`);

  fs.writeFileSync("./patterns.txt", lines.join("\n"), "utf-8");
  console.log(`Patterns written to patterns.txt`);
}

console.time("part1");
part1();
console.timeEnd("part1");
console.time("part2");
part2();
console.timeEnd("part2");
console.time("patternVisualization");
patternVisualization();
console.timeEnd("patternVisualization");
