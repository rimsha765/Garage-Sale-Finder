import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Garage Sale Finder</strong>
        <p>Find good things. Meet your neighborhood.</p>
      </div>
      <div className="footer-links">
        <Link to="/explore">Explore sales</Link>
        <Link to="/create-sale">Post a sale</Link>
        <Link to="/login">Sign in</Link>
      </div>
      <small>© 2026 Garage Sale Finder</small>
    </footer>
  );
}
