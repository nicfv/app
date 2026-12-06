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

code.addEventListener('blur', () => refresh());
refresh();