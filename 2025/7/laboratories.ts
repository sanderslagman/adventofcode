/**
 * Advent of Code 2025 - Day 7: Tachyon Manifold Repair
 * 
 * Fix the teleporter by simulating beam splitting through laboratory equipment.
 * Part 1: Count unique beam paths through splitters and mirrors.
 * Part 2: Count quantum timeline variations with memoized calculations.
 * 
 * Fritzo (Sander Slagman)
 */

const fs = require('node:fs');

interface Position {
  row: number;
  col: number;
}

interface Beam {
  row: number;
  col: number;
}

/**
 * Parse the manifold diagram and find the starting position
 */
/**
 * Parse the input string into a 2D grid and find the starting position
 * @param input - Raw input string with newline-separated rows
 * @returns Object containing the parsed grid and starting position
 */
function parseManifold(input: string): { grid: string[][], startPos: Position } {
  const lines = input.trim().split('\n');
  const grid = lines.map(line => line.split(''));
  
  // Find the starting position marked with 'S'
  let startPos: Position | null = null;
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === 'S') {
        startPos = { row, col };
        break;
      }
    }
    if (startPos) break;
  }
  
  if (!startPos) {
    throw new Error('Starting position S not found in manifold');
  }
  
  return { grid, startPos };
}

/**
 * Simulate tachyon beam movement and splitting for Part 1
 */
/**
 * Simulate beam movement through the manifold, counting splits at '^' characters
 * @param grid - 2D manifold grid
 * @param startPos - Starting position for the beam
 * @returns Number of beam splits that occurred
 */
function simulateBeams(grid: string[][], startPos: Position): number {
  let activeBeams = new Set<string>();
  activeBeams.add(`${startPos.row},${startPos.col}`);
  let splitCount = 0;
  
  while (activeBeams.size > 0) {
    const nextBeams = new Set<string>();
    
    for (const beamKey of activeBeams) {
      const [row, col] = beamKey.split(',').map(Number);
      
      // Move beam down one row
      const nextRow = row + 1;
      
      // Check if beam has exited the manifold
      if (nextRow >= grid.length) {
        continue;
      }
      
      // Check what's at the next position
      const cell = grid[nextRow][col];
      
      if (cell === '^') {
        // Beam hits a splitter - count the split and create new beams
        splitCount++;
        
        // Create left beam (if within bounds)
        if (col > 0) {
          nextBeams.add(`${nextRow},${col - 1}`);
        }
        
        // Create right beam (if within bounds)
        if (col < grid[nextRow].length - 1) {
          nextBeams.add(`${nextRow},${col + 1}`);
        }
      } else if (cell === '.') {
        // Beam continues through empty space
        nextBeams.add(`${nextRow},${col}`);
      }
      // If cell is anything else, beam is absorbed
    }
    
    // Update active beams for next iteration
    activeBeams = nextBeams;
  }
  
  return splitCount;
}

/**
 * Simulate quantum tachyon particle movement through all possible timelines
 * Returns the total number of different timelines the particle ends up on
 */
/**
 * Simulate quantum beam timelines with memoization for performance
 * @param grid - 2D manifold grid
 * @param startPos - Starting position for quantum beams
 * @returns Total number of possible quantum timelines
 */
function simulateQuantumBeams(grid: string[][], startPos: Position): number {
  // Memoization to avoid recalculating the same position
  const memo = new Map<string, number>();
  
  function countTimelines(row: number, col: number): number {
    // Create a key for this position
    const posKey = `${row},${col}`;
    
    // Check if we've already calculated this position
    if (memo.has(posKey)) {
      return memo.get(posKey)!;
    }
    
    // Move down one row
    const nextRow = row + 1;
    
    // Check if particle has exited the manifold - this completes 1 timeline
    if (nextRow >= grid.length) {
      memo.set(posKey, 1);
      return 1;
    }
    
    // Check what's at the next position
    const cell = grid[nextRow][col];
    let timelineCount = 0;
    
    if (cell === '^') {
      // Particle hits a splitter - sum timelines from both directions
      
      // Left timeline (if within bounds)
      if (col > 0) {
        timelineCount += countTimelines(nextRow, col - 1);
      }
      
      // Right timeline (if within bounds) 
      if (col < grid[nextRow].length - 1) {
        timelineCount += countTimelines(nextRow, col + 1);
      }
    } else if (cell === '.') {
      // Particle continues through empty space
      timelineCount = countTimelines(nextRow, col);
    }
    // If cell is anything else, this path ends (0 timelines)
    
    memo.set(posKey, timelineCount);
    return timelineCount;
  }
  
  // Start counting from the initial position
  return countTimelines(startPos.row, startPos.col);
}

/**
 * Solve Part 2: Count quantum timelines
 */
/**
 * Solve Part 2: Count quantum timeline variations in the manifold
 * @param input - Raw puzzle input
 * @returns Total number of quantum timelines
 */
function solveQuantumTachyonManifold(input: string): number {
  const { grid, startPos } = parseManifold(input);
  return simulateQuantumBeams(grid, startPos);
}

/**
 * Solve Part 1: Count beam splits in the tachyon manifold
 * @param input - Raw puzzle input
 * @returns Number of beam splits
 */
function solveTachyonManifold(input: string): number {
  const { grid, startPos } = parseManifold(input);
  return simulateBeams(grid, startPos);
}

/**
 * Test with the example from the problem
 */
function testExample(): void {
  const exampleInput = `.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`;

  console.log('Testing with example:');
  const part1Result = solveTachyonManifold(exampleInput);
  console.log(`Part 1 result: ${part1Result}`);
  console.log(`Part 1 expected: 21`);
  
  if (part1Result === 21) {
    console.log('✅ Part 1 example test passed!');
  } else {
    console.log('❌ Part 1 example test failed!');
  }
  
  const part2Result = solveQuantumTachyonManifold(exampleInput);
  console.log(`Part 2 result: ${part2Result}`);
  console.log(`Part 2 expected: 40`);
  
  if (part2Result === 40) {
    console.log('✅ Part 2 example test passed!');
  } else {
    console.log('❌ Part 2 example test failed!');
  }
}

/**
 * Main function to run the solution
 */
function main(): void {
  // Test with example first
  testExample();
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  // Solve with actual input
  try {
    const input = fs.readFileSync('input.txt', 'utf-8');
    const part1Result = solveTachyonManifold(input);
    const part2Result = solveQuantumTachyonManifold(input);
    
    console.log(`Day 7 Part 1: ${part1Result}`);
    console.log(`Day 7 Part 2: ${part2Result}`);
  } catch (error) {
    console.log('Error: input.txt file not found or invalid.');
    console.error(error);
  }
}

// Run the solution
main();

export { 
  parseManifold, 
  simulateBeams,
  simulateQuantumBeams,
  solveTachyonManifold,
  solveQuantumTachyonManifold
};
