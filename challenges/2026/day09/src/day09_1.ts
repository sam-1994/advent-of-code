import { Input, Tiles } from './get-input';

const connectionHashMap: Record<string, Tiles> = {
  '0011': Tiles.RIGHT_BOTTOM,
  '0101': Tiles.LEFT_BOTTOM,
  '0110': Tiles.LEFT_RIGHT,
  '1001': Tiles.TOP_BOTTOM,
  '1010': Tiles.RIGHT_TOP,
  '1100': Tiles.LEFT_TOP,
};

const blockedHashMap: Record<string, Tiles> = {
  '1100': Tiles.RIGHT_BOTTOM,
  '1010': Tiles.LEFT_BOTTOM,
  '1001': Tiles.LEFT_RIGHT,
  '0110': Tiles.TOP_BOTTOM,
  '0101': Tiles.RIGHT_TOP,
  '0011': Tiles.LEFT_TOP,
};

const printingTimeMap: Record<Tiles, number> = {
  [Tiles.OBSTRUCTION]: 0,
  [Tiles.DAMAGED]: 0,
  [Tiles.TOP_BOTTOM]: 2,
  [Tiles.LEFT_RIGHT]: 3,
  [Tiles.RIGHT_BOTTOM]: 5,
  [Tiles.LEFT_BOTTOM]: 7,
  [Tiles.RIGHT_TOP]: 11,
  [Tiles.LEFT_TOP]: 13,
};

function deduceMap(map: Tiles[][]): Tiles[][] {
  printMap(map);

  let deductionsFound: boolean;
  do {
    deductionsFound = false;
    for (let y = 0; y < map.length; y++) {
      for (let x = 0; x < map[y].length; x++) {
        if (map[y][x] !== Tiles.DAMAGED) {
          continue;
        }

        const isTopConnected =
          y > 0 &&
          [Tiles.TOP_BOTTOM, Tiles.LEFT_BOTTOM, Tiles.RIGHT_BOTTOM].indexOf(
            map[y - 1][x]
          ) >= 0;
        const isTopBlocked =
          !isTopConnected && (y === 0 || map[y - 1][x] !== Tiles.DAMAGED);

        const isLeftConnected =
          x > 0 &&
          [Tiles.RIGHT_TOP, Tiles.LEFT_RIGHT, Tiles.RIGHT_BOTTOM].indexOf(
            map[y][x - 1]
          ) >= 0;
        const isLeftBlocked =
          !isLeftConnected && (x === 0 || map[y][x - 1] !== Tiles.DAMAGED);

        const isRightConnected =
          x + 1 < map[y].length &&
          [Tiles.LEFT_TOP, Tiles.LEFT_RIGHT, Tiles.LEFT_BOTTOM].indexOf(
            map[y][x + 1]
          ) >= 0;
        const isRightBlocked =
          !isRightConnected &&
          (x + 1 === map[y].length || map[y][x + 1] !== Tiles.DAMAGED);

        const isBottomConnected =
          y + 1 < map.length &&
          [Tiles.TOP_BOTTOM, Tiles.LEFT_TOP, Tiles.RIGHT_TOP].indexOf(
            map[y + 1][x]
          ) >= 0;
        const isBottomBlocked =
          !isBottomConnected &&
          (y + 1 === map.length || map[y + 1][x] !== Tiles.DAMAGED);

        const connectedHash = [
          isTopConnected,
          isLeftConnected,
          isRightConnected,
          isBottomConnected,
        ].reduce((hash, isConnected) => hash + (isConnected ? '1' : '0'), '');

        if (connectionHashMap[connectedHash]) {
          map[y][x] = connectionHashMap[connectedHash];
          deductionsFound = true;
          continue;
        }

        const blockedHash = [
          isTopBlocked,
          isLeftBlocked,
          isRightBlocked,
          isBottomBlocked,
        ].reduce((hash, isBlocked) => hash + (isBlocked ? '1' : '0'), '');

        if (blockedHashMap[blockedHash]) {
          map[y][x] = blockedHashMap[blockedHash];
          deductionsFound = true;
          continue;
        }
      }
    }
  } while (deductionsFound);

  return map;
}

function printMap(map: Tiles[][]): void {
  for (let y = 0; y < map.length; y++) {
    let line = '';
    for (let x = 0; x < map[y].length; x++) {
      line += map[y][x];
    }
    console.log(line);
  }
  console.log('\n');
}

function calculatePrintingTime(map: Tiles[][]): number {
  let printingTime = 0;
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      const tile = map[y][x];
      const factor = 1 + y + 1000 * x;
      printingTime += printingTimeMap[tile] * factor;
    }
  }
  return printingTime;
}

export function solve(input: Input): number {
  const deducedMap = deduceMap(input);
  printMap(deducedMap);
  return calculatePrintingTime(deducedMap);
}
