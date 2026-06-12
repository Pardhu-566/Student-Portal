import Navbar from "../../../components/Navbar";
import Sidebar from "../../../components/Sidebar";

function AssignmentHistory() {

  const history = [
    {
      title:
        "React Authentication",
      score: "90%",
      status: "Completed"
    },
    {
      title: "Node API",
      score: "85%",
      status: "Completed"
    },
    {
      title: "MongoDB CRUD",
      score: "95%",
      status: "Completed"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <div className="dashboard-content">

          <h1>
            Assignment History
          </h1>

          <table
            className="history-table"
          >

            <thead>
              <tr>
                <th>
                  Assignment
                </th>
                <th>
                  Score
                </th>
                <th>
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              {history.map(
                (
                  item,
                  index
                ) => (
                  <tr
                    key={index}
                  >
                    <td>
                      {
                        item.title
                      }
                    </td>

                    <td>
                      {
                        item.score
                      }
                    </td>

                    <td>
                      {
                        item.status
                      }
                    </td>
                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default AssignmentHistory;