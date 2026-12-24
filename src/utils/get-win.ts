import LINES from "../lines";
import type { cell } from "../types";
import type { player } from "../types";

const getWiner = (board: cell[]): player | null => {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

export default getWiner;
