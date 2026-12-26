import { Input } from './get-input';

type ColorCode = 'r' | 'o' | 'y' | 'g' | 'b' | 'v' | '?';

type Sqeuence = Array<ColorCode>;

function checkSequenceForBarcode(
  barcode: ColorCode[],
  sequence: Sqeuence
): boolean {
  let barcodePosition = 0;
  let sequencePosition = 0;

  while (barcodePosition < barcode.length) {
    const barcodeCharacter = barcode[barcodePosition];
    if (barcodeCharacter !== '?') {
      const sequenceCharacter = sequence[sequencePosition];
      if (sequenceCharacter === '?') {
        sequence[sequencePosition] = barcodeCharacter;
      } else if (sequenceCharacter !== barcodeCharacter) {
        return false;
      }
    }
    barcodePosition++;
    sequencePosition = (sequencePosition + 1) % sequence.length;
  }

  return true;
}

function getShortestSequenceLength(barcode: ColorCode[]): number {
  for (let length = 1; length < barcode.length; length++) {
    if (checkSequenceForBarcode(barcode, Array(length).fill('?'))) {
      return length;
    }
  }

  return barcode.length;
}

export function solve(input: Input): number {
  return input.reduce(
    (acc, barcode) => acc + getShortestSequenceLength(barcode.split('') as ColorCode[]),
    0
  );
}
