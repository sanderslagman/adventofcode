# 🤖 Day 2: Robot (2026)

*"Some of the keys on the Elves' keyboard are broken - but they can still rearrange what's already there."*

A robot sits on a dial of six colored waypoints (`r`, `o`, `y`, `g`, `b`, `v`) arranged in a loop, and follows a program of single-letter instructions telling it which waypoint to move to next. Moving forward around the loop from one waypoint to another costs one step per position travelled, wrapping back around from `v` to `r`.

## Parts

- 🚂 **Part 1**: Follow the program exactly as given, starting from `r`, and total up the distance travelled.
- 🔧 **Part 2**: The Elves can only rearrange the existing instructions, not type new ones. Reorder the program so that every instruction moves the robot as far as possible - at each step, always pick whichever remaining color is furthest from the robot's current waypoint.

## Solution

**Part 1** just walks the program in order, looking up each `from -> to` distance in a generated distance map and summing it. The map is built from the `waypoints` array itself (not hardcoded), using each waypoint's index to work out how far forward it is to any other waypoint, wrapping with a modulo.

**Part 2** could brute-force the greedy rule by re-scanning the remaining instruction counts at every one of the ~1000 steps, but there's a shortcut: the "stay on the same waypoint" distance is a full loop around the cycle (6), which is always bigger than any distance to a *different* waypoint (at most 5). That means whenever a color still has instructions left, repeating it always beats switching away - so the optimal order always groups every occurrence of a color into one uninterrupted run.

That turns the problem into two cheap pieces instead of one long simulation:

1. Count how many instructions of each color exist. Every repeat within a run costs exactly one full loop, so that part is just `6 * (count - 1)` added directly, no simulation needed.
2. Only the order of the (at most 6) *distinct* colors actually present still needs deciding, via the same greedy "furthest remaining color" rule - a handful of steps instead of nearly a thousand.

## Run

```bash
npx tsx robot.ts
```
