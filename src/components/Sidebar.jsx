import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem(
      "loggedInUser"
    );

    navigate("/login");
  };

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Tasks", path: "/tasks" },
    { name: "Calendar", path: "/calendar" },
    { name: "Technicians", path: "/technicians" },
    { name: "Inventory", path: "/inventory" },
    { name: "Status", path: "/status" },
    { name: "Alerts", path: "/alerts" },
    { name: "History", path: "/history" },
    { name: "Reports", path: "/reports" },
    { name: "Photos", path: "/photos" },
    { name: "Admin", path: "/admin" }
  ];

  return (
    <div className="sidebar">

      <h2>✈ Aircraft Tracker</h2>

      {
        menu.map(item => (

          <Link
            key={item.path}
            to={item.path}
            className={
              location.pathname === item.path
                ? "active-link"
                : ""
            }
          >
            {item.name}
          </Link>

        ))
      }

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </div>
  );
}