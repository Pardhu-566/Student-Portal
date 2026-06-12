import Navbar from "../../../components/Navbar";
import Sidebar from "../../../components/Sidebar";

function Jobs() {
  const jobs = [
    {
      id: 1,
      title: "TCS Internship",
      location: "Hyderabad",
      status: "Open",
      action: "Apply Now"
    },
    {
      id: 2,
      title: "Frontend Developer",
      location: "Bangalore",
      status: "Open",
      action: "Apply Now"
    },
    {
      id: 3,
      title: "Wipro Graduate Trainee",
      location: "Chennai",
      status: "Closing Soon",
      action: "Apply Now"
    },
    {
      id: 4,
      title: "Full Stack Developer",
      location: "Remote",
      status: "Applied",
      action: "View Status"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <div className="dashboard-content">
          <h1>Available Jobs</h1>

          <div className="jobs-grid">
            {jobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-icon">💼</div>
                <h3>{job.title}</h3>
                <p>Location: {job.location}</p>
                <span className={`job-status ${job.status.toLowerCase().replace(/\s+/g, "-")}`}>
                  {job.status}
                </span>
                <button>{job.action}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Jobs;