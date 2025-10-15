// src/components/Header.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ staff }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>✈️ Airline Staff Panel</div>
      <div style={styles.headerRight}>
        <span style={styles.welcome}>Welcome, <b>{staff?.name}</b> ({staff?.role})</span>
        <button onClick={handleLogout} style={styles.logoutButton}>🚪 Logout</button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "70px",
    background: "linear-gradient(90deg, #7a1fa2, #9b4de2)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    zIndex: 1000,
  },
  logo: { fontSize: "22px", fontWeight: "700" },
  headerRight: { display: "flex", alignItems: "center", gap: 15 },
  welcome: { fontSize: 16 },
  logoutButton: {
    border: "2px solid #fff", background: "transparent", color: "#fff",
    padding: "8px 18px", borderRadius: 30, cursor: "pointer", fontWeight: 600
  }
};
