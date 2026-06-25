import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

export default function StatusUpdate() {

  const [status, setStatus] = useState(() => {
    return localStorage.getItem("aircraftStatus")
      || "Operational";
  });

  const [note, setNote] = useState(() => {
    return localStorage.getItem("statusNote")
      || "";
  });

  useEffect(() => {

    localStorage.setItem(
      "aircraftStatus",
      status
    );

    localStorage.setItem(
      "statusNote",
      note
    );

  }, [status, note]);

  const getColor = () => {

    switch(status){

      case "Operational":
        return "#22c55e";

      case "Under Maintenance":
        return "#f59e0b";

      case "Inspection Due":
        return "#ef4444";

      case "Grounded":
        return "#dc2626";

      default:
        return "#3b82f6";
    }
  };

  return (
    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1>Status Update</h1>

        <div className="card">

          <label>
            Aircraft Status
          </label>

          <select
            value={status}
            onChange={(e)=>
              setStatus(
                e.target.value
              )
            }
          >
            <option>
              Operational
            </option>

            <option>
              Under Maintenance
            </option>

            <option>
              Inspection Due
            </option>

            <option>
              Grounded
            </option>

          </select>

          <textarea
            placeholder="Maintenance Notes"
            value={note}
            onChange={(e)=>
              setNote(
                e.target.value
              )
            }
            rows="4"
            style={{
              width:"100%",
              marginTop:"15px",
              padding:"12px",
              borderRadius:"10px"
            }}
          />

        </div>

        <br />

        <div
          className="card"
          style={{
            borderLeft:
            `8px solid ${getColor()}`
          }}
        >

          <h3>
            Aircraft ID
          </h3>

          <h2>
            AC-1024
          </h2>

          <br />

          <h3>
            Current Status
          </h3>

          <h1
            style={{
              color:getColor()
            }}
          >
            {status}
          </h1>

          <br />

          <h3>
            Notes
          </h3>

          <p>
            {note || "No notes"}
          </p>

          <br />

          <small>
            Last Updated:
            {" "}
            {
              new Date()
              .toLocaleString()
            }
          </small>

        </div>

      </div>

    </div>
  );
}