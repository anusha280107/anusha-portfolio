
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <span className="logo-icon">✦</span>
        Anusha<span className="logo-dot">.</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <a href="mailto:hello@example.com" className="nav-button">
        Let's Talk ↗
      </a>
    </nav>
  );
}

export default Navbar;
