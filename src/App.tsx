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
  const [selectedId, setSelectedId] = useState<null | number>(null);

  const reset = () => {
    setTurn(1);
    setBoard(Array(9).fill(null));
    curr1.current = 0;
    curr2.current = 0;
  };

  const click = (id: number) => {
    if (getWiner(board) || draw) return;

    if (board[id] !== null && board[id] !== turn) return;
    else if (board[id] === turn) {
      if (selectedId === id) setSelectedId(null);
      else setSelectedId(() => id);
      return;
    }

    let newBoard = [...board];
    if (selectedId || selectedId == 0) {
      newBoard[selectedId] = null;
      newBoard[id] = turn;
    } else {
      if (turn === 1) {
        if (curr1.current < 3) curr1.current = curr1.current + 1;
        else return;
      }

      if (turn === 2) {
        if (curr2.current < 3) curr2.current = curr2.current + 1;
        else return;
      }

      newBoard[id] = turn;
    }

    setBoard(() => newBoard);
    setSelectedId(null);
    if (turn === 1) setTurn(2);
    else setTurn(1);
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
          <Chunk
            id={i}
            click={click}
            board={board}
            selected={selectedId === i}
            key={i}
          />
        ))}
      </div>
      <p className={`turn ${turn === 1 ? "player1" : "player2"}`}>
        turn: player {turn === 1 ? "O" : "X"}
      </p>
    </div>
  );
}

export default App;
