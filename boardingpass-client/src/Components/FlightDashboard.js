import React, { useEffect, useState } from "react";
import axios from "axios";

function FlightDashboard() {
  const baseURL = "https://localhost:7118/api/Flights";

  const [flights, setFlights] = useState([]);
  const [newFlight, setNewFlight] = useState({
    flightNumber: "",
    source: "",
    destination: "",
    departureDate: "",
    departureTime: "",
    gateNo: "",
  });
  const [editFlight, setEditFlight] = useState(null);

  // Fetch all flights
  const fetchFlights = async () => {
    try {
      const response = await axios.get(baseURL);
      setFlights(response.data);
    } catch (err) {
      console.error("Error fetching flights:", err);
      alert("Failed to fetch flights ❌");
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewFlight({ ...newFlight, [name]: value });
  };

  // Add new flight
  const handleAddFlight = async (e) => {
    e.preventDefault();
    try {
      // Combine date + time into one ISO string for backend
      const combinedDateTime = `${newFlight.departureDate}T${newFlight.departureTime}:00`;
      const payload = {
        flightNumber: newFlight.flightNumber,
        source: newFlight.source,
        destination: newFlight.destination,
        departureTime: combinedDateTime,
        gateNo: newFlight.gateNo,
      };

      console.log("Adding flight payload:", payload);

      await axios.post(baseURL, payload);
      alert("Flight added successfully ✅");
      setNewFlight({
        flightNumber: "",
        source: "",
        destination: "",
        departureDate: "",
        departureTime: "",
        gateNo: "",
      });
      fetchFlights();
    } catch (err) {
      console.error("Add failed:", err);
      alert("Failed to add flight ❌");
    }
  };

  // Edit click handler
  const handleEditClick = (flight) => {
    setEditFlight({
      ...flight,
      departureDate: flight.departureTime?.split("T")[0],
      departureTime: flight.departureTime
        ? flight.departureTime.split("T")[1].substring(0, 5)
        : "",
    });
  };

  // Save edited flight
  const handleSaveEdit = async () => {
    try {
      const combinedDateTime = `${editFlight.departureDate}T${editFlight.departureTime}:00`;
      const payload = {
        flightNumber: editFlight.flightNumber,
        source: editFlight.source,
        destination: editFlight.destination,
        departureTime: combinedDateTime,
        gateNo: editFlight.gateNo,
      };

      console.log("Updating flight payload:", payload);

      await axios.put(`${baseURL}/${editFlight.flightID}`, payload);
      alert("Flight updated successfully ✅");
      setEditFlight(null);
      fetchFlights();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update flight ❌");
    }
  };

  // Delete flight
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this flight?")) return;
    try {
      await axios.delete(`${baseURL}/${id}`);
      alert("Flight deleted successfully 🗑️");
      fetchFlights();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete flight ❌");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Flight Dashboard ✈️</h2>

      {/* Add Flight Form */}
      <form onSubmit={handleAddFlight} style={styles.form}>
        <input
          type="text"
          name="flightNumber"
          placeholder="Flight Number"
          value={newFlight.flightNumber}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="source"
          placeholder="Source"
          value={newFlight.source}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={newFlight.destination}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="date"
          name="departureDate"
          value={newFlight.departureDate}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="time"
          name="departureTime"
          value={newFlight.departureTime}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="gateNo"
          placeholder="Gate No"
          value={newFlight.gateNo}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>
          Add Flight
        </button>
      </form>

      {/* Flights Table */}
      <table style={styles.table} cellPadding="10" border="1">
        <thead>
          <tr style={{ backgroundColor: "#e0c2ff" }}>
            <th>ID</th>
            <th>Flight Number</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Departure Date</th>
            <th>Departure Time</th>
            <th>Gate No</th>
            <th>Actions ✏️</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr key={f.flightID}>
              <td>{f.flightID}</td>
              <td>{f.flightNumber}</td>
              <td>{f.source}</td>
              <td>{f.destination}</td>
              <td>{f.departureTime?.split("T")[0]}</td>
              <td>
                {new Date(f.departureTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
              <td>{f.gateNo}</td>
              <td style={{ textAlign: "center" }}>
                <button
                  style={styles.editBtn}
                  onClick={() => handleEditClick(f)}
                >
                  ✏️ Edit
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(f.flightID)}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editFlight && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3>Edit Flight ✈️</h3>
            <input
              type="text"
              name="flightNumber"
              value={editFlight.flightNumber}
              onChange={(e) =>
                setEditFlight({ ...editFlight, flightNumber: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="text"
              name="source"
              value={editFlight.source}
              onChange={(e) =>
                setEditFlight({ ...editFlight, source: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="text"
              name="destination"
              value={editFlight.destination}
              onChange={(e) =>
                setEditFlight({ ...editFlight, destination: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="date"
              name="departureDate"
              value={editFlight.departureDate}
              onChange={(e) =>
                setEditFlight({ ...editFlight, departureDate: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="time"
              name="departureTime"
              value={editFlight.departureTime}
              onChange={(e) =>
                setEditFlight({ ...editFlight, departureTime: e.target.value })
              }
              style={styles.input}
            />
            <input
              type="text"
              name="gateNo"
              value={editFlight.gateNo}
              onChange={(e) =>
                setEditFlight({ ...editFlight, gateNo: e.target.value })
              }
              style={styles.input}
            />
            <div>
              <button onClick={handleSaveEdit} style={styles.saveBtn}>
                Save ✅
              </button>
              <button
                onClick={() => setEditFlight(null)}
                style={styles.cancelBtn}
              >
                Cancel ❌
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    padding: "30px",
    background: "linear-gradient(135deg, #f6e6ff, #d9c2ff)",
    minHeight: "100vh",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#3b0066",
    marginBottom: "10px",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #bbb",
    flex: "1 1 180px",
  },
  addBtn: {
    background: "#7a1fa2",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  editBtn: {
    background: "#ffb300",
    border: "none",
    color: "#fff",
    fontWeight: "600",
    padding: "6px 10px",
    borderRadius: "6px",
    marginRight: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#d32f2f",
    border: "none",
    color: "#fff",
    fontWeight: "600",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "400px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
  saveBtn: {
    background: "#4caf50",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer",
  },
  cancelBtn: {
    background: "#9e9e9e",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default FlightDashboard;
