const End = ({ turn = null, reset }: any) => {
  if (!turn) {
    return (
      <div className="blure">
        <div className="winer-alert">
          <p>
            game is{" "}
            <span style={{ fontWeight: "bold", color: "gray" }}>draw</span>{" "}
          </p>
          <button onClick={reset}>try again</button>
        </div>
      </div>
    );
  }
  return (
    <div className="blure">
      <div className="winer-alert">
        <p>
          player{" "}
          <span
            style={{ fontWeight: "bold", color: turn === 2 ? "blue" : "red" }}
          >
            {turn === 1 ? 2 : 1}
          </span>{" "}
          is winer
        </p>
        <button onClick={reset}>try again</button>
      </div>
    </div>
  );
};

export default End;
