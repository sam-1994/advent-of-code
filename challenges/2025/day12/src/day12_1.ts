import { Input, Region, Shape } from './get-input';

export function solve(input: Input): number {
  return input.regions.reduce((sum, region) => {
    return sum + (isRegionFitting(input.shapes, region) ? 1 : 0);
  }, 0);
}

export function isRegionFitting(shapes: Shape[], region: Region): boolean {
  const regionArea = region.length * region.width;

  const presentsArea = region.presents.reduce(
    (area, presents, index) => area + presents * shapes[index].size,
    0
  );

  return presentsArea <= regionArea;
}
