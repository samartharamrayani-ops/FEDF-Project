import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {

  const tasks =
    JSON.parse(
      localStorage.getItem("tasks")
    ) || [];

  const parts =
    JSON.parse(
      localStorage.getItem("parts")
    ) || [];

  const assignments =
    JSON.parse(
      localStorage.getItem("assignments")
    ) || [];

  const completedTasks =
    tasks.filter(
      task => task.completed
    ).length;

  const pendingTasks =
    tasks.filter(
      task => !task.completed
    ).length;

  return (
    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1>Dashboard</h1>

        <div className="card-grid">

          <div className="card stat-card">
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div
            className="card stat-card"
            style={{
              borderLeft:
              "6px solid orange"
            }}
          >
            <h3>Pending Tasks</h3>
            <h1>{pendingTasks}</h1>
          </div>

          <div
            className="card stat-card"
            style={{
              borderLeft:
              "6px solid green"
            }}
          >
            <h3>Completed Tasks</h3>
            <h1>{completedTasks}</h1>
          </div>

          <div className="card stat-card">
            <h3>Inventory Parts</h3>
            <h1>{parts.length}</h1>
          </div>

          <div className="card stat-card">
            <h3>Assignments</h3>
            <h1>{assignments.length}</h1>
          </div>

        </div>

        <h2 style={{ marginTop: "40px" }}>
          Modules
        </h2>

        <div className="module-grid">

          <Link
            className="module-card"
            to="/tasks"
          >
            <h3>Task Management</h3>
            <p>
              Create and manage tasks
            </p>
          </Link>

          <Link
            className="module-card"
            to="/calendar"
          >
            <h3>Calendar</h3>
            <p>
              Schedule maintenance
            </p>
          </Link>

          <Link
            className="module-card"
            to="/inventory"
          >
            <h3>Inventory</h3>
            <p>
              Manage aircraft parts
            </p>
          </Link>

          <Link
            className="module-card"
            to="/technicians"
          >
            <h3>Technicians</h3>
            <p>
              Assign technicians
            </p>
          </Link>

          <Link
            className="module-card"
            to="/status"
          >
            <h3>Status Updates</h3>
            <p>
              Track aircraft status
            </p>
          </Link>

          <Link
            className="module-card"
            to="/alerts"
          >
            <h3>Alerts</h3>
            <p>
              Maintenance alerts
            </p>
          </Link>

          <Link
            className="module-card"
            to="/history"
          >
            <h3>Maintenance History</h3>
            <p>
              View completed work
            </p>
          </Link>

          <Link
            className="module-card"
            to="/reports"
          >
            <h3>Reports</h3>
            <p>
              Export PDF reports
            </p>
          </Link>

          <Link
            className="module-card"
            to="/photos"
          >
            <h3>Photo Upload</h3>
            <p>
              Store inspection photos
            </p>
          </Link>

          <Link
            className="module-card"
            to="/admin"
          >
            <h3>Admin Panel</h3>
            <p>
              Manage users
            </p>
          </Link>

        </div>

      </div>

    </div>
  );
}