import { Input, Machine } from './get-input';
import { solveLinearSystem } from '../../../../libs/math-utils/src/index';

export function solve(input: Input): number {
  return input.reduce(
    (sum, machine: Machine) => sum + getShortestPath(machine),
    0
  );
}

export function getShortestPath(machine: Machine): number {
  const matrix: number[][] = Array.from(
    { length: machine.joltageRequirements.length },
    () => Array(machine.wirings.length + 1).fill(0)
  );

  for (let i = 0; i < machine.wirings.length; i++) {
    for(const wiring of machine.wirings[i]) {
      matrix[wiring][i] = 1;
    }
  }

  for (let i = 0; i < machine.joltageRequirements.length; i++) {
    matrix[i][matrix[0].length - 1] = machine.joltageRequirements[i];
  }

  const solution = solveLinearSystem(matrix);

  if(solution.type !== 'unique' || !solution.solution) {
    console.log('No unique solution found for machine:', machine);
    console.log('Solution type:', solution.type);
    if(solution.type === 'infinite') {
      console.log('Matrix:', solution.matrix);
    }
    return 0;
  }

  return solution.solution.reduce((sum, val) => sum + val, 0);
}
