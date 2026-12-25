import { Solution, solveLinearSystem } from './solve-linear-system';

describe('solveLinearSystem', () => {
  it('should solve a simple 2x2 system', () => {
    const matrix = [
      [2, 1, 5],
      [1, -1, 1],
    ];
    const result = solveLinearSystem(matrix);
    expect(result).toEqual({
      type: 'unique',
      solution: [2, 1],
    } as Solution);
  });

  it('should solve a simple 3x3 system', () => {
    const matrix = [
      [2, 1, -1, 8],
      [-3, -1, 2, -11],
      [-2, 1, 2, -3],
    ];
    const result = solveLinearSystem(matrix);
    expect(result).toEqual({
      type: 'unique',
      solution: [2, 3, -1],
    } as Solution);
  });

  it('should handle a single equation', () => {
    const matrix = [[3, 9]];
    const result = solveLinearSystem(matrix);
    expect(result).toEqual({
      type: 'unique',
      solution: [3],
    } as Solution);
  });

  it('should handle no solution case', () => {
    const matrix = [
      [1, 1, 2],
      [2, 2, 5],
    ];
    const result = solveLinearSystem(matrix);
    expect(result).toEqual({
      type: 'none'
    } as Solution);
  });

  it('should handle infinite solution case', () => {
    const matrix = [
      [1, 1, 1, 2],
      [2, 2, 2, 4],
      [1, 4, 5, 3],
    ];
    const result = solveLinearSystem(matrix);
    expect(result).toEqual({
      type: 'infinite',
      matrix: [
        [2, 2, 2, 4],
        [0, 3, 4, 1],
      ],
    } as Solution);
  });
});
