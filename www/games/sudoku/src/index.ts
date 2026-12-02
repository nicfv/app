import { Board } from './board';

const code: HTMLTextAreaElement = document.getElementById('code') as HTMLTextAreaElement;
const out: HTMLPreElement = document.getElementById('output') as HTMLPreElement;

code.value = `board.swapRow(1, 1, 2);
board.swapBoxRow(2, 3);
board.swapCol(2, 1, 3);
board.swapBoxCol(1, 2);`;

function refresh(): void {
    const board: Board = new Board();
    Function('board', code.value)(board);
    out.textContent = board.toString();
}

code.addEventListener('blur', () => refresh());
refresh();
