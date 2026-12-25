export type Solution =
  | {
      type: 'unique';
      solution: number[];
    }
  | {
      type: 'none';
    }
  | {
      type: 'infinite';
      matrix: number[][];
    };

function roundFloatingNumbers(n: number, eps = 1e-10) {
  return Math.abs(n) < eps ? 0 : Math.round(n / eps) * eps;
}

export function solveLinearSystem(matrix: number[][]): Solution {
  let rows = matrix.length;
  const columns = matrix[0].length;

  for (let i = 0; i < Math.min(rows, columns); i++) {
    // Search for maximum in this column
    let maxEl = Math.abs(matrix[i][i]);
    let maxRow = i;
    for (let k = i + 1; k < rows; k++) {
      if (Math.abs(matrix[k][i]) > maxEl) {
        maxEl = Math.abs(matrix[k][i]);
        maxRow = k;
      }
    }

    // Swap maximum row with current row
    const tmp = matrix[maxRow];
    matrix[maxRow] = matrix[i];
    matrix[i] = tmp;

    if (maxEl !== 0) {
      // Make all rows below this one 0 in current column
      for (let k = i + 1; k < rows; k++) {
        const c = -matrix[k][i] / matrix[i][i];
        for (let j = i; j < columns; j++) {
          if (i === j) {
            matrix[k][j] = 0;
          } else {
            matrix[k][j] += c * matrix[i][j];
          }
        }
      }
    }
  }

  // delete all rows with only zeros
  for (let i = rows - 1; i >= 0; i--) {
    const allZero = matrix[i].every((val) => val === 0);
    if (allZero) {
      matrix.splice(i, 1);
    }
  }
  rows = matrix.length;

  // Check for no solution
  for (let i = 0; i < rows; i++) {
    const allZero = matrix[i].slice(0, columns - 1).every((val) => val === 0);
    if (allZero && matrix[i][columns - 1] !== 0) {
      return { type: 'none' }; // No solution
    }
  }

  // Check for infinite solutions
  if (rows < columns - 1) {
    return { type: 'infinite', matrix }; // Infinite solutions
  }

  // Check for unique solution
  if (rows === columns - 1) {
    // Solve equation Ax=b for an upper triangular matrix A
    const x: number[] = new Array(columns - 1).fill(0);
    for (let i = rows - 1; i >= 0; i--) {
      if (matrix[i][i] === 0) {
        return { type: 'none' }; // No solution
      }
      x[i] = roundFloatingNumbers(matrix[i][columns - 1] / matrix[i][i]);
      for (let k = i - 1; k >= 0; k--) {
        matrix[k][columns - 1] = roundFloatingNumbers(
          matrix[k][columns - 1] - matrix[k][i] * x[i]
        );
      }
    }
    return { type: 'unique', solution: x };
  }

  return { type: 'none' }; // No solutions
}
