import { SMath } from 'smath';

export class Board {
    private static readonly seed: number[][] = [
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

    constructor(private readonly data: number[][] = Board.seed) { }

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

    /**
     * Determine if the current configuration is a valid solution.
     */
    public validate(): boolean {
        // Validate all rows
        for (let row = 1; row <= 9; row++) {
            if (!this.validatePart(this.getRow(row))) {
                return false;
            }
        }
        // Validate all columns
        for (let col = 1; col <= 9; col++) {
            if (!this.validatePart(this.getCol(col))) {
                return false;
            }
        }
        // Validate all boxes
        for (let boxRow = 1; boxRow <= 3; boxRow++) {
            for (let boxCol = 1; boxCol <= 3; boxCol++) {
                if (!this.validatePart(this.getBox(boxRow, boxCol).flat())) {
                    return false;
                }
            }
        }
        return true;
    }
}