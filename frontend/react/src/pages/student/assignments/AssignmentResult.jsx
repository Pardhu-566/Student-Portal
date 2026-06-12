import { Link } from "react-router-dom";

function AssignmentResult() {

  const score =
    localStorage.getItem(
      "assignmentScore"
    );

  return (
    <div className="result-container">

      <div className="glass-card">

        <h1>
          Assignment Result
        </h1>

        <h2>
          Your Score:
          {score}%
        </h2>

        <p>
          Test Submitted
          Successfully
        </p>

        <Link
          to="/assignment-history"
        >
          <button>
            View History
          </button>
        </Link>

      </div>

    </div>
  );
}

export default AssignmentResult;