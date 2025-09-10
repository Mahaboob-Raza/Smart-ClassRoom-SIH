import { Link } from "react-router-dom";
import "../App.css";

function Header() {
  return (
    <header className="header">
      <h1>📚 Academic Timetable Optimizer</h1>
      <nav className="nav">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/parameters">Parameters</Link>
        <Link to="/generate">Generate</Link>
      </nav>
    </header>
  );
}

export default Header;
