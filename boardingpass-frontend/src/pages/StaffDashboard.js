// src/pages/StaffDashboard.js
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import api from "../api/api";
import BoardingPass from "./BoardingPass"; // page component for generate tab

export default function StaffDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [tab, setTab] = useState("current");
  const [current, setCurrent] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    fetchCurrent();
    fetchUpcoming();
    // refresh every 60s
    const iv = setInterval(() => { fetchCurrent(); fetchUpcoming(); }, 60000);
    return () => clearInterval(iv);
  }, []);
const fetchCurrent = async () => {
  try {
    const res = await api.get("DailySchedules"); // ✅ plural name
    const now = new Date();
    const currentWindow = res.data.filter(s => {
      const dep = new Date(s.departureTime);
      return dep - now <= 90 * 60000 && dep - now >= -30 * 60000;
    });
    setCurrent(currentWindow);
  } catch (err) {
    console.error(err);
  }
};

const fetchUpcoming = async () => {
  try {
    const res = await api.get("DailySchedules"); // ✅ plural name
    const now = new Date();
    const ups = res.data.filter(
      s =>
        new Date(s.departureTime) - now > 90 * 60000 &&
        new Date(s.departureTime) - now < 24 * 3600 * 1000
    );
    setUpcoming(ups);
  } catch (err) {
    console.error(err);
  }
};

  

  const styles = {
    container: { paddingTop: 100, minHeight: "100vh", background: "linear-gradient(135deg,#f6e6ff,#e3d0ff)", fontFamily: "'Poppins', sans-serif", paddingLeft: 20, paddingRight: 20 },
    title: { color: "#3b0066", fontSize: 28, fontWeight: 700, textAlign: "center" },
    tabBar: { display: "flex", gap: 8, justifyContent: "center", marginTop: 20 },
    tabBtn: (active) => ({ padding: "10px 16px", borderRadius: 10, border: "none", cursor: "pointer", background: active ? "#7a1fa2" : "#fff", color: active ? "#fff" : "#333" })
  };

  return (
    <>
      <Header staff={user} />
      <div style={styles.container}>
        <h2 style={styles.title}>Staff Dashboard</h2>
        <div style={styles.tabBar}>
          <button style={styles.tabBtn(tab === "current")} onClick={() => setTab("current")}>Current Check-ins</button>
          <button style={styles.tabBtn(tab === "upcoming")} onClick={() => setTab("upcoming")}>Upcoming Flights</button>
          <button style={styles.tabBtn(tab === "generate")} onClick={() => setTab("generate")}>Generate Boarding Pass</button>
        </div>

        {tab === "current" && (
          <div style={{ marginTop: 20 }}>
            <h3>Flights currently in check-in window</h3>
            {current.length === 0 ? <p>No flights right now.</p> : current.map(s => (
              <div key={s.scheduleID} style={{ background: "#fff", padding: 12, borderRadius: 10, marginBottom: 8 }}>
                <b>{s.flightMaster?.flightNumber}</b> — {s.flightMaster?.source} → {s.flightMaster?.destination} <br />
                Departure: {new Date(s.departureTime).toLocaleString()} • Gate: {s.gateNo}
              </div>
            ))}
          </div>
        )}

        {tab === "upcoming" && (
          <div style={{ marginTop: 20 }}>
            <h3>Upcoming flights (next 24 hours)</h3>
            {upcoming.length === 0 ? <p>No upcoming flights found.</p> : upcoming.map(s => (
              <div key={s.scheduleID} style={{ background: "#fff", padding: 12, borderRadius: 10, marginBottom: 8 }}>
                <b>{s.flightMaster?.flightNumber}</b> — {s.flightMaster?.source} → {s.flightMaster?.destination} <br />
                Departure: {new Date(s.departureTime).toLocaleString()} • Gate: {s.gateNo}
              </div>
            ))}
          </div>
        )}

        {tab === "generate" && <div style={{ marginTop: 20 }}><BoardingPass /></div>}
      </div>
    </>
  );
}
