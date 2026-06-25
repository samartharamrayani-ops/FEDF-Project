import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="hero">

      <div className="hero-card">

        <h1>✈ Aircraft Maintenance Tracker</h1>

        <p>
          Smart maintenance management system
          for tracking tasks, technicians,
          inventory and maintenance history.
        </p>

        <Link to="/login">
          <button>
            Get Started
          </button>
        </Link>

      </div>

    </div>
  );
}