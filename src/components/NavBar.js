import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo">Sunlit Shores</div>
      <ul className="nav-links">
        <li>
          <Link to="/home">Home</Link>
        </li>
        <li>
          <Link to="/villas">Villas</Link>
        </li>
        <li>
          <Link to="/admin">Admin</Link>
        </li>
        <li>
          <Link to="/admin">Bookings</Link>
        </li>
        <li>
          <Link to="/welcome">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
