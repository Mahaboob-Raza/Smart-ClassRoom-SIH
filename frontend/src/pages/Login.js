import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", role);
        navigate("/dashboard");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("❌ Login request failed");
    }
  };

  return (
    <div className="login-page">
      <div className="form-container">
        <div className="center" style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "48px" }}>📚</div>
          <h1>Academic Timetable Optimizer</h1>
          <p style={{ color: "#6b7280" }}>NEP 2020 Compliant Scheduling System</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="">Select Role</option>
              <option value="admin">Administrator</option>
              <option value="hod">Head of Department</option>
              <option value="faculty">Faculty Coordinator</option>
            </select>
          </div>

          {error && <p className="center" style={{ color: "red" }}>{error}</p>}

          <button type="submit" className="btn btn-primary">
            🔐 Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
