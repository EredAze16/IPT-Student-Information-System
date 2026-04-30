import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import Students from "./pages/Students";
import Users from "./pages/Users"; // import Users page
import "./App.css";
 
function App() {
  return (
    <Router>
      <div className="app-shell">
        <div className="sidebar">
          <h2 className="sidebar-title">Menu</h2>
          <nav className="sidebar-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/students" className="nav-link">Students</Link>
            <Link to="/users" className="nav-link">Users</Link> {/* Added link */}
          </nav>
        </div>
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<Students />} />
            <Route path="/users" element={<Users />} /> {/* Added route */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}
 
export default App;