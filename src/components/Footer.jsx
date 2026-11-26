import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>IPL Portal</h3>
          <p>Your official destination for IPL match schedules and stadium tickets.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/matches">Matches</Link>
          <Link to="/booking">Book Ticket</Link>
          <Link to="/history">Booking History</Link>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} IPL Portal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
