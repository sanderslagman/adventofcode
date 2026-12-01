/**
 * Advent of Code 2025 - Day 8: Junction Box Circuits
 * 
 * Help the Elves connect suspended junction boxes with Christmas light strings.
 * Part 1: Connect 1000 shortest pairs and find product of three largest circuits.
 * Part 2: Connect all boxes into one circuit and find final connection coordinates.
 * 
 * Fritzo (Sander Slagman)
 */

const fs = require('node:fs');

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Connection {
  point1: number;
  point2: number;
  distance: number;
}

/**
 * Union-Find data structure for tracking connected components
 */
class UnionFind {
  private parent: number[];
  private rank: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }

  find(x: number): number {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];
  }

  union(x: number, y: number): boolean {
    const px = this.find(x);
    const py = this.find(y);
    
    if (px === py) return false; // Already connected
    
    // Union by rank
    if (this.rank[px] < this.rank[py]) {
      this.parent[px] = py;
    } else if (this.rank[px] > this.rank[py]) {
      this.parent[py] = px;
    } else {
      this.parent[py] = px;
      this.rank[px]++;
    }
    
    return true;
  }

  getComponentSizes(): number[] {
    const components = new Map<number, number>();
    
    for (let i = 0; i < this.parent.length; i++) {
      const root = this.find(i);
      components.set(root, (components.get(root) || 0) + 1);
    }
    
    return Array.from(components.values()).sort((a, b) => b - a);
  }
}

/**
 * Parse the input string into an array of 3D points
 * @param input - Raw input with comma-separated coordinates
 * @returns Array of Point3D objects
 */
function parseInput(input: string): Point3D[] {
  return input.trim().split('\n').map(line => {
    const [x, y, z] = line.split(',').map(Number);
    return { x, y, z };
  });
}

/**
 * Calculate 3D Euclidean distance between two points
 * @param p1 - First point
 * @param p2 - Second point
 * @returns Distance between the points
 */
function distance3D(p1: Point3D, p2: Point3D): number {
  return Math.sqrt(
    Math.pow(p1.x - p2.x, 2) + 
    Math.pow(p1.y - p2.y, 2) + 
    Math.pow(p1.z - p2.z, 2)
  );
}

/**
 * Generate all possible connections between points, sorted by distance
 * @param points - Array of 3D points
 * @returns Array of connections sorted by distance (shortest first)
 */
function generateAllConnections(points: Point3D[]): Connection[] {
  const connections: Connection[] = [];
  
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      connections.push({
        point1: i,
        point2: j,
        distance: distance3D(points[i], points[j])
      });
    }
  }
  
  return connections.sort((a, b) => a.distance - b.distance);
}

/**
 * Solve Part 1: Attempt to make a specific number of connections and find largest circuits
 * @param input - Raw puzzle input with junction box coordinates
 * @param maxAttempts - Maximum number of connection attempts to make
 * @returns Product of the three largest circuit sizes
 */
function solvePart1(input: string, maxAttempts: number): number {
  const points = parseInput(input);
  const connections = generateAllConnections(points);
  const unionFind = new UnionFind(points.length);
  
  console.log(`Junction boxes: ${points.length}`);
  console.log(`Attempting ${maxAttempts} shortest connections...`);
  
  let actualConnections = 0;
  let attempts = 0;
  
  for (const connection of connections) {
    if (attempts >= maxAttempts) {
      break;
    }
    
    attempts++;
    
    // Try to connect the two points
    const connected = unionFind.union(connection.point1, connection.point2);
    if (connected) {
      actualConnections++;
      if (maxAttempts <= 20) { // Only show details for small examples
        console.log(`Connection ${actualConnections}: Points ${connection.point1} ↔ ${connection.point2} (distance: ${connection.distance.toFixed(2)})`);
      }
    } else if (maxAttempts <= 20) {
      console.log(`Skipped: Points ${connection.point1} and ${connection.point2} already connected`);
    }
  }
  
  console.log(`\nAttempted connections: ${attempts}`);
  console.log(`Actual connections made: ${actualConnections}`);
  
  const componentSizes = unionFind.getComponentSizes();
  console.log(`Total circuits: ${componentSizes.length}`);
  console.log(`Circuit sizes: ${componentSizes}`);
  
  // Get the three largest circuits
  const threeLargest = componentSizes.slice(0, 3);
  const result = threeLargest.reduce((product, size) => product * size, 1);
  
  console.log(`Three largest: ${threeLargest.join(' × ')} = ${result}`);
  
  return result;
}

/**
 * Solve Part 2: Connect all junction boxes into one circuit and find the final connection
 * @param input - Raw puzzle input with junction box coordinates
 * @returns Product of X coordinates of the last two junction boxes connected
 */
function solvePart2(input: string): number {
  const points = parseInput(input);
  const connections = generateAllConnections(points);
  const unionFind = new UnionFind(points.length);
  
  console.log(`Junction boxes: ${points.length}`);
  console.log(`Connecting until all boxes are in one circuit...`);
  
  let actualConnections = 0;
  let lastConnectionPoint1: number | null = null;
  let lastConnectionPoint2: number | null = null;
  
  for (const connection of connections) {
    // Try to connect the two points
    const connected = unionFind.union(connection.point1, connection.point2);
    if (connected) {
      actualConnections++;
      lastConnectionPoint1 = connection.point1;
      lastConnectionPoint2 = connection.point2;
      
      // Check if all boxes are now in one circuit
      const componentSizes = unionFind.getComponentSizes();
      if (componentSizes.length === 1) {
        console.log(`\nAll boxes connected after ${actualConnections} connections`);
        console.log(`Final connection: Point ${connection.point1} ↔ Point ${connection.point2}`);
        console.log(`Coordinates: (${points[connection.point1].x},${points[connection.point1].y},${points[connection.point1].z}) ↔ (${points[connection.point2].x},${points[connection.point2].y},${points[connection.point2].z})`);
        
        const result = points[connection.point1].x * points[connection.point2].x;
        console.log(`X coordinates: ${points[connection.point1].x} × ${points[connection.point2].x} = ${result}`);
        return result;
      }
    }
  }
  
  // This shouldn't happen if we have enough connections
  throw new Error('Failed to connect all boxes into one circuit');
}

// Solve with actual input
try {
  const actualInput = fs.readFileSync('input.txt', 'utf8');
  
  console.log('=== Day 8: Junction Box Circuits ===');
  const answer1 = solvePart1(actualInput, 1000);
  console.log(`Part 1 Answer: ${answer1}`);
  
  const answer2 = solvePart2(actualInput);
  console.log(`Part 2 Answer: ${answer2}`);
} catch (error) {
  console.log('Error reading input.txt:', error);
}