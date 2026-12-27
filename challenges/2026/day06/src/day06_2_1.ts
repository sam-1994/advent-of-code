import { Input } from './get-input';

type Node = {
  number: number;
  neighbors: Set<Node>;
};

function newNode(number: number): Node {
  return {
    number,
    neighbors: new Set(),
  };
}

function buildGraph(connections: string[]): Map<number, Node> {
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
  graph: Map<number, Node>,
  startNode: Node,
  targetNodeId: number,
): number {
  const reachedNodes = new Set<number>([startNode.number]);
  let currentNodes = new Set<number>([startNode.number]);
  let steps = 0;

  while(!currentNodes.has(targetNodeId)) {
    steps++;
    const neighborsOfCurrentNodes = new Set<number>();
    currentNodes.forEach((nodeNumber) => {
      const neighbors =
        Array.from((graph.get(nodeNumber) as Node).neighbors) ?? [];
      neighbors
        .filter((neighbor) => !reachedNodes.has(neighbor.number))
        .forEach((neighbor) => {
          neighborsOfCurrentNodes.add(neighbor.number);
          reachedNodes.add(neighbor.number);
        });
    });
    currentNodes = neighborsOfCurrentNodes;
  }

  return steps;
}

export function solve(input: Input, targetId: number, knownNodeCoordinates: Map<number, {x: number, y: number}>): string {
  const graph = buildGraph(input);

  const knownNodes = Array.from(knownNodeCoordinates.keys()).map(
    (nodeId) => graph.get(nodeId) as Node
  );

  const shortestPathFromKnownNodes = knownNodes.map((edge) =>
    getShortestPath(graph, edge, targetId)
  );

  for (let i = 0; i < knownNodes.length; i++) {
    const knownNode = knownNodes[i];
    const knownNodeCoordinate = knownNodeCoordinates.get(knownNode.number) as {x: number, y: number};
    console.log(`Shortest path from known node ${knownNode.number} (${knownNodeCoordinate.x},${knownNodeCoordinate.y}) to target node ${targetId}: ${shortestPathFromKnownNodes[i]}`);
  }
  return '';
}
