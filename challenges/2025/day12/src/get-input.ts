import * as fs from 'node:fs';

export type Shape = {
  form: string;
  size: number;
}

export type Region = {
  length: number;
  width: number;
  presents: number[];
}

export type Input = {
  shapes: Shape[];
  regions: Region[];
};

export function getInput(file: string): Input {
  const text = fs.readFileSync(file, 'utf-8');
  const shapesRegex = /\d+:\s(?<shape>([#.]+\s)+)/g;
  const shapes: Shape[] = Array.from(
    text.matchAll(shapesRegex)
  ).map((match) => {
    const shapeForm = match.groups?.shape.trim() || '';
    const shapeSize = (shapeForm.match(/#/g)?.length) || 0;
    return {
      form: shapeForm,
      size: shapeSize,
    };
  });

  const regionsRegex = /(?<l>\d+)x(?<w>\d+):(?<present>( \d+)+)/g;
  const regions: Region[] = Array.from(
    text.matchAll(regionsRegex)
  ).map((match) => {
    const length = parseInt(match.groups?.l || '0', 10);
    const width = parseInt(match.groups?.w || '0', 10);
    const presents = (match.groups?.present.trim().split(' ').map(
      (num) => parseInt(num, 10)
    )) || [];
    return {
      length,
      width,
      presents,
    };
  });

  return {
    shapes,
    regions,
  };

}
