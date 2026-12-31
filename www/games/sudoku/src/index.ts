import { Board } from './board';

const code: HTMLTextAreaElement = document.getElementById('code') as HTMLTextAreaElement;
const out: HTMLPreElement = document.getElementById('output') as HTMLPreElement;
const valid: HTMLParagraphElement = document.getElementById('valid') as HTMLParagraphElement;
const swapRow: HTMLButtonElement = document.getElementById('swapRow') as HTMLButtonElement;
const swapBoxRow: HTMLButtonElement = document.getElementById('swapBoxRow') as HTMLButtonElement;
const swapCol: HTMLButtonElement = document.getElementById('swapCol') as HTMLButtonElement;
const swapBoxCol: HTMLButtonElement = document.getElementById('swapBoxCol') as HTMLButtonElement;
const swapNum: HTMLButtonElement = document.getElementById('swapNum') as HTMLButtonElement;

code.value = `board.swapRow(1, 1, 2);
board.swapBoxRow(2, 3);
board.swapCol(2, 1, 3);
board.swapBoxCol(1, 2);`;

function refresh(): void {
    const board: Board = new Board();
    Function('board', code.value)(board);
    out.textContent = board.toString();
    valid.textContent = `Valid: ${board.validate()}`;
}

function addLine(line: string): void {
    if (code.value.endsWith('\n')) {
        code.value += line;
    } else {
        code.value += `\n${line}`;
    }
    refresh();
}

code.addEventListener('blur', () => refresh());
refresh();

swapRow.addEventListener('click', () => addLine('board.swapRow(1, 1, 1);'));
swapBoxRow.addEventListener('click', () => addLine('board.swapBoxRow(1, 1);'));
swapCol.addEventListener('click', () => addLine('board.swapCol(1, 1, 1);'));
swapBoxCol.addEventListener('click', () => addLine('board.swapBoxCol(1, 1);'));
swapNum.addEventListener('click', () => addLine('board.swapNum(1, 1);'));
