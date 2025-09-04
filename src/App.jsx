
import React, { useState } from "react";
import "./App.css";

function App() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState({ destination: "", days: "", notes: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTrip = () => {
    if (!form.destination || !form.days) return;
    const newTrip = {
      id: trips.length + 1,
      destination: form.destination,
      days: form.days,
      notes: form.notes,
    };
    setTrips([...trips, newTrip]);
    setForm({ destination: "", days: "", notes: "" });
  };

  const deleteTrip = (id) => {
    setTrips(trips.filter((trip) => trip.id !== id));
  };

  return (
    <div className="page">
      <div className="app-container">
        <h1 className="title">Travel Planner</h1>

        <div className="form-container">
          <input
            type="text"
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={handleChange}
          />
          <input
            type="number"
            name="days"
            placeholder="No. of Days"
            value={form.days}
            onChange={handleChange}
          />
          <input
            type="text"
            name="notes"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
          />
          <button onClick={addTrip}>Add Trip</button>
        </div>

        <h2 className="sub-title">Planned Trips</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Destination</th>
              <th>Days</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trips.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-msg">
                  No trips planned yet.
                </td>
              </tr>
            ) : (
              trips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.id}</td>
                  <td>{trip.destination}</td>
                  <td>{trip.days}</td>
                  <td>{trip.notes}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTrip(trip.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;