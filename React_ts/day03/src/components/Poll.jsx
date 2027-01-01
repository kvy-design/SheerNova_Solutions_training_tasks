
import React, { useState } from "react";

export default function Poll() {
  const options = ["React", "Vue", "Angular"];

  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: "Which frontend technology do you prefer?",
      selected: "",
      options: options,
    },
    {
      id: 2,
      question: "Which frontend technology is easiest to learn?",
      selected: "",
      options: options,
    },
    {
      id: 3,
      question: "Which frontend technology is best for jobs?",
      selected: "",
      options: options,
    },
    {
      id: 4,
      question: "Which frontend technology would you use for a new project?",
      selected: "",
      options: options,
    },
  ]);

  const [votes, setVotes] = useState({
    React: 0,
    Vue: 0,
    Angular: 0,
  });

  const [hasVoted, setHasVoted] = useState(false);

  function selectOption(questionId, option) {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? { ...q, selected: option }
          : q
      )
    );
  }

  function votePoll() {
    const newVotes = {
      React: 0,
      Vue: 0,
      Angular: 0,
    };

    questions.forEach((q) => {
      if (q.selected) {
        newVotes[q.selected]++;
      }
    });

    setVotes(newVotes);
    setHasVoted(true);
  }

  const totalVotes = votes.React + votes.Vue + votes.Angular;

  return (
    <div>
      <h1>Frontend Poll</h1>

      {questions.map((q) => (
        <div key={q.id}>
          <h3>{q.question}</h3>

          {q.options.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name={`question-${q.id}`}
                value={option}
                checked={q.selected === option}
                onChange={() =>
                  selectOption(q.id, option)
                }
                disabled={hasVoted}
              />

              {option}
            </label>
          ))}

          <br />
          <br />
        </div>
      ))}

      <button
        onClick={votePoll}
        disabled={hasVoted}
      >
        {hasVoted ? "Voted" : "Vote"}
      </button>

      {hasVoted && (
        <div>
          <h2>Results</h2>

          {options.map((option) => {
            const percentage =
              totalVotes > 0
                ? Math.round(
                    (votes[option] / totalVotes) * 100
                  )
                : 0;

            return (
              <div key={option}>
                <p>
                  {option}: {votes[option]} votes ({percentage}%)
                </p>

                <div
                  style={{
                    width: `${percentage}%`,
                    height: "20px",
                    background: "blue",
                  }}
                ></div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
