import { NavLink, Outlet } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.tsx";
import "./Layout.css";

function Layout() {
  return (
    <>
      <nav className="nav-bar">
        <div className="nav-brand">Student Portal</div>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
          <NavLink to="/home" className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
          <NavLink to="/courses" className={({ isActive }) => (isActive ? "active" : "")}>
            Courses
          </NavLink>
          <NavLink to="/students" className={({ isActive }) => (isActive ? "active" : "")}>
            Students
          </NavLink>
          <NavLink to="/departments" className={({ isActive }) => (isActive ? "active" : "")}>
            Departments
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            About
          </NavLink>
        </div>
        <ThemeToggle />
      </nav>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Student Portal. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
