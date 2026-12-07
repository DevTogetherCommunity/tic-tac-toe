import { useState } from "react";
import Chunk from "./components/chunk";
function App() {
  const [team, setTeam] = useState<1 | 2>(1);

  return (
    <div className="container">
      <Chunk team={team} setTeam={setTeam} />
      <Chunk team={team} setTeam={setTeam} />
      <Chunk team={team} setTeam={setTeam} />
    </div>
  );
}

export default App;
