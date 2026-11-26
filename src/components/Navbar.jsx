import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-brand-badge">IPL</span>
        <h2>IPL Portal</h2>
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/matches">Matches</NavLink>
        <NavLink to="/booking">Book Ticket</NavLink>
        <NavLink to="/history">Booking History</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
