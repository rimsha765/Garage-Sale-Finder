import { Link, NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import "../styles/Navbar.css";
export default function Navbar() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark">
          <MapPin size={21} />
        </span>
        Garage Sale Finder
      </Link>
      <nav className="nav-links">
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/map">Map</NavLink>
        <NavLink to="/login">Sign in</NavLink>
      </nav>
      <Link to="/create-sale" className="primary-btn nav-cta">
        Post a sale
      </Link>
    </header>
  );
}
