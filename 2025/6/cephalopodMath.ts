/**
 * Advent of Code 2025 - Day 6: Cephalopod Math Homework
 * 
 * Help the cephalopods solve their math homework by parsing space-delimited
 * numbers and operators from a worksheet, then performing calculations.
 * 
 * Fritzo (Sander Slagman)
 */

const fs = require("node:fs");

var data: string[][] = [];
var operations: string[] = [];

/**
 * Represents a math problem with operand and numbers
 */
interface MathProblem {
  operand: string;
  numbers: number[];
}

var problems: MathProblem[] = [];

/**
 * Main function to parse and solve the cephalopod math worksheet
 */
async function main() {
  parseWorksheet();
}

/**
 * Parse the space-delimited worksheet format and extract math problems
 * Handles variable spacing between numbers and operators
 */
function parseWorksheet() {
  const input = fs.readFileSync("input.txt", "utf-8");
  const lines = input.trim().split("\n");
  const operationLine = lines[lines.length - 1];
  const numberLines = lines.slice(0, -1);
  numberLines.forEach((line, index) => {numberLines[index] = line + "$";}); //Add $ for EOL   
  console.log("Operation line:", operationLine);

  // Find operation positions and calculate column widths
  const columnInfo: Array<{
    operation: string;
    startPos: number;
    width: number;
  }> = [];

  for (let i = 0; i < operationLine.length; i++) {
    const char = operationLine[i];
    if (char === "+" || char === "*") {
      // Found an operation, now calculate its column width
      let width = 1; // Start with the operation character itself

      // Count following spaces until next non-space or end
      let j = i + 1;
      while ((j < operationLine.length) && (operationLine[j] === " ")) {
        width++;
        j++;
      }

      // For the last column, if it goes to the end, include remaining characters
      if (j === operationLine.length) {
        // This is the last column, check if there are more characters in number lines
        const maxLineLength = Math.max(...numberLines.map((line: string) => line.length));
        if (maxLineLength > j) {
          width += maxLineLength - j;
        }
      }

      columnInfo.push({
        operation: char,
        startPos: i,
        width: width,
      });
    }
  }

  console.log("Column info:", columnInfo);
  columnInfo.forEach((col) => {
    const numbers: number[] = [];
    for (let i = 0; i < col.width; i++) {
      const lineIndex = col.startPos + i;
      let newNum = "";
      numberLines.forEach((line: string) => {
        newNum += line[lineIndex] || " ";
      });
      const parsedNum = parseInt(newNum.trim());
      if (!isNaN(parsedNum)) {
        numbers.push(parsedNum);
      }
    }
    problems.push({
      operand: col.operation,
      numbers: numbers,
    });
  });
}

main().then(() => {
  let grandTotal = 0;
  
  problems.forEach((problem, i) => {
    let result = problem.numbers[0] || 0;
    
    for (let j = 1; j < problem.numbers.length; j++) {
      if (problem.operand === '+') {
        result += problem.numbers[j];
      } else if (problem.operand === '*') {
        result *= problem.numbers[j];
      }
    }
    
    console.log(`Problem ${i + 1}: ${problem.numbers.join(` ${problem.operand} `)} = ${result}`);
    grandTotal += result;
  });
  
  console.log(`\nDay 6 solution: ${grandTotal}`);
});
