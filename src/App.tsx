import { useState } from "react";
import Chunk from "./components/chunk";
function App() {
  const [team, setTeam] = useState<1 | 2>(1);
  const list = ["", "", "", "", "", "", "", "", ""];
  return (
    <div className="container">
      {list.map((_, i) => (
        <Chunk team={team} setTeam={setTeam} key={i} />
      ))}
    </div>
  );
}

export default App;
