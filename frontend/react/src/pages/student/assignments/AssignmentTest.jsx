import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AssignmentTest() {

  const navigate = useNavigate();
  const { id } = useParams();

  const tests = {
    1: {
      title: "React Authentication Test",
      duration: 1800,
      questions: [
        {
          question: "What is React?",
          options: [
            "Library",
            "Database",
            "Language",
            "Framework"
          ],
          answer: "Library"
        },
        {
          question: "Who developed React?",
          options: [
            "Google",
            "Microsoft",
            "Meta",
            "Amazon"
          ],
          answer: "Meta"
        }
      ]
    },

    2: {
      title: "Node REST API Test",
      duration: 1800,
      questions: [
        {
          question: "Node.js is?",
          options: [
            "Frontend",
            "Runtime Environment",
            "Database",
            "OS"
          ],
          answer: "Runtime Environment"
        }
      ]
    },

    3: {
      title: "MongoDB CRUD Test",
      duration: 1800,
      questions: [
        {
          question: "MongoDB stores data in?",
          options: [
            "Tables",
            "Rows",
            "Documents",
            "Sheets"
          ],
          answer: "Documents"
        }
      ]
    },

    4: {
      title: "Express Backend Test",
      duration: 1800,
      questions: [
        {
          question: "Express is used for?",
          options: [
            "Backend APIs",
            "Database",
            "CSS",
            "Testing"
          ],
          answer: "Backend APIs"
        }
      ]
    }
  };

  const test = tests[id] || tests[Number(id)];
  const [timeLeft, setTimeLeft] = useState(test?.duration ?? 0);
  const [answers, setAnswers] = useState({});
  const answersRef = useRef({});

  const handleSubmit = useCallback(() => {
    if (!test) return;

    let score = 0;

    test.questions.forEach((q, index) => {
      if (answersRef.current[index] === q.answer) {
        score += 10;
      }
    });

    localStorage.setItem("assignmentScore", score);
    localStorage.setItem("testName", test.title);

    navigate("/assignment-result");
  }, [navigate, test]);

  useEffect(() => {
    if (!test) return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [handleSubmit, test]);

  if (!test) {
    return (
      <div className="test-container">
        <h1>Test not found</h1>
      </div>
    );
  }

  const handleOptionChange = (questionIndex, option) => {
    setAnswers((prev) => {
      const nextAnswers = {
        ...prev,
        [questionIndex]: option
      };
      answersRef.current = nextAnswers;
      return nextAnswers;
    });
  };

  const minutes = Math.floor(timeLeft / 60);

  const seconds =
    timeLeft % 60;

  return (
    <div className="test-container">

      <h1>
        {test.title}
      </h1>

      <div className="timer-box">

        ⏳ Time Left :
        {minutes}:
        {seconds
          .toString()
          .padStart(2, "0")}

      </div>

      {test.questions.map(
        (q, qIndex) => (

          <div
            key={qIndex}
            className="question-box"
          >

            <h3>
              {qIndex + 1}.
              {" "}
              {q.question}
            </h3>

            {q.options.map(
              (
                option,
                optionIndex
              ) => (

                <label
                  key={optionIndex}
                  className="option-label"
                >

                  <input
                    type="radio"
                    name={`question-${qIndex}`}
                    value={option}
                    checked={answers[qIndex] === option}
                    onChange={() => handleOptionChange(qIndex, option)}
                  />

                  {option}

                </label>

              )
            )}

          </div>

        )
      )}

      <button
        className="submit-btn"
        onClick={handleSubmit}
      >
        Submit Test
      </button>

    </div>

  );
}

export default AssignmentTest;