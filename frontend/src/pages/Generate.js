import { useState } from "react";
import "../App.css";

function Generate() {
  const [timetable, setTimetable] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true);
    setError("");
    const params = JSON.parse(localStorage.getItem("parameters") || "{}");
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token || "",
        },
        body: JSON.stringify(params),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "❌ Unauthorized or server error");
        setTimetable("");
        return;
      }

      const htmlTable = data.timetable || "<p>⚠️ No timetable generated</p>";
      setTimetable(htmlTable);

      // ✅ Save timetable for later viewing
      localStorage.setItem("timetable", htmlTable);

    } catch (err) {
      setError("❌ Failed to connect to backend");
      setTimetable("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">🎯 Generate Timetable</h2>
      <button className="btn btn-primary" onClick={generate}>
        Generate
      </button>

      {loading && <p className="center">⏳ Generating...</p>}
      {error && <p className="center" style={{ color: "red" }}>{error}</p>}

      <div className="mt-20" dangerouslySetInnerHTML={{ __html: timetable }} />
    </div>
  );
}

export default Generate;
