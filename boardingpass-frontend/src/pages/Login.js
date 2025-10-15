// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("staff"); // "staff" or "admin"
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!username || !password) { setMessage("Enter username & password"); return; }

    try {
      // We only implemented StaffController login. For admin, backend may not have /login on Admin controller.
      // To keep it simple: call staff login and check role === 'Admin' if admin button used.
      const res = await api.post("/Staffs/login", { username, password });
      const user = res.data.staff;
      if (role === "admin" && user.role !== "Admin") {
        setMessage("User is not an admin.");
        return;
      }
      // Save user and redirect
      localStorage.setItem("user", JSON.stringify(user));
      if (user.role === "Admin" && role === "admin") navigate("/admin/flights");
      else navigate("/staff/dashboard");
    } catch (err) {
      setMessage("Invalid credentials or server error.");
    }
  };

  const styles = {
    container: {
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", background: "linear-gradient(135deg, #f6e6ff, #e3d0ff)",
      fontFamily: "'Poppins', sans-serif",
    },
    card: {
      background: "#fff", padding: 40, borderRadius: 12, boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
      width: 380, textAlign: "center"
    },
    title: { marginBottom: 20, color: "#3b0066", fontSize: 22, fontWeight: 700 },
    input: { width: "100%", padding: 12, margin: "10px 0", borderRadius: 8, border: "1px solid #ccc" },
    button: { width: "100%", padding: 12, background: "linear-gradient(90deg,#7a1fa2,#9b4de2)", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", marginTop: 10 }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{role === "staff" ? "Staff Login" : "Admin Login"}</h2>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
          <button onClick={() => setRole("staff")} style={{ padding: 8, background: role === "staff" ? "#9b4de2" : "#eee", color: role==="staff" ? "#fff" : "#333", border: "none", borderRadius: 6 }}>Staff</button>
          <button onClick={() => setRole("admin")} style={{ padding: 8, background: role === "admin" ? "#9b4de2" : "#eee", color: role==="admin" ? "#fff" : "#333", border: "none", borderRadius: 6 }}>Admin</button>
        </div>

        <form onSubmit={handleLogin}>
          <input style={styles.input} placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button style={styles.button} type="submit">Login</button>
        </form>

        {message && <p style={{ color: "#d32f2f", fontWeight: 600, marginTop: 12 }}>{message}</p>}
      </div>
    </div>
  );
}
