// src/pages/AdminFlights.js
import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminFlights() {
  const [flights, setFlights] = useState([]);
  const [form, setForm] = useState({ flightNumber: "", airline: "", source: "", destination: "" });

  useEffect(() => { fetchFlights(); }, []);

  const fetchFlights = async () => {
    try { const res = await api.get("/Admin/flights"); setFlights(res.data); } catch (e) { console.error(e); }
  };

  const add = async (e) => {
    e.preventDefault();
    try { await api.post("/Admin/flights", form); setForm({ flightNumber: "", airline: "", source: "", destination: ""}); fetchFlights(); } catch (err) { console.error(err); }
  };

  const del = async (id) => {
    if (!window.confirm("Delete flight?")) return;
    await api.delete(`/Admin/flights/${id}`); fetchFlights();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Manage Flights</h2>
      <form onSubmit={add} style={{ marginBottom: 12 }}>
        <input placeholder="Flight Number" value={form.flightNumber} onChange={e=>setForm({...form, flightNumber:e.target.value})} />
        <input placeholder="Airline" value={form.airline} onChange={e=>setForm({...form, airline:e.target.value})} />
        <input placeholder="Source" value={form.source} onChange={e=>setForm({...form, source:e.target.value})} />
        <input placeholder="Destination" value={form.destination} onChange={e=>setForm({...form, destination:e.target.value})} />
        <button type="submit">Add Flight</button>
      </form>

      <table border="1" cellPadding="8" style={{ width: "100%", background: "#fff" }}>
        <thead><tr><th>ID</th><th>Flight</th><th>Airline</th><th>Route</th><th>Actions</th></tr></thead>
        <tbody>
          {flights.map(f => (
            <tr key={f.flightMasterID}>
              <td>{f.flightMasterID}</td>
              <td>{f.flightNumber}</td>
              <td>{f.airline}</td>
              <td>{f.source} → {f.destination}</td>
              <td><button onClick={()=>del(f.flightMasterID)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
