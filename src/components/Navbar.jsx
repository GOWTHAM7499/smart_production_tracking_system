import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";


function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // go back to login page
  };

  return (
    <nav className="navbar">
      {/* LEFT LOGO */}
      <div className="logo">
        Smart Manufacturing Tracking System
      </div>

      {/* HAMBURGER (MOBILE) */}
      <div className="menu-icon" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* RIGHT MENU */}
      <div className={`nav-links ${open ? "show" : ""}`}>
        <Link to="/dashboard" onClick={() => setOpen(false)}>
          Dashboard
        </Link>

        <Link to="/production" onClick={() => setOpen(false)}>
          Production
        </Link>

        <Link to="/reports" onClick={() => setOpen(false)}>
          Reports
        </Link>

        <Link to="/contact" onClick={() => setOpen(false)}>
          Contact
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
