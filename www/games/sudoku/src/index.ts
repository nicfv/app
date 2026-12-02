import { Board } from './board';

const board: Board = new Board();
console.log(board.getBox(1, 1), board.getCol(2), board.getRow(4));