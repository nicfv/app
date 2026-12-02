import { SMath } from 'smath';

export class Board {
    private readonly data: number[][];
    constructor() {
        this.data = [
            [1, 2, 3, 4, 5, 6, 7, 8, 9],
            [4, 5, 6, 7, 8, 9, 1, 2, 3],
            [7, 8, 9, 1, 2, 3, 4, 5, 6],
            [2, 3, 4, 5, 6, 7, 8, 9, 1],
            [5, 6, 7, 8, 9, 1, 2, 3, 4],
            [8, 9, 1, 2, 3, 4, 5, 6, 7],
            [3, 4, 5, 6, 7, 8, 9, 1, 2],
            [6, 7, 8, 9, 1, 2, 3, 4, 5],
            [9, 1, 2, 3, 4, 5, 6, 7, 8],
        ];
    }

    public getBox(row: number, col: number): [number, number, number][] {
        const box: [number, number, number][] = [];
        const boxRow: number = (SMath.clamp(row, 1, 3) - 1) * 3;
        const boxCol: number = (SMath.clamp(col, 1, 3) - 1) * 3;
        for (let r = boxRow; r < boxRow + 3; r++) {
            box.push([this.data[r][boxCol], this.data[r][boxCol + 1], this.data[r][boxCol + 2]]);
        }
        return box;
    }

    public getRow(row: number): number[] {
        row = SMath.clamp(row, 1, 9) - 1;
        return this.data[row];
    }

    public getCol(col: number): number[] {
        col = SMath.clamp(col, 1, 9) - 1;
        return this.data.map(row => row[col]);
    }

    public validatePart(part: number[]): boolean {
        if (part.length !== 9) {
            return false;
        }
        for (let required = 1; required <= 9; required++) {
            if (!part.includes(required)) {
                return false;
            }
        }
        return true;
    }
}