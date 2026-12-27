import { Input } from './get-input';

// const SEARCHED_FIELD = 'RKBB';

enum InstructionType {
  IS_AT = 'IS_AT',
  IS_BETWEEN = 'IS_BETWEEN',
  IS_FROM = 'IS_FROM',
}

interface Instruction<Type extends InstructionType = InstructionType> {
  type: InstructionType;
  target: string;
}

interface IsAtInstruction extends Instruction<InstructionType.IS_AT> {
  x: number;
  y: number;
}

function isIsAtInstruction(
  instruction: Instruction
): instruction is IsAtInstruction {
  return instruction.type === InstructionType.IS_AT;
}

interface IsBetweenInstruction extends Instruction<InstructionType.IS_BETWEEN> {
  pointA: string;
  pointB: string;
}

function isIsBetweenInstruction(
  instruction: Instruction
): instruction is IsBetweenInstruction {
  return instruction.type === InstructionType.IS_BETWEEN;
}

interface IsFromInstruction extends Instruction<InstructionType.IS_FROM> {
  source: string;
  x: number;
  y: number;
}

function isIsFromInstruction(
  instruction: Instruction
): instruction is IsFromInstruction {
  return instruction.type === InstructionType.IS_FROM;
}

function parseInstructionFromLine(line: string): Instruction {
  const matchesIsAt = line.match(/(\w+) is at (\d+),(\d+)/);
  if (matchesIsAt) {
    const [, target, x, y] = matchesIsAt;
    return {
      type: InstructionType.IS_AT,
      target,
      x: Number(x),
      y: Number(y),
    } as IsAtInstruction;
  }

  const matchesIsBetween = line.match(/(\w+) is between (\w+) and (\w+)/);
  if (matchesIsBetween) {
    const [, target, pointA, pointB] = matchesIsBetween;
    return {
      type: InstructionType.IS_BETWEEN,
      target,
      pointA,
      pointB,
    } as IsBetweenInstruction;
  }

  const matchesIsFrom = line.match(/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/);
  if (matchesIsFrom) {
    const [, target, x, y, source] = matchesIsFrom;
    return {
      type: InstructionType.IS_FROM,
      target,
      source,
      x: Number(x),
      y: Number(y),
    } as IsFromInstruction;
  }

  throw new Error(`Invalid instruction: ${line}`);
}

// function getInstructionForTarget(
//   instructions: Instruction[],
//   target: string
// ): Instruction {
//   const instruction = instructions.find(
//     (instruction) => instruction.target === target
//   );
//
//   if (!instruction) {
//     throw new Error(`No instruction for ${target} found`);
//   }
//
//   return instruction;
// }
//
// function buildInstructionStack(instructions: Instruction[]): Instruction[] {
//   const searchedFieldInstruction = getInstructionForTarget(
//     instructions,
//     SEARCHED_FIELD
//   );
//   const instructionStack: Instruction[] = [searchedFieldInstruction];
//
//   for (let i = 0; i < instructionStack.length; i++) {
//     const instruction = instructionStack[i];
//
//     if (isIsBetweenInstruction(instruction)) {
//       const pointAInstruction = getInstructionForTarget(
//         instructions,
//         instruction.pointA
//       );
//       const pointBInstruction = getInstructionForTarget(
//         instructions,
//         instruction.pointB
//       );
//       instructionStack.push(pointAInstruction, pointBInstruction);
//     } else if (isIsFromInstruction(instruction)) {
//       const sourceInstruction = getInstructionForTarget(
//         instructions,
//         instruction.source
//       );
//       instructionStack.push(sourceInstruction);
//     }
//   }
//
//   return instructionStack;
// }
//
// function getCoordinatesForInstruction(
//   instructionStack: Instruction[]
// ): Map<string, { x: number; y: number }> {
//   const coordinates = new Map<string, { x: number; y: number }>();
//
//   while (instructionStack.length > 0) {
//     const instruction = instructionStack.pop() as Instruction;
//     if (isIsAtInstruction(instruction)) {
//       coordinates.set(instruction.target, {
//         x: instruction.x,
//         y: instruction.y,
//       });
//     } else if (isIsFromInstruction(instruction)) {
//       const sourceCoordinates = coordinates.get(instruction.source);
//       if (!sourceCoordinates) {
//         throw new Error(`No coordinates for ${instruction.source} found`);
//       }
//       coordinates.set(instruction.target, {
//         x: sourceCoordinates.x + instruction.x,
//         y: sourceCoordinates.y + instruction.y,
//       });
//     } else if (isIsBetweenInstruction(instruction)) {
//       const pointACoordinates = coordinates.get(instruction.pointA);
//       const pointBCoordinates = coordinates.get(instruction.pointB);
//       if (!pointACoordinates || !pointBCoordinates) {
//         throw new Error(
//           `No coordinates for ${instruction.pointA} or ${instruction.pointB} found`
//         );
//       }
//       coordinates.set(instruction.target, {
//         x: (pointACoordinates.x + pointBCoordinates.x) / 2,
//         y: (pointACoordinates.y + pointBCoordinates.y) / 2,
//       });
//     }
//   }
//
//   return coordinates;
// }

function doesInstructionContainField(
  instruction: Instruction,
  field: string
): boolean {
  if (isIsAtInstruction(instruction)) {
    return instruction.target === field;
  } else if (isIsBetweenInstruction(instruction)) {
    return (
      instruction.target === field ||
      instruction.pointA === field ||
      instruction.pointB === field
    );
  } else if (isIsFromInstruction(instruction)) {
    return instruction.target === field || instruction.source === field;
  }
  return false;
}

export function solve(input: Input): string {
  const instructions: Instruction[] = input.map((line) =>
    parseInstructionFromLine(line)
  );
  const addedFields = new Set<string>();
  const fieldsToAdd: string[] = ['X'];

  const relevantInstructions = new Set<Instruction>();

  while (fieldsToAdd.length > 0) {
    const field = fieldsToAdd.pop() as string;
    if (addedFields.has(field)) {
      continue;
    }
    addedFields.add(field);
    const instructionsToAdd = instructions.filter((instruction) =>
      doesInstructionContainField(instruction, field)
    );
    instructionsToAdd.forEach((instruction) => {
      relevantInstructions.add(instruction);
      if (isIsBetweenInstruction(instruction)) {
        fieldsToAdd.push(
          instruction.target,
          instruction.pointA,
          instruction.pointB
        );
      } else if (isIsFromInstruction(instruction)) {
        fieldsToAdd.push(instruction.target, instruction.source);
      }
    });
  }

  console.log(`Relevant instructions:`);
  console.log(
    Array.from(relevantInstructions)
      .map((instruction) => JSON.stringify(instruction))
      .join('\n')
  );

  return '' + relevantInstructions.size;
}
