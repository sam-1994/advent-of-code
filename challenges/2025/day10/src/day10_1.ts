import { Input, Machine } from './get-input';

export function solve(input: Input): number {
  return input.reduce(
    (sum, machine: Machine) => sum + getShortestPath(machine),
    0
  );
}

export function getShortestPath(machine: Machine): number {
  const shortestPathsMap: Map<string, number[]> = new Map();

  const states: Array<{ state: string; buttons: number[] }> = [
    {
      state: '.'.repeat(machine.desiredLights.length),
      buttons: [],
    },
  ];

  while(states.length > 0) {
    const currentState = states.shift();

    if (!currentState) {
      break;
    }

    if (shortestPathsMap.has(currentState.state)) {
      continue;
    }
    shortestPathsMap.set(currentState.state, currentState.buttons);

    if (currentState.state === machine.desiredLights) {
      break;
    }

    for (let i = 0; i < machine.wirings.length; i++) {
      const newState = currentState.state.split('');
      for (const lightIndex of machine.wirings[i]) {
        if(newState[lightIndex] === '#') {
          newState[lightIndex] = '.';
        } else {
          newState[lightIndex] = '#';
        }
      }
      states.push({
        state: newState.join(''),
        buttons: [...currentState.buttons, i],
      });
    }
  }

  return shortestPathsMap.get(machine.desiredLights)?.length || 0;
}
