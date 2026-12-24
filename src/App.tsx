import { useState } from "react";
import Chunk from "./components/chunk";
import type { cell, player } from "./types";
import getWiner from "./utils/get-win";
import End from "./components/end";

function App() {
  const [turn, setTurn] = useState<player>(1);
  const [board, setBoard] = useState<cell[]>(Array(9).fill(null));
  const draw = board.every((item) => item !== null);
  const reset = () => {
    setTurn(1);
    setBoard(Array(9).fill(null));
  };

  const click = (id: number) => {
    if (board[id] || getWiner(board) || draw) return;

    let newBoard = [...board];
    newBoard[id] = turn;
    setBoard(() => newBoard);

    turn === 1 ? setTurn(2) : setTurn(1);
  };

  return (
    <div className="main">
      {getWiner(board) ? (
        <End turn={turn} reset={reset} />
      ) : (
        draw && <End reset={reset} />
      )}
      <div className="container">
        {board.map((_, i) => (
          <Chunk id={i} click={click} board={board} key={i} />
        ))}
      </div>
    </div>
  );
}

export default App;
