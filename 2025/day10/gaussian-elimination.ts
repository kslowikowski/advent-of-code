/**
 * Solve A·x = b and return ONLY positive integer solutions.
 * Uses bounded brute-force search (Diophantine solver).
 *
 * @param A  Matrix of coefficients (m × n)
 * @param b  Constants vector (m)
 * @param maxValue  Maximum integer value to try (default: 100)
 * @returns number[] | null
 */
export function solvePositiveIntegerSystem(
  A: number[][],
  b: number[],
  maxValue: number = 100
): number[] | null {
  const m = A.length;
  const n = A[0].length;

  // Recursive backtracking search
  const solution = new Array(n).fill(0);

  function search(variableIndex: number): boolean {
    if (variableIndex === n) {
      // Check if the full solution satisfies A·x = b
      for (let eq = 0; eq < m; eq++) {
        let sum = 0;
        for (let v = 0; v < n; v++) {
          sum += A[eq][v] * solution[v];
        }
        if (sum !== b[eq]) return false;
      }
      return true;
    }

    // Try all positive integers up to maxValue
    for (let val = 1; val <= maxValue; val++) {
      solution[variableIndex] = val;

      if (search(variableIndex + 1)) {
        return true;
      }
    }

    return false;
  }

  const ok = search(0);
  return ok ? [...solution] : null;
}

// Example usage:
//    0   1   2   3   4   5
//   ------------------------
// a  1   0   0   0   0   1
// b  1   0   1   0   0   0
// c  1   0   1   1   1   1
// d  1   0   1   0   1   1
// e  0   1   1   1   1   1
// f  1   1   0   0   1   1
// g  0   1   0   0   1   1
//   ------------------------
//    61  15  50  14  45  50
// const A = [
//   [1, 1, 1, 1, 0, 1, 0],
//   [0, 0, 0, 0, 1, 1, 1],
//   [0, 1, 1, 1, 1, 0, 0],
//   [0, 0, 1, 0, 1, 0, 0],
//   [0, 0, 1, 1, 1, 1, 1],
//   [1, 0, 1, 1, 1, 1, 1],
// ];

// const b = [61, 15, 50, 14, 45, 50];

const A = [
  [2, 5],
  [1, 1],
];

const b = [17, 5];

const result = solvePositiveIntegerSystem(A, b, 50);

console.log(result);
