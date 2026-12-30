import type { chunkProps } from "../types";

const Chunk = ({ id, click, board, selected }: chunkProps) => {
  const belong = board[id];

  return (
    <div
      className="chunk"
      style={{
        backgroundColor: belong === 1 ? "blue" : belong === 2 ? "red" : "",
        border: selected ? "8px solid purple" : "",
      }}
      onClick={() => click(id)}
    >
      <span className="player-icon">
        {belong === 1 ? "O" : belong === 2 && "X"}
      </span>
    </div>
  );
};

export default Chunk;
