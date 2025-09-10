import { useState } from "react";
import "../App.css";

function Parameters() {
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [subjects, setSubjects] = useState([{ name: "", type: "theory" }]);
  const [faculty, setFaculty] = useState([{ name: "", subjects: "" }]);

  const addSubject = () => {
    setSubjects([...subjects, { name: "", type: "theory" }]);
  };

  const addFaculty = () => {
    setFaculty([...faculty, { name: "", subjects: "" }]);
  };

  const saveParameters = () => {
    const params = {
      department,
      year,
      subjects: subjects.map((s) => ({
        name: s.name,
        type: s.type,
      })),
      faculty: faculty.map((f) => ({
        name: f.name,
        subjects: f.subjects
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s),
      })),
    };

    localStorage.setItem("parameters", JSON.stringify(params));
    alert("✅ Parameters saved!");
  };

  return (
    <div className="container">
      <h2 className="page-title">⚙️ Define Scheduling Parameters</h2>

      {/* Department */}
      <div className="form-group">
        <label>Department / Branch</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="e.g. CSE"
        />
      </div>

      {/* Year */}
      <div className="form-group">
        <label>Year</label>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">Select Year</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>

      {/* Subjects */}
      <h3>📘 Subjects</h3>
      {subjects.map((subj, idx) => (
        <div key={idx} className="card">
          <div className="form-group">
            <label>Subject Name</label>
            <input
              type="text"
              value={subj.name}
              onChange={(e) => {
                const updated = [...subjects];
                updated[idx].name = e.target.value;
                setSubjects(updated);
              }}
              placeholder="Data Structures"
            />
          </div>
          <div className="form-group">
            <label>Type</label>
            <select
              value={subj.type}
              onChange={(e) => {
                const updated = [...subjects];
                updated[idx].type = e.target.value;
                setSubjects(updated);
              }}
            >
              <option value="theory">Theory</option>
              <option value="lab">Lab</option>
            </select>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary" onClick={addSubject}>
        ➕ Add Subject
      </button>

      {/* Faculty */}
      <h3>👨‍🏫 Faculty</h3>
      {faculty.map((fac, idx) => (
        <div key={idx} className="card">
          <div className="form-group">
            <label>Faculty Name</label>
            <input
              type="text"
              value={fac.name}
              onChange={(e) => {
                const updated = [...faculty];
                updated[idx].name = e.target.value;
                setFaculty(updated);
              }}
              placeholder="Dr. Sharma"
            />
          </div>
          <div className="form-group">
            <label>Subjects (comma separated)</label>
            <input
              type="text"
              value={fac.subjects}
              onChange={(e) => {
                const updated = [...faculty];
                updated[idx].subjects = e.target.value;
                setFaculty(updated);
              }}
              placeholder="DS, OS"
            />
          </div>
        </div>
      ))}
      <button className="btn btn-secondary" onClick={addFaculty}>
        ➕ Add Faculty
      </button>

      {/* Save Button */}
      <div style={{ marginTop: "20px" }}>
        <button className="btn btn-primary" onClick={saveParameters}>
          Save Parameters
        </button>
      </div>
    </div>
  );
}

export default Parameters;
