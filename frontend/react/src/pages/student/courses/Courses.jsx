import Navbar from "../../../components/Navbar";
import Sidebar from "../../../components/Sidebar";

function Courses() {
  const courses = [
    {
      id: 1,
      title: "MERN Stack Development",
      duration: "3 Months",
      progress: "70%",
      status: "Ongoing",
      action: "Continue Learning"
    },
    {
      id: 2,
      title: "Data Analytics",
      duration: "2 Months",
      progress: "45%",
      status: "Ongoing",
      action: "Continue Learning"
    },
    {
      id: 3,
      title: "Java Full Stack",
      duration: "4 Months",
      progress: "20%",
      status: "Completed",
      action: "View Certificate"
    },
    {
      id: 4,
      title: "AWS Cloud",
      duration: "10 Weeks",
      progress: "0%",
      status: "Upcoming",
      action: "Enroll Now"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <div className="dashboard-content">

          <h1>Available Courses</h1>

          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-icon">📘</div>
                <h3>{course.title}</h3>
                <p>Duration: {course.duration}</p>
                <span className={`course-status ${course.status.toLowerCase()}`}>
                  {course.status}
                </span>
                <button>{course.action}</button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </>
  );
}

export default Courses;