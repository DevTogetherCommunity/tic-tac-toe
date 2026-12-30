import { useRef, useState } from "react";
import Chunk from "./components/chunk";
import type { cell, player } from "./types";
import getWiner from "./utils/get-win";
import End from "./components/end";

function App() {
  const [turn, setTurn] = useState<player>(1);
  const [board, setBoard] = useState<cell[]>(Array(9).fill(null));
  const draw = board.every((item) => item !== null);
  const curr1 = useRef(0);
  const curr2 = useRef(0);

  const reset = () => {
    setTurn(1);
    setBoard(Array(9).fill(null));
  };

  const click = (id: number) => {
    if (board[id] || getWiner(board) || draw) return;

    if (turn === 1) {
      if (curr1.current < 3) curr1.current = curr1.current + 1;
      else return;
    }
    if (turn === 2) {
      if (curr2.current < 3) curr2.current = curr2.current + 1;
      else return;
    }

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
