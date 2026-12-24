const End = ({ turn, reset }: any) => {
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
