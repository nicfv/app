import { Board } from './board';

const code: HTMLTextAreaElement = document.getElementById('code') as HTMLTextAreaElement;
const out: HTMLPreElement = document.getElementById('output') as HTMLPreElement;
const valid: HTMLParagraphElement = document.getElementById('valid') as HTMLParagraphElement;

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
    if (code.value.length === 0 || code.value.endsWith('\n')) {
        code.value += line;
    } else {
        code.value += `\n${line}`;
    }
    refresh();
}

code.addEventListener('blur', () => refresh());
refresh();

function addButtonClick(id: string, listener: () => void): void {
    (document.getElementById(id) as HTMLButtonElement).addEventListener('click', () => listener());
}

addButtonClick('swapRow', () => addLine('board.swapRow(1, 1, 1);'));
addButtonClick('swapBoxRow', () => addLine('board.swapBoxRow(1, 1);'));
addButtonClick('swapCol', () => addLine('board.swapCol(1, 1, 1);'));
addButtonClick('swapBoxCol', () => addLine('board.swapBoxCol(1, 1);'));
addButtonClick('swapNum', () => addLine('board.swapNum(1, 1);'));
