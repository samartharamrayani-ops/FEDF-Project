import { Link } from "react-router-dom";

export default function UserHome() {

  const user =
    JSON.parse(
      localStorage.getItem(
        "loggedInUser"
      )
    );

  return (
    <div className="content">

      <h1>
        Welcome {user?.name}
      </h1>

      <div className="card-grid">

        <Link
          className="card"
          to="/dashboard"
        >
          Dashboard
        </Link>

        <Link
          className="card"
          to="/tasks"
        >
          Tasks
        </Link>

        <Link
          className="card"
          to="/calendar"
        >
          Calendar
        </Link>

        <Link
          className="card"
          to="/inventory"
        >
          Inventory
        </Link>

      </div>

    </div>
  );
}