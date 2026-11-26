import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MATCHES_DATA = [
  {
    matchNumber: 1,
    teams: "Royal Challengers Bengaluru vs Chennai Super Kings",
    teamCodes: ["RCB", "CSK"],
    dateTime: "22 Mar 2027, 7:30 PM",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
  },
  {
    matchNumber: 2,
    teams: "Mumbai Indians vs Kolkata Knight Riders",
    teamCodes: ["MI", "KKR"],
    dateTime: "24 Mar 2027, 7:30 PM",
    venue: "Wankhede Stadium, Mumbai",
  },
  {
    matchNumber: 3,
    teams: "Sunrisers Hyderabad vs Rajasthan Royals",
    teamCodes: ["SRH", "RR"],
    dateTime: "26 Mar 2027, 7:30 PM",
    venue: "Rajiv Gandhi Stadium, Hyderabad",
  },
  {
    matchNumber: 4,
    teams: "Chennai Super Kings vs Mumbai Indians",
    teamCodes: ["CSK", "MI"],
    dateTime: "28 Mar 2027, 7:30 PM",
    venue: "MA Chidambaram Stadium, Chennai",
  },
  {
    matchNumber: 5,
    teams: "Kolkata Knight Riders vs Royal Challengers Bengaluru",
    teamCodes: ["KKR", "RCB"],
    dateTime: "30 Mar 2027, 7:30 PM",
    venue: "Eden Gardens, Kolkata",
  },
  {
    matchNumber: 6,
    teams: "Mumbai Indians vs Sunrisers Hyderabad",
    teamCodes: ["MI", "SRH"],
    dateTime: "02 Apr 2027, 7:30 PM",
    venue: "Wankhede Stadium, Mumbai",
  },
];

const TEAM_OPTIONS = [
  { code: "", label: "All Teams" },
  { code: "CSK", label: "Chennai Super Kings (CSK)" },
  { code: "MI", label: "Mumbai Indians (MI)" },
  { code: "RCB", label: "Royal Challengers Bengaluru (RCB)" },
  { code: "KKR", label: "Kolkata Knight Riders (KKR)" },
  { code: "SRH", label: "Sunrisers Hyderabad (SRH)" },
  { code: "RR", label: "Rajasthan Royals (RR)" },
];

function Matches() {
  const [selectedTeam, setSelectedTeam] = useState("");
  const navigate = useNavigate();

  const filteredMatches = selectedTeam
    ? MATCHES_DATA.filter((match) => match.teamCodes.includes(selectedTeam))
    : MATCHES_DATA;

  function handleBookMatch(match) {
    navigate("/booking", {
      state: {
        matchNumber: match.matchNumber,
        teams: match.teams,
        dateTime: match.dateTime,
        venue: match.venue,
      },
    });
  }

  return (
    <main className="matches-page">
      <section className="page-banner">
        <h1>Upcoming IPL Matches</h1>
        <p>Filter by your favourite team and book your stadium seats</p>
      </section>

      <div className="matches-content">
        <section className="card-panel">
          <h2>Match Schedule</h2>

          <div className="filter-bar">
            <label htmlFor="teamFilter">Filter by Team:</label>
            <select
              id="teamFilter"
              className="filter-select"
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
            >
              {TEAM_OPTIONS.map((team) => (
                <option key={team.code || "all"} value={team.code}>
                  {team.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn btn-navy btn-sm"
              onClick={() => setSelectedTeam("")}
            >
              Show All Matches
            </button>
          </div>

          <div className="table-wrapper">
            <table className="matches-table">
              <thead>
                <tr>
                  <th>Match Number</th>
                  <th>Teams</th>
                  <th>Date/Time</th>
                  <th>Venue</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredMatches.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No matches found for the selected team.
                    </td>
                  </tr>
                ) : (
                  filteredMatches.map((match) => (
                    <tr key={match.matchNumber}>
                      <td>
                        <span className="match-number-badge">
                          Match {match.matchNumber}
                        </span>
                      </td>
                      <td className="teams-cell">{match.teams}</td>
                      <td>{match.dateTime}</td>
                      <td>{match.venue}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-gold btn-sm"
                          onClick={() => handleBookMatch(match)}
                        >
                          Book
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Matches;
