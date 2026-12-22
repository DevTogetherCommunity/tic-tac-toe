import { useState } from "react";
import Chunk from "../components/chunk";
import type { cell, player } from "./types";
import getWiner from "../utils/get-win";

function App() {
  const [turn, setTurn] = useState<player>(1);
  const [board, setBoard] = useState<cell[]>(Array(9).fill(null));

  const click = (id: number) => {
    if (board[id] || getWiner(board)) return;

    let newBoard = [...board];
    newBoard[id] = turn;
    setBoard(() => newBoard);

    turn === 1 ? setTurn(2) : setTurn(1);
  };

  return (
    <div className="container">
      {board.map((_, i) => (
        <Chunk id={i} click={click} board={board} key={i} />
      ))}
    </div>
  );
}

export default App;
