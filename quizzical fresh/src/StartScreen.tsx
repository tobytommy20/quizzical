type StartScreenProps = {
  startQuiz: () => void;
};

function StartScreen({ startQuiz }: StartScreenProps) {
  return (
    <div className="start-wrapper">
      <div className="blob yellow"></div>
      <div className="blob blue"></div>

      <div className="start-screen">
        <h1 className="title">Quizzical</h1>
        <p className="description">TEST YOUR KNOWLEDGE</p>
        <button className="start-btn" onClick={startQuiz}>
          Start quiz
        </button>
      </div>
    </div>
  );
}

export default StartScreen;
