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

export function getReachableNodes(
  graph: Map<number, Node>,
  startNode: Node,
  steps: number
): Set<number> {
  const reachedNodes = new Set<number>([startNode.number]);
  let currentNodes = new Set<number>([startNode.number]);

  for (let remainingSteps = steps; remainingSteps > 0; remainingSteps--) {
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

  return currentNodes;
}

export function solve(input: Input): number {
  const graph = buildGraph(input);

  const squareLength = Math.sqrt(graph.size);
  const edges = Array.from(graph.values()).filter(
    (node) => node.neighbors.size === 2
  );

  console.log('Square length:', squareLength);
  console.log(
    'Edges:',
    edges.map((edge) => edge.number)
  );

  const nodesReachableFromEdges = edges.map((edge) =>
    Array.from(getReachableNodes(graph, edge, squareLength - 1))
  );

  const nodesReachableFromAllEdges = nodesReachableFromEdges[0].filter((node) =>
    nodesReachableFromEdges.every((reachableNodes) =>
      reachableNodes.includes(node)
    )
  );

  console.log('Nodes reachable from all edges:', nodesReachableFromAllEdges);

  return nodesReachableFromAllEdges[0];
}
