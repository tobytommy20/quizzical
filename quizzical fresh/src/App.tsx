import { useState } from "react";
import QuizScreen from "./Quizscreen";

function App() {
  const [screen, setScreen] = useState<"start" | "quiz" | "checked">("start");

  return (
    <div>
      {screen === "start" && (
        <div className="start-wrapper">
          <div className="blob yellow"></div>
          <div className="blob blue"></div>

          <div className="start-screen">
            <h1 className="title">Quizzical</h1>
            <p className="description">TEST YOUR KNOWLEDGE</p>

            <button className="start-btn" onClick={() => setScreen("quiz")}>
              Start quiz
            </button>
          </div>
        </div>
      )}

      {screen === "quiz" && (
        <QuizScreen onPlayAgain={() => setScreen("start")} />
      )}
    </div>
  );
}

export default App;
