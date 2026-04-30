import React from "react";
import { NavLink } from "react-router-dom";
// Importing the Icons
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">MENU</h2>
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <HomeIcon className="nav-icon" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/students" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <PeopleIcon className="nav-icon" />
          <span>Students</span>
        </NavLink>

        <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          <PersonIcon className="nav-icon" />
          <span>Users</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;