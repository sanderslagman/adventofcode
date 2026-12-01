# 🎁 Day 1: Dusty Shed (2026)

*"Bad weather has grounded the planes — time to fire up the Christmas train!"*

The North Pole's supply chain is in chaos. With planes grounded and December 12th looming, the Elves need to raid a dusty shed full of labeled crates to find six types of critical supplies. The crates are identified by ID numbers, and the most frequently appearing IDs are the ones the Elves need.

## Parts

- 🚂 **Part 1**: Find the three most common container IDs and multiply them together
- 🔧 **Part 2**: Find the three least common container IDs and multiply them together

## Solution 
Create a frequency map from the list, sort it, slice it 0-3 for most common and -3 for least common.

## Run

```bash
npx tsx mostCommon.ts
```
