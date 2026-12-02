//--------------------------------------------//
//-- Robot (Advent of code 2026 day 2)      --//
//-- Fritzo (Sander Slagman)                 --//
//--------------------------------------------//

//Load characters into an array
// The puzzle input is one long line of waypoint letters with no separators,
// so splitting on "" turns it straight into a program of single-char instructions.
const fs = require("node:fs");
const program: string[] = fs
  .readFileSync("./puzzleInput.txt", "utf-8")
  .split("");

console.log(`Loaded ${program.length} chars from puzzleInput.txt`);

// The six waypoint colors, in the order they appear around the cycle.
// Position in this array is all that matters for distance: moving to the
// next entry costs 1, two entries over costs 2, and so on, wrapping from
// the last entry ("v") back around to the first ("r").
const waypoints = ["r", "o", "y", "g", "b", "v"] as const;
type Waypoint = (typeof waypoints)[number];
type WaypointDistances = Record<Waypoint, Record<Waypoint, number>>;

// Builds a full from -> to distance lookup for every waypoint pair, generated
// from the `waypoints` order above rather than hardcoded, so it stays correct
// if the cycle is ever reordered or extended.
function buildWaypointDistances(
  points: readonly Waypoint[],
): WaypointDistances {
  const n = points.length;
  const distances = {} as WaypointDistances;

  points.forEach((from, fromIndex) => {
    const row = {} as Record<Waypoint, number>;
    points.forEach((to, toIndex) => {
      // Forward distance around the cycle, wrapping with the modulo.
      const diff = (toIndex - fromIndex + n) % n;
      // Staying on the same waypoint still means a full loop around the cycle.
      row[to] = diff === 0 ? n : diff;
    });
    distances[from] = row;
  });

  return distances;
}
const waypointDistances: WaypointDistances = buildWaypointDistances(waypoints);


// Part 1: follow the program exactly as given and total up the distance
// travelled, starting from the red waypoint.
function part1(): void {
  let totalDistance: number = 0;
  let currentWaypoint: Waypoint = "r";
  program.forEach((char, index) => {
    if (!waypoints.includes(char as Waypoint)) {
      console.warn(`Skipping unknown character '${char}' at index ${index}`);
      return;
    }
    console.log(`Moving from ${currentWaypoint} to ${char}`);
    totalDistance += waypointDistances[currentWaypoint][
      char as Waypoint
    ] as number;
    currentWaypoint = char as Waypoint;
  });
  console.log(`Total distance: ${totalDistance}`);
}

// Part 2: the Elves can rearrange the program freely, so instead of following
// the given order we pick, at every step, whichever remaining color moves the
// robot the furthest from where it currently is.
//
// Naively this means simulating all `program.length` steps, re-scanning the
// remaining colors each time. But the self-distance (a full loop, `n`) is
// always strictly the largest distance available - bigger than any distance
// to a different waypoint (which maxes out at `n - 1`). So whenever a color
// still has instructions left, repeating it always beats switching away. That
// guarantees the optimal order groups every occurrence of a color into one
// consecutive run - the robot never leaves a color's run early to come back
// to it later.
//
// That lets us skip simulating the repeats entirely:
//   - a color appearing `k` times contributes one "entry" transition plus
//     `(k - 1)` full loops for staying put, and the full loops can just be
//     multiplied in directly;
//   - the only thing left to actually work out is the order of the (at most
//     6) *distinct* colors present, which is a tiny greedy walk instead of a
//     pass over the whole program.
function part2(): void {
  // Count how many instructions of each color are available to rearrange.
  const counts = {} as Record<Waypoint, number>;
  waypoints.forEach((waypoint) => {
    counts[waypoint] = 0;
  });
  program.forEach((char) => {
    if (!waypoints.includes(char as Waypoint)) return;
    counts[char as Waypoint]++;
  });

  console.log("Counts of each waypoint:", counts);

  // Add the "staying in place" distance for every repeat up front - no need
  // to simulate these step by step, each one always costs a full loop.
  let totalDistance = 0;
  waypoints.forEach((waypoint) => {
    if (counts[waypoint] > 0) {
      totalDistance += waypoints.length * (counts[waypoint] - 1);
    }
  });

  // All that's left is to order the (at most 6) distinct colors present,
  // greedily picking whichever one is furthest from the current waypoint.
  let currentWaypoint: Waypoint = "r";
  const present = new Set(waypoints.filter((waypoint) => counts[waypoint] > 0));

  while (present.size > 0) {
    const distancesFromHere = waypointDistances[currentWaypoint];
    let bestWaypoint: Waypoint | null = null;
    let bestDistance = -1;

    present.forEach((waypoint) => {
      const distance = distancesFromHere[waypoint];
      if (distance > bestDistance) {
        bestDistance = distance;
        bestWaypoint = waypoint;
      }
    });

    if (bestWaypoint === null) break;

    present.delete(bestWaypoint);
    totalDistance += bestDistance;
    currentWaypoint = bestWaypoint;
  }

  console.log(`Part 2 - Total distance: ${totalDistance}`);
}

part1();
part2();
