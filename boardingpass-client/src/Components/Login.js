import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    role: "Staff",
    email: "",
    contactNo: "",
  });
  const [message, setMessage] = useState("");
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      setMessage("❌ Please enter username and password");
      return;
    }
    try {
      const res = await axios.post("https://localhost:7118/api/staffs/login", {
        username: formData.username,
        password: formData.password,
      });
      localStorage.setItem("staff", JSON.stringify(res.data.staff));
      navigate("/dashboard");
    } catch (err) {
      setMessage("❌ Invalid credentials or server error");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password || !formData.email || !formData.contactNo || !formData.name) {
      setMessage("❌ Please fill all required fields");
      return;
    }
    try {
      await axios.post("https://localhost:7118/api/staffs/register", formData);
      setMessage("✅ Registration successful. Please login.");
      setIsRegister(false);
      setFormData({ ...formData, password: "" });
    } catch (err) {
      setMessage("❌ Registration failed. Username may already exist.");
    }
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #8360c3, #9a8bf5)",
      fontFamily: "'Poppins', sans-serif",
      flexDirection: "column",
      padding: "20px",
    },
    logo: {
      fontSize: "36px",
      fontWeight: "800",
      color: "#fff",
      marginBottom: "5px",
      textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
    },
    tagline: {
      fontSize: "16px",
      color: "#f4f4f4",
      marginBottom: "30px",
      fontWeight: "500",
      textShadow: "1px 1px 4px rgba(0,0,0,0.2)",
    },
    card: {
      background: "#fff",
     padding: "45px 40px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
      width: "360px",
      textAlign: "center",
      transition: "all 0.3s ease",
    },
    title: {
      marginBottom: "25px",
      color: "#5f2c82",
      fontSize: "26px",
      fontWeight: "700",
    },
    input: (isFocused) => ({
      width: "100%",
      padding: "14px 16px",
      margin: "12px 0",
      borderRadius: "10px",
      border: isFocused ? "2px solid #8e44ad" : "1px solid #ccc",
      boxShadow: isFocused ? "0 0 8px rgba(142,68,173,0.3)" : "none",
      fontSize: "16px",
      outline: "none",
      transition: "0.3s",
    }),
    button: {
      width: "100%",
      padding: "14px",
      background: hover
        ? "linear-gradient(90deg, #9a8bf5, #8360c3)"
        : "linear-gradient(90deg, #8360c3, #9a8bf5)",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "15px",
      boxShadow: "0 6px 15px rgba(0,0,0,0.25)",
      transition: "0.3s",
    },
    toggle: {
      marginTop: "15px",
      fontSize: "14px",
      color: "#6a1b9a",
      cursor: "pointer",
      textDecoration: "underline",
    },
    message: {
      marginTop: "18px",
      color: message.includes("✅") ? "green" : "#c0392b",
      fontWeight: "600",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.logo}>✈️ SkyJet Airways</div>
      <div style={styles.tagline}>Your Journey, Our Commitment</div>
      <div style={styles.card}>
        <h2 style={styles.title}>{isRegister ? "Staff Registration" : "Staff Login"}</h2>
        <form onSubmit={isRegister ? handleRegister : handleLogin}>
          {isRegister && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                style={styles.input(focused === "name")}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                style={styles.input(focused === "email")}
              />
              <input
                type="text"
                name="contactNo"
                placeholder="Contact No"
                value={formData.contactNo}
                onChange={handleChange}
                onFocus={() => setFocused("contactNo")}
                onBlur={() => setFocused(null)}
                style={styles.input(focused === "contactNo")}
              />
            </>
          )}
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            onFocus={() => setFocused("username")}
            onBlur={() => setFocused(null)}
            style={styles.input(focused === "username")}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)}
            style={styles.input(focused === "password")}
          />
          <button
            type="submit"
            style={styles.button}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
        <div
          style={styles.toggle}
          onClick={() => {
            setIsRegister(!isRegister);
            setMessage("");
          }}
        >
          {isRegister ? "Already have an account? Login" : "New Staff? Register here"}
        </div>
        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

export default Auth;
