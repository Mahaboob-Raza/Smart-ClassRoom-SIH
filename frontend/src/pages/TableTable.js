import "../App.css";

function ViewTables() {
  // ✅ Load timetable from localStorage
  const timetable = localStorage.getItem("timetable") || "<p>⚠️ No timetable found. Please generate first.</p>";

  return (
    <div className="container">
      <h2 className="page-title">📊 View Generated Timetable</h2>
      <div className="mt-20" dangerouslySetInnerHTML={{ __html: timetable }} />
    </div>
  );
}

export default ViewTables;
