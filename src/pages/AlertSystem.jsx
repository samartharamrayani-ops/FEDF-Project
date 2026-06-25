import { useState, useEffect } from "react";

export default function AlertSystem() {
  const [alerts, setAlerts] = useState(() => {
    return JSON.parse(localStorage.getItem("alerts")) || [];
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("alerts", JSON.stringify(alerts));
  }, [alerts]);

  const addAlert = () => {
    if (!message.trim()) return;

    setAlerts([
      ...alerts,
      {
        id: Date.now(),
        message
      }
    ]);

    setMessage("");
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <div className="content">
      <h1>Alert System</h1>

      <input
        placeholder="Enter Alert"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={addAlert}>
        Add Alert
      </button>

      <br /><br />

      {alerts.map(alert => (
        <div className="card" key={alert.id}>
          <h3>{alert.message}</h3>

          <button
            onClick={() => deleteAlert(alert.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}