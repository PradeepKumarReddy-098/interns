import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">Todo</span>
      <div className="nav-links">
        <Link to="/home" className="nav-links-item">
          <span>Home</span>
        </Link>
        <Link to="/about" className="nav-links-item">
          <span>About</span>
        </Link>
      </div>
      <button className="logout-btn">Logout</button>
    </nav>
  );
}

export default Navbar;
