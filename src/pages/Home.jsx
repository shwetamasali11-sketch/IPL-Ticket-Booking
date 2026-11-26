import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">IPL Season Ticket Portal</span>
          <h1>
            Experience Live Cricket at <span>IPL Portal</span>
          </h1>
          <p>
            Reserve your stadium seats for the biggest T20 clashes of the
            season. Browse upcoming fixtures, pick your preferred stand, and
            confirm your tickets in seconds.
          </p>

          <div className="hero-buttons">
            <Link to="/booking" className="btn btn-gold">
              Book Now
            </Link>
            <a href="#how-to-book" className="btn btn-outline-gold">
              Learn More
            </a>
          </div>
        </div>
      </section>

      <section id="how-to-book" className="how-to-book-section">
        <div className="section-header">
          <h2>How to Book</h2>
          <p>
            Follow three simple steps to secure your seats for any upcoming IPL
            match.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Browse Matches</h3>
            <p>
              Visit the Matches page, filter fixtures by your favourite team,
              and check the match date, time, and stadium venue.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Choose Stand &amp; Tickets</h3>
            <p>
              Select General (₹1,000), Premium (₹2,500), or VIP (₹5,000) stands
              and enter up to 10 tickets with live total calculation.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Confirm &amp; Manage</h3>
            <p>
              Submit your booking to save it instantly, then view, edit, or
              cancel your reservations anytime in Booking History.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
