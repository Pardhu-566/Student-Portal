import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import Sidebar from "../../../components/Sidebar";

function Assignments() {
  const assignments = [
    {
      id: 1,
      title: "React Authentication",
      dueDate: "15 June 2026",
      status: "Pending"
    },
    {
      id: 2,
      title: "Node REST API",
      dueDate: "20 June 2026",
      status: "Pending"
    },
    {
      id: 3,
      title: "MongoDB CRUD",
      dueDate: "25 June 2026",
      status: "Completed"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <div className="dashboard-content">

          <h1>Assignments</h1>

          <div className="assignments-grid">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="assignment-card">
                <div className="assignment-icon">📘</div>
                <h3>{assignment.title}</h3>
                <p>📅 Due Date: {assignment.dueDate}</p>
                <span className={`assignment-status ${assignment.status.toLowerCase()}`}>
                  {assignment.status}
                </span>
                <Link to={`/assignment-test/${assignment.id}`}>
                  <button>Take Test</button>
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}

export default Assignments;