import { SMath } from 'smath';

/**
 * A sudoku board
 */
export class Board {
    /**
     * The data contained in the 9x9 board
     */
    private readonly data: number[][];

    /**
     * Create a new sudoku board, optionally passing in initialization data.
     */
    constructor(init?: number[][]) {
        if (init && (init.length !== 9 || init[0].length !== 9)) {
            throw new Error('Incorrect size for input. Must be a 9x9 grid.');
        }
        this.data = init ?? [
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

    /**
     * Get a single 3x3 box on this board.
     */
    private getBox(row: number, col: number): [number, number, number][] {
        const box: [number, number, number][] = [];
        const boxRow: number = (SMath.clamp(row, 1, 3) - 1) * 3;
        const boxCol: number = (SMath.clamp(col, 1, 3) - 1) * 3;
        for (let r = boxRow; r < boxRow + 3; r++) {
            box.push([this.data[r][boxCol], this.data[r][boxCol + 1], this.data[r][boxCol + 2]]);
        }
        return box;
    }

    /**
     * Get a single row.
     */
    private getRow(row: number): number[] {
        row = SMath.clamp(row, 1, 9) - 1;
        return [...this.data[row]];
    }

    /**
     * Get a single column.
     */
    private getCol(col: number): number[] {
        col = SMath.clamp(col, 1, 9) - 1;
        return this.data.map(row => row[col]);
    }

    /**
     * Validate a row, column, or box on this board.
     */
    private validatePart(part: number[]): boolean {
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

    /**
     * Swap two values on the board.
     */
    private swap(r1: number, c1: number, r2: number, c2: number): void {
        r1 = SMath.clamp(r1, 1, 9) - 1;
        c1 = SMath.clamp(c1, 1, 9) - 1;
        r2 = SMath.clamp(r2, 1, 9) - 1;
        c2 = SMath.clamp(c2, 1, 9) - 1;
        const temp: number = this.data[r1][c1];
        this.data[r1][c1] = this.data[r2][c2];
        this.data[r2][c2] = temp;
    }

    /**
     * Swap two rows within a box.
     */
    public swapRow(boxRow: number, rowA: number, rowB: number): void {
        boxRow = (SMath.clamp(boxRow, 1, 3) - 1) * 3;
        rowA = SMath.clamp(rowA, 1, 3);
        rowB = SMath.clamp(rowB, 1, 3);
        if (rowA === rowB) { return; }
        const rowA_act: number = boxRow + rowA;
        const rowB_act: number = boxRow + rowB;
        for (let col = 1; col <= 9; col++) {
            this.swap(rowA_act, col, rowB_act, col);
        }
    }

    /**
     * Swap two rows of boxes.
     */
    public swapBoxRow(boxRowA: number, boxRowB: number): void {
        boxRowA = SMath.clamp(boxRowA, 1, 3) * 3;
        boxRowB = SMath.clamp(boxRowB, 1, 3) * 3;
        if (boxRowA === boxRowB) { return; }
        for (let col = 1; col <= 9; col++) {
            this.swap(boxRowA, col, boxRowB, col);
            this.swap(boxRowA - 1, col, boxRowB - 1, col);
            this.swap(boxRowA - 2, col, boxRowB - 2, col);
        }
    }

    /**
     * Swap two columns within a box.
     */
    public swapCol(boxCol: number, colA: number, colB: number): void {
        boxCol = (SMath.clamp(boxCol, 1, 3) - 1) * 3;
        colA = SMath.clamp(colA, 1, 3);
        colB = SMath.clamp(colB, 1, 3);
        if (colA === colB) { return; }
        const colA_act: number = boxCol + colA;
        const colB_act: number = boxCol + colB;
        for (let row = 1; row <= 9; row++) {
            this.swap(row, colA_act, row, colB_act);
        }
    }

    /**
     * Swap two columns of boxes.
     */
    public swapBoxCol(boxColA: number, boxColB: number): void {
        boxColA = SMath.clamp(boxColA, 1, 3) * 3;
        boxColB = SMath.clamp(boxColB, 1, 3) * 3;
        if (boxColA === boxColB) { return; }
        for (let row = 1; row <= 9; row++) {
            this.swap(row, boxColA, row, boxColB);
            this.swap(row, boxColA - 1, row, boxColB - 1);
            this.swap(row, boxColA - 2, row, boxColB - 2);
        }
    }

    /**
     * Swap two digits across the entire board.
     */
    public swapNum(numA: number, numB: number): void {
        numA = SMath.clamp(numA, 1, 9);
        numB = SMath.clamp(numB, 1, 9);
        for (const row in this.data) {
            for (const col in this.data[row]) {
                const num: number = this.data[row][col];
                if (num === numA) {
                    this.data[row][col] = numB;
                } else if (num === numB) {
                    this.data[row][col] = numA;
                }
            }
        }
    }

    /**
     * Convert this board to a string representation.
     */
    public toString(): string {
        return this.data.map(row => row.join(' ')).join('\n');
    }

    /**
     * Convert this board to a HTML table element.
     */
    public toTable(): HTMLTableElement {
        const table: HTMLTableElement = document.createElement('table');
        const tbody: HTMLTableSectionElement = document.createElement('tbody');
        table.append(tbody);
        for (const row of this.data) {
            const tr: HTMLTableRowElement = document.createElement('tr');
            tbody.append(tr);
            tr.append(...row.map(cell => {
                const td: HTMLTableCellElement = document.createElement('td');
                td.textContent = cell.toString();
                return td;
            }));
        }
        return table;
    }
}