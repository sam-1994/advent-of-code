import { Input } from './get-input';

type Coordinate = {
  x: number;
  y: number;
}

type Node = {
  number: number;
  neighbors: Set<Node>;
};

type Graph = Map<number, Node>;

function newNode(number: number): Node {
  return {
    number,
    neighbors: new Set(),
  };
}

function buildGraph(connections: string[]): Graph {
  const graphNodes = new Map<number, Node>();

  connections.forEach((connection) => {
    const [source, targets] = connection.split('-');
    const sourceNode =
      graphNodes.get(Number(source)) ?? newNode(Number(source));
    const targetNodes = targets.split(',').map((target) => {
      const targetNode =
        graphNodes.get(Number(target)) ?? newNode(Number(target));
      graphNodes.set(targetNode.number, targetNode);
      return targetNode;
    });
    targetNodes.forEach((targetNode) => {
      sourceNode.neighbors.add(targetNode);
      targetNode.neighbors.add(sourceNode);
    });
    graphNodes.set(sourceNode.number, sourceNode);
  });

  return graphNodes;
}

export function getShortestPath(
  graph: Graph,
  startNode: Node,
  targetNodeId: number
): Node[] {
  const reachedNodes = new Set<number>([startNode.number]);
  const currentPaths = [[startNode]];

  while (true) {
    const path = currentPaths.shift() as Node[];
    const lastNodeInPath = path[path.length - 1];
    const neighbors =
      Array.from((graph.get(lastNodeInPath.number) as Node).neighbors) ?? [];
    const foundTarget = neighbors
      .filter((neighbor) => !reachedNodes.has(neighbor.number))
      .some((neighbor) => {
        reachedNodes.add(neighbor.number);
        currentPaths.push([...path, neighbor]);

        return neighbor.number === targetNodeId;
      });
    if (foundTarget) {
      return currentPaths[currentPaths.length - 1];
    }
  }
}

function buildCoordinateSystem(graph: Graph, topLeftEdge: Node, topRightEdge: Node): undefined | number[][] {
  const squareLength = Math.sqrt(graph.size);
  const coordinateSystem: number[][] = Array.from({ length: squareLength }, () =>
    Array.from({ length: squareLength },
      () => -1
    )
  );
  const enteredNodes = new Set<number>();

  let topBorder = getShortestPath(graph, topLeftEdge, topRightEdge.number);

  if(topBorder.length !== squareLength) {
    return undefined;
  }

  for(let y = 0; topBorder.length > 0; y++) {
    for (let x = 0; x < topBorder.length; x++) {
      coordinateSystem[y][x] = topBorder[x].number;
      enteredNodes.add(topBorder[x].number);
    }
    topBorder = topBorder.map(
      (node) => Array.from(node.neighbors).find(
        (neighbor) => !enteredNodes.has(neighbor.number)
      )
    ).filter(
      (node) => !!node
    );
  }

  return coordinateSystem;
}

function findPointInCoordinateSystem(coordinateSystem: number[][], point: number): {x: number, y: number} {
  for (let y = 0; y < coordinateSystem.length; y++) {
    for (let x = 0; x < coordinateSystem[y].length; x++) {
      if (coordinateSystem[y][x] === point) {
        return { x, y };
      }
    }
  }
  throw new Error(`Point ${point} not found in coordinate system`);
}

function printCoordinateSystem(
  coordinateSystem: number[][]
): void {
  let printedCoordinateSystem = '';
  for (let y = 0; y < coordinateSystem.length; y++) {
    for (let x = 0; x < coordinateSystem[y].length; x++) {
      if (x > 0) {
        printedCoordinateSystem += ' ';
      }
      printedCoordinateSystem += coordinateSystem[y][x];
    }
    printedCoordinateSystem += '\n\n';
  }

  console.log(printedCoordinateSystem);
}

export function solve(
  input: Input,
  targetId: number,
  knownNodeCoordinates: Map<number, Coordinate>
): string {
  const graph = buildGraph(input);

  const edges = Array.from(graph.values()).filter(
    (node) => node.neighbors.size === 2
  );

  const coordinateSytems: number[][][] = [];

  for(let i=0; i<edges.length; i++) {
    for(let j=0; j<edges.length; j++) {
      if(i === j) {
        continue;
      }
      const coordinateSystem = buildCoordinateSystem(graph, edges[i], edges[j]);
      if(coordinateSystem) {
        coordinateSytems.push(coordinateSystem);
      }
    }
  }

  console.log(`Found ${coordinateSytems.length} coordinate systems`);

  const knownCoordinates = Array.from(knownNodeCoordinates.entries());

  const coordinateSystemWithCorrectOrientation = coordinateSytems.find(
    (coordinateSystem) => {
      const translations = knownCoordinates.map(
        ([nodeId, coordinate]) => {
          const foundCoordinate = findPointInCoordinateSystem(coordinateSystem, nodeId);
          return {
            x: coordinate.x - foundCoordinate.x,
            y: coordinate.y - foundCoordinate.y,
          };
        }
      );
      const firstTranslation = translations[0];
      return translations.every(
        (translation) => translation.x === firstTranslation.x && translation.y === firstTranslation.y
      );
    }
  );

  printCoordinateSystem(coordinateSystemWithCorrectOrientation as number[][]);

  const firstKnownCoordinate = findPointInCoordinateSystem(
    coordinateSystemWithCorrectOrientation as number[][],
    knownCoordinates[0][0]
  );
  const translation = {
    x: knownCoordinates[0][1].x - firstKnownCoordinate.x,
    y: knownCoordinates[0][1].y - firstKnownCoordinate.y,
  };

  const targetCoordinate = findPointInCoordinateSystem(
    coordinateSystemWithCorrectOrientation as number[][],
    targetId
  );

  const translatedTargetCoordinate = {
    x: targetCoordinate.x + translation.x,
    y: targetCoordinate.y + translation.y,
  };

  return `${translatedTargetCoordinate.x},${translatedTargetCoordinate.y}`;
}
