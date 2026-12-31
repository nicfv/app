import { Board } from './board';

const code: HTMLTextAreaElement = document.getElementById('code') as HTMLTextAreaElement;
const error: HTMLElement = document.getElementById('error') as HTMLElement;
const out: HTMLPreElement = document.getElementById('board') as HTMLPreElement;
const valid: HTMLParagraphElement = document.getElementById('valid') as HTMLParagraphElement;

code.value = `board.swapRow(1, 1, 2);
board.swapBoxRow(2, 3);
board.swapCol(2, 1, 3);
board.swapBoxCol(1, 2);`;

function refresh(): void {
    const board: Board = new Board();
    try {
        Function('board', code.value)(board);
        error.textContent = null;
    } catch (ex: unknown) {
        error.textContent = ex as string;
    }
    while (out.firstChild) {
        out.removeChild(out.firstChild);
    }
    out.append(board.toTable());
    valid.textContent = `Valid: ${board.validate()}`;
}

code.addEventListener('blur', () => refresh());
refresh();

function addLine(line: string): void {
    if (code.value.length === 0 || code.value.endsWith('\n')) {
        code.value += line;
    } else {
        code.value += `\n${line}`;
    }
    refresh();
}

function addButtonClick(id: string, listener: () => void): void {
    (document.getElementById(id) as HTMLButtonElement).addEventListener('click', () => listener());
}

addButtonClick('swapRow', () => addLine('board.swapRow(1, 1, 1);'));
addButtonClick('swapBoxRow', () => addLine('board.swapBoxRow(1, 1);'));
addButtonClick('swapCol', () => addLine('board.swapCol(1, 1, 1);'));
addButtonClick('swapBoxCol', () => addLine('board.swapBoxCol(1, 1);'));
addButtonClick('swapNum', () => addLine('board.swapNum(1, 1);'));
addButtonClick('clear', () => { code.value = ''; refresh(); });
