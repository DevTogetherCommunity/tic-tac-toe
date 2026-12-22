import type { chunkProps } from "../src/types";

const Chunk = ({ id, click, board }: chunkProps) => {
  const belong = board[id];

  return (
    <div
      className="chunk"
      style={{
        backgroundColor: belong === 1 ? "blue" : belong === 2 ? "red" : "",
      }}
      onClick={() => click(id)}
    >
      {belong === 1 ? "1" : belong === 2 && "2"}
    </div>
  );
};

export default Chunk;
