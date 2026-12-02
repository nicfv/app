import { Board } from './board';

const code: HTMLTextAreaElement = document.getElementById('code') as HTMLTextAreaElement;
const out: HTMLPreElement = document.getElementById('output') as HTMLPreElement;
const board: Board = new Board();

function refresh(): void {
    Function('board', code.value)(board);
    out.textContent = board.toString();
}

code.addEventListener('blur', refresh);
refresh();
