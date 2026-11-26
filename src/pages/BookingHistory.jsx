import { useState, useEffect } from "react";
import { supabase } from "../supabase";

const VALID_VENUES = [
  "M. Chinnaswamy Stadium, Bengaluru",
  "Wankhede Stadium, Mumbai",
  "Rajiv Gandhi Stadium, Hyderabad",
  "MA Chidambaram Stadium, Chennai",
  "Eden Gardens, Kolkata",
];

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editTickets, setEditTickets] = useState("");
  const [editStand, setEditStand] = useState("");
  const [editVenue, setEditVenue] = useState("");

  async function fetchBookings() {
    try {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw error;

      setBookings(data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("Unable to load booking history: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  function startEditing(booking) {
    setEditingId(booking.id);
    setEditName(booking.name);
    setEditTickets(String(booking.tickets));
    setEditStand(booking.stand);
    setEditVenue(booking.venue);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditName("");
    setEditTickets("");
    setEditStand("");
    setEditVenue("");
  }

  // UPDATED: Save booking and verify the returned database values
  async function updateBooking(id) {
    const ticketCount = Number(editTickets);
    if (
      !editName.trim() ||
      !editTickets ||
      !Number.isInteger(ticketCount) ||
      ticketCount < 1 ||
      ticketCount > 10
    ) {
      alert("Please enter a valid name and ticket quantity (1-10).");
      return;
    }

    if (!VALID_VENUES.includes(editVenue)) {
      alert("Please select a valid venue.");
      return;
    }

    try {
      const { data, error } = await supabase
        .from("bookings")
        .update({
          name: editName.trim(),
          tickets: ticketCount,
          stand: editStand,
          venue: editVenue,
        })
        .eq("id", id)
        .select("id, name, tickets, stand, venue")
        .single();

      if (error) throw error;

      console.log("Updated booking from Supabase:", data);

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking.id === id ? { ...booking, ...data } : booking
        )
      );

      alert("Booking updated successfully!");

      cancelEditing();

      await fetchBookings();
    } catch (error) {
      console.error("Booking update error:", error);
      alert("Update failed: " + error.message);
    }
  }

  async function deleteBooking(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {
      const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("id", id);

      if (error) throw error;

      alert("Booking deleted successfully!");

      await fetchBookings();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Delete failed: " + error.message);
    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadInitialBookings() {
      try {
        const { data, error } = await supabase
          .from("bookings")
          .select("*")
          .order("id", { ascending: false });

        if (error) throw error;

        if (!ignore) {
          setBookings(data || []);
        }
      } catch (error) {
        console.error("Error fetching bookings:", error);
        if (!ignore) {
          alert("Unable to load booking history: " + error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadInitialBookings();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className="history-page">
      <section className="page-banner">
        <h1>Booking History</h1>
        <p>View, edit, or delete your saved IPL ticket bookings</p>
      </section>

      <div className="history-content">
        {loading ? (
          <div className="card-panel empty-state">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="card-panel empty-state">No bookings found.</div>
        ) : (
          <div className="history-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="history-item-card">
                <div className="history-item-header">
                  <h3>Booking #{booking.id}</h3>
                  <span className="match-number-badge">{booking.stand}</span>
                </div>

                {editingId === booking.id ? (
                  <>
                    <div className="form-group">
                      <label>Name:</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>Tickets (Max 10):</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={editTickets}
                        onChange={(e) => setEditTickets(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>Stand:</label>
                      <select
                        value={editStand}
                        onChange={(e) => setEditStand(e.target.value)}
                      >
                        <option value="General Stand">General Stand</option>
                        <option value="Premium Stand">Premium Stand</option>
                        <option value="VIP Stand">VIP Stand</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Venue:</label>
                      <select
                        value={editVenue}
                        onChange={(e) => setEditVenue(e.target.value)}
                      >
                        {VALID_VENUES.map((venueOption) => (
                          <option key={venueOption} value={venueOption}>
                            {venueOption}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="history-actions">
                      <button
                        type="button"
                        onClick={() => updateBooking(booking.id)}
                        className="btn btn-save btn-sm"
                      >
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="btn btn-secondary btn-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="history-details-grid">
                      <p>
                        <strong>Name:</strong> {booking.name}
                      </p>
                      <p>
                        <strong>Tickets:</strong> {booking.tickets}
                      </p>
                      <p>
                        <strong>Stand:</strong> {booking.stand}
                      </p>
                      <p>
                        <strong>Venue:</strong> {booking.venue}
                      </p>
                    </div>

                    <div className="history-actions">
                      <button
                        type="button"
                        onClick={() => startEditing(booking)}
                        className="btn btn-edit btn-sm"
                      >
                        Edit Booking
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteBooking(booking.id)}
                        className="btn btn-delete btn-sm"
                      >
                        Delete Booking
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default BookingHistory;
