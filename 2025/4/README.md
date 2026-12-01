# 🎁 Day 4: Forklift Paper Roll Optimization (2025)

*"Help the printing department optimize their forklift operations!"*

The printing department has paper rolls scattered across a grid, and forklifts need to access them efficiently. A paper roll can only be accessed if it has fewer than 4 adjacent paper rolls. Help optimize the workflow so forklifts can break through to the cafeteria!

## Features

- 🚛 **Part 1**: Identifies initially accessible paper rolls
- 🚛 **Part 2**: Recursively removes all possible paper rolls until none remain accessible
- 📍 Grid-based neighbor counting in 8 directions

## Run

```bash
npx tsx forklift.ts
```
