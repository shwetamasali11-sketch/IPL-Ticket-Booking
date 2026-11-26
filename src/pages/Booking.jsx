import { useState } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "../supabase";

const STAND_OPTIONS = [
  { name: "General Stand", label: "General Stand - ₹1,000", price: 1000 },
  { name: "Premium Stand", label: "Premium Stand - ₹2,500", price: 2500 },
  { name: "VIP Stand", label: "VIP Stand - ₹5,000", price: 5000 },
];

const VENUE_OPTIONS = [
  "M. Chinnaswamy Stadium, Bengaluru",
  "Wankhede Stadium, Mumbai",
  "Rajiv Gandhi Stadium, Hyderabad",
  "MA Chidambaram Stadium, Chennai",
  "Eden Gardens, Kolkata",
];

function Booking() {
  const location = useLocation();
  const selectedMatch = location.state || null;

  const [name, setName] = useState("");
  const [tickets, setTickets] = useState("1");
  const [stand, setStand] = useState("General Stand");
  const [venue, setVenue] = useState(selectedMatch?.venue || "");

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const selectedStandObj = STAND_OPTIONS.find((item) => item.name === stand);
  const pricePerTicket = selectedStandObj ? selectedStandObj.price : 0;
  const parsedTickets = Number(tickets);
  const validTicketCount =
    Number.isInteger(parsedTickets) && parsedTickets >= 1 && parsedTickets <= 10
      ? parsedTickets
      : 0;
  const totalAmount = pricePerTicket * validTicketCount;

  function validateForm() {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (tickets === "" || Number.isNaN(parsedTickets)) {
      nextErrors.tickets = "Please enter the number of tickets.";
    } else if (!Number.isInteger(parsedTickets) || parsedTickets < 1) {
      nextErrors.tickets = "Minimum 1 ticket is required.";
    } else if (parsedTickets > 10) {
      nextErrors.tickets = "Maximum 10 tickets allowed per booking.";
    }

    if (!stand) {
      nextErrors.stand = "Please select a stand.";
    }

    if (!venue) {
      nextErrors.venue = "Please select a venue.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleBooking(e) {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("bookings").insert([
      {
        name: name.trim(),
        tickets: parsedTickets,
        stand,
        venue,
      },
    ]);

    setSubmitting(false);

    if (error) {
      setStatusMessage({
        type: "error",
        text: "Booking failed: " + error.message,
      });
      return;
    }

    setStatusMessage({
      type: "success",
      text: "Ticket booked successfully! View it anytime in Booking History.",
    });

    setName("");
    setTickets("1");
    setStand("General Stand");
    setVenue(selectedMatch?.venue || "");
    setErrors({});
  }

  return (
    <main className="booking-page">
      <section className="page-banner">
        <h1>Book Your Ticket</h1>
        <p>Fill in your details and review your live booking summary</p>
      </section>

      <div className="booking-layout">
        <section className="booking-card">
          <h2>Ticket Booking Form</h2>

          {selectedMatch && (
            <div className="selected-match-pill">
              <strong>Selected Match:</strong> {selectedMatch.teams} (
              {selectedMatch.dateTime})
            </div>
          )}

          <form onSubmit={handleBooking} noValidate>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
                placeholder="Enter your full name"
                className={errors.name ? "input-invalid" : ""}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="tickets">Number of Tickets (Max 10)</label>
              <input
                id="tickets"
                type="number"
                min="1"
                max="10"
                step="1"
                value={tickets}
                onChange={(e) => {
                  setTickets(e.target.value);
                  if (errors.tickets) setErrors({ ...errors, tickets: "" });
                }}
                placeholder="Enter number of tickets (1-10)"
                className={errors.tickets ? "input-invalid" : ""}
              />
              {errors.tickets && (
                <span className="error-text">{errors.tickets}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="stand">Select Stand</label>
              <select
                id="stand"
                value={stand}
                onChange={(e) => {
                  setStand(e.target.value);
                  if (errors.stand) setErrors({ ...errors, stand: "" });
                }}
                className={errors.stand ? "input-invalid" : ""}
              >
                <option value="">-- Select Stand --</option>
                {STAND_OPTIONS.map((option) => (
                  <option key={option.name} value={option.name}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.stand && (
                <span className="error-text">{errors.stand}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="venue">Select Venue</label>
              <select
                id="venue"
                value={venue}
                onChange={(e) => {
                  setVenue(e.target.value);
                  if (errors.venue) setErrors({ ...errors, venue: "" });
                }}
                className={errors.venue ? "input-invalid" : ""}
              >
                <option value="">-- Select Venue --</option>
                {VENUE_OPTIONS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              {errors.venue && (
                <span className="error-text">{errors.venue}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-gold"
              style={{ width: "100%", marginTop: "8px" }}
              disabled={submitting}
            >
              {submitting ? "Confirming Booking..." : "Confirm Booking"}
            </button>

            {statusMessage && (
              <div
                className={
                  statusMessage.type === "success"
                    ? "alert-success"
                    : "alert-error"
                }
              >
                {statusMessage.text}
              </div>
            )}
          </form>
        </section>

        <aside className="summary-card">
          <h2>Booking Summary</h2>

          <div className="summary-row">
            <span>Name</span>
            <strong>{name.trim() || "-"}</strong>
          </div>

          {selectedMatch && (
            <div className="summary-row">
              <span>Match</span>
              <strong>{selectedMatch.teams}</strong>
            </div>
          )}

          <div className="summary-row">
            <span>Venue</span>
            <strong>{venue || "-"}</strong>
          </div>

          <div className="summary-row">
            <span>Stand</span>
            <strong>{stand || "-"}</strong>
          </div>

          <div className="summary-row">
            <span>Price per Ticket</span>
            <strong>
              {pricePerTicket ? `₹${pricePerTicket.toLocaleString("en-IN")}` : "-"}
            </strong>
          </div>

          <div className="summary-row">
            <span>Number of Tickets</span>
            <strong>{tickets || "-"}</strong>
          </div>

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Booking;
