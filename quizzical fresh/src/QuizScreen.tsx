import { useState } from "react";
import questions from "./question";

type QuizScreenProps ={
    onPlayAgain: ()=>void;
}
function QuizScreen({onPlayAgain}: QuizScreenProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const [checked, setChecked] = useState(false);

  function handleSelect(questionId: number, answer: string) {
    if (checked) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }

  const score = questions.filter(
    (q) => selectedAnswers[q.id] === q.correctAnswer
  ).length;

  return (
    <div className="quiz-wrapper">
      <div className="blob yellow"></div>
      <div className="blob blue"></div>
      
      <div className="quiz-content">
        {questions.map((item) => (
          <div key={item.id} className="question-block">
            <h2 className="question-text">{item.question}</h2>

            <div className="answers">
              {item.answers.map((answer) => {
                const selectedAnswer = selectedAnswers[item.id];
                let className = "answer-btn";

                if (checked) {
                  if (answer === item.correctAnswer) {
                    className += " correct";
                  } else if (answer === selectedAnswer) {
                    className += " wrong";
                  } else {
                    className += " dimmed";
                  }
                } else {
                  if (answer === selectedAnswer) {
                    className += " selected";
                  }
                }

                return (
                  <button
                    key={answer}
                    onClick={() => handleSelect(item.id, answer)}
                    className={className}
                  >
                    {answer}
                  </button>
                );
              })}
            </div>

            <hr className="divider" />
          </div>
        ))}

        {checked ? (
          <div className="quiz-footer">
            <p className="score-text">
              You scored {score}/{questions.length} correct answers
            </p>

            <button
              className="check-btn"
              onClick={() => {
                setSelectedAnswers({});
                setChecked(false);
                onPlayAgain();
              }}
            >
              Play again
            </button>
          </div>
        ) : (
          <button className="check-btn" onClick={() => setChecked(true)}>
            Check answers
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizScreen;
