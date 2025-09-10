import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Parameters from "./pages/Parameters";
import Generate from "./pages/Generate";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/parameters"
          element={
            <Layout>
              <Parameters />
            </Layout>
          }
        />
        <Route
          path="/generate"
          element={
            <Layout>
              <Generate />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
