import { Board } from './board';

const board: Board = new Board();
console.log(board.toString(), board.validate());

board.swapRow(1, 1, 2);
console.log(board.toString(), board.validate());

board.swapBoxRow(1, 2);
console.log(board.toString(), board.validate());

board.swapCol(1, 1, 2);
console.log(board.toString(), board.validate());

board.swapBoxCol(1, 2);
console.log(board.toString(), board.validate());