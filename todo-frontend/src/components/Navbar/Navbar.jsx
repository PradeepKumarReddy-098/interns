import { Link, useNavigate } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLougout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <nav className="navbar">
      <span className="logo">Todo</span>
      <div className="nav-links">
        <Link to="/" className="nav-links-item">
          <span>Home</span>
        </Link>
        <Link to="/about" className="nav-links-item">
          <span>About</span>
        </Link>
      </div>
      <button className="logout-btn" onClick={handleLougout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
