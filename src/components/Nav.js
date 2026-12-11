import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav aria-label="Primary Navigation">
      <ul className="nav-list">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/booking">Reserve a Table</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;