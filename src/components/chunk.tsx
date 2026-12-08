import { useState } from "react";
import type { chunkProps } from "../types";

const Chunk = ({ team, setTeam }: chunkProps) => {
  const [belong, setBelong] = useState<Number | null>(null);
  const click = () => {
    if (belong) {
      return;
    }
    setBelong(team);
    team === 1 ? setTeam(2) : setTeam(1);
  };
  return (
    <div
      className="chunk"
      style={{
        backgroundColor: belong === 1 ? "blue" : belong === 2 ? "red" : "",
      }}
      onClick={click}
    >
      {belong === 1 ? "1" : belong === 2 && "2"}
    </div>
  );
};

export default Chunk;
