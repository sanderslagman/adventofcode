//--------------------------------------------//
//-- Most Common (Advent of code 2026 day 1) --//
//-- Fritzo (Sander Slagman)                 --//
//--------------------------------------------//


//Load lines into an array
const fs = require("node:fs");
const lines: string[] = fs
  .readFileSync("2026/1/puzzleInput.txt", "utf-8")
  .split("\n")
  .map((line: string) => line.trim())
  .filter((line: string) => line.length > 0);

console.log(`Loaded ${lines.length} lines from puzzleInput.txt`);

//Create a frequency map of IDs
const frequency: Record<string, number> = {};
lines.forEach((id) => {
  frequency[id] = (frequency[id] ?? 0) + 1;
});

//Sort the frequency map and slice top and bottom 3
const sorted = Object.entries(frequency).sort((a, b) => b[1] - a[1]);
const topThree = sorted.slice(0, 3);
const bottomThree = sorted.slice(-3);

console.log("Top 3 most common IDs:");
let runningTotal: number = 1;
topThree.forEach(([id, count]) => {
  console.log(`  ${id}: ${count} times`)
  runningTotal *= parseInt(id);
});
console.log(`Most common IDs multiplied together: ${runningTotal}`)

console.log("Bottom 3 least common IDs:");
runningTotal = 1;
bottomThree.forEach(([id, count]) => {
  console.log(`  ${id}: ${count} times`)
  runningTotal *= parseInt(id);
});
console.log(`Least common IDs multiplied together: ${runningTotal}`)