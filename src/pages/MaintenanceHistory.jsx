import Sidebar from "../components/Sidebar";
import { useState } from "react";

export default function MaintenanceHistory() {

  const [history] = useState(() => {
    return (
      JSON.parse(
        localStorage.getItem("history")
      ) || []
    );
  });

  return (
    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1>Maintenance History</h1>

        <table>

          <thead>

            <tr>
              <th>Aircraft</th>
              <th>Work Done</th>
              <th>Date</th>
            </tr>

          </thead>

          <tbody>

            {
              history.map(record => (

                <tr key={record.id}>

                  <td>
                    {record.aircraft}
                  </td>

                  <td>
                    {record.workDone}
                  </td>

                  <td>
                    {record.date}
                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}