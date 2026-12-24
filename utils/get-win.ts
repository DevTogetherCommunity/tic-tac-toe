import LINES from "../lines";
import type { cell } from "../src/types";
import type { player } from "../src/types";

const getWiner = (board: cell[]): player | null => {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

export default getWiner;
