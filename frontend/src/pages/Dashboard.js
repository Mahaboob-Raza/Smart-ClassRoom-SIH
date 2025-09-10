import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css"; // global styles

function Dashboard() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    if (!token) {
      navigate("/"); // if not logged in, redirect
    } else {
      setRole(savedRole || "Administrator");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* Page Title */}
      <h1 className="page-title">📊 Dashboard</h1>
      <p className="welcome-text">
        Welcome, <strong>{role}</strong> 🎉
      </p>

      {/* Quick Links */}
      <div className="card-grid">
        <Link to="/parameters" className="card-link">
          <div className="card">
            <h2>⚙️ Define Parameters</h2>
            <p>Set subjects, faculty, classrooms, labs, and constraints.</p>
          </div>
        </Link>

        <Link to="/generate" className="card-link">
          <div className="card">
            <h2>🎯 Generate Timetable</h2>
            <p>Run AI to create an optimized academic timetable.</p>
          </div>
        </Link>

        <div className="card">
          <h2>📅 View Timetables</h2>
          <p>Check and export previously generated timetables.</p>
        </div>

        <div className="card">
          <h2>📈 Analytics</h2>
          <p>Visualize scheduling efficiency and utilization.</p>
        </div>
      </div>

      {/* Logout Button */}
      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <button onClick={logout} className="btn-logout">
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
