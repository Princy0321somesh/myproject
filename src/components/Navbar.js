import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Videogrid">Video</Link>
        <Link to="/features">Features</Link>
        <Link to="/contact">Contact</Link>
      </nav>

    </header>
  );
}

export default Navbar;
