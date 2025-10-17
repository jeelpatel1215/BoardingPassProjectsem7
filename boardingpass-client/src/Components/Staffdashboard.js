import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Staffdashboard() {
  const navigate = useNavigate();
  const staff = JSON.parse(localStorage.getItem("staff"));

  const [stats, setStats] = useState({
    totalFlights: 0,
    totalPassengers: 0,
    totalBoardingPasses: 0,
  });

  const handleLogout = () => {
    localStorage.removeItem("staff");
    navigate("/");
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("https://localhost:7118/api/dashboard/stats");
        setStats({
          totalFlights: res.data.totalFlightsToday,
          totalPassengers: res.data.totalPassengers,
          totalBoardingPasses: res.data.boardingPassesGenerated,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>✈️ SkyJet Airways</div>
          <div style={styles.taglineHeader}>Your Journey, Our Commitment</div>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.welcome}>
            Welcome, <b>{staff?.name}</b> ({staff?.role})
          </span>
          <button
            onClick={handleLogout}
            style={styles.logoutButton}
            onMouseOver={(e) => (e.target.style.background = "#4b0082")}
            onMouseOut={(e) => (e.target.style.background = "#6a1b9a")}
          >
            🚪 Logout
          </button>
        </div>
      </header>

      {/* Main Section */}
      <main style={styles.main}>
        <h2 style={styles.title}>👨‍✈️ Staff Dashboard</h2>
        <p style={styles.subtitle}>
          Monitor daily flight operations and passenger activities
        </p>

        {/* Stats Section */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>🛫</div>
            <h3 style={styles.statNumber}>{stats.totalFlights}</h3>
            <p style={styles.statLabel}>Flights Today</p>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>👥</div>
            <h3 style={styles.statNumber}>{stats.totalPassengers}</h3>
            <p style={styles.statLabel}>Passengers Checked-In</p>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>🎟</div>
            <h3 style={styles.statNumber}>{stats.totalBoardingPasses}</h3>
            <p style={styles.statLabel}>Boarding Passes Issued</p>
          </div>
        </div>

        {/* Action Cards */}
        <div style={styles.cardGrid}>
          <div style={styles.card} onClick={() => navigate("/flights")}>
            <div style={styles.icon}>✈️</div>
            <h3 style={styles.cardTitle}>Manage Flights</h3>
            <p style={styles.cardText}>Add, update, or remove flight details.</p>
          </div>

          <div style={styles.card} onClick={() => navigate("/passengers")}>
            <div style={styles.icon}>👥</div>
            <h3 style={styles.cardTitle}>Manage Passengers</h3>
            <p style={styles.cardText}>View or update passenger information.</p>
          </div>

          <div style={styles.card} onClick={() => navigate("/boarding-pass")}>
            <div style={styles.icon}>🎟</div>
            <h3 style={styles.cardTitle}>Generate Boarding Pass</h3>
            <p style={styles.cardText}>Issue and print boarding passes.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
// 💜 Styling for professional look
const styles = {
    // 1. CONTAINER FIX: Use 100% and hide overflow.
    container: {
        minHeight: "100vh",
        width: "100%", // Use 100% width
        backgroundColor: "#f4f5f7",
        fontFamily: "'Poppins', sans-serif",
        overflowX: "hidden", // Crucial to prevent horizontal scroll caused by fixed elements
    },
    // 2. HEADER FIX: Force the header to span the entire screen from edge-to-edge
    header: {
        position: "fixed",
        top: 0,
        left: 0, // Forces the left edge to the viewport edge (Fixes left gap)
        right: 0, // Forces the right edge to the viewport edge (Helps with right cutoff)
        height: "70px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd",
        color: "#333",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        // Padding provides the necessary inner space, matching the dashboard's max content width
        padding: "0 30px", 
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        zIndex: 1000,
    },
    headerLeft: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        flexShrink: 1, 
        minWidth: 0,
    },
    taglineHeader: {
        fontSize: "12px",
        color: "#888",
        fontWeight: "500",
        lineHeight: "1.2",
    },
    logo: {
        fontWeight: "700",
        fontSize: "20px",
        color: "#6a1b9a",
    },
    // 3. HEADER RIGHT FIX: Ensure no overflow.
    headerRight: {
        display: "flex",
        alignItems: "center",
        gap: "15px", 
        flexShrink: 0, // Prevents this whole container from shrinking
        marginLeft: "15px", 
    },
    welcome: {
        fontSize: "15px",
        color: "#555",
        whiteSpace: "nowrap", // Prevents wrapping which pushes the button off-screen
        overflow: "hidden",
        textOverflow: "ellipsis",
        maxWidth: "200px", // Set a max width to ensure it shrinks gracefully on small screens
    },
    logoutButton: {
        background: "#6a1b9a",
        border: "none",
        color: "#fff",
        borderRadius: "25px",
        padding: "8px 20px",
        cursor: "pointer",
        fontWeight: "600",
        transition: "all 0.3s ease",
        flexShrink: 0, // Prevents the button itself from shrinking
    },
    // 4. MAIN CONTENT: No changes needed, centering is correct.
    main: {
        paddingTop: "100px",
        textAlign: "center",
        color: "#333",
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%", 
    },
    title: {
        fontSize: "30px",
        fontWeight: "700",
        color: "#4b0082",
        marginBottom: "10px",
    },
    subtitle: {
        fontSize: "16px",
        color: "#666",
        marginBottom: "40px",
    },
    // The rest of your styles for grid/cards are fine and don't affect the header issue
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "25px",
        maxWidth: "1200px",
        margin: "0 auto 40px auto",
        width: "90%",
    },
    statCard: {
        background: "#fff",
        borderRadius: "16px",
        padding: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        color: "#333",
        transition: "all 0.3s ease",
    },
    statIcon: {
        fontSize: "30px",
        marginBottom: "10px",
        color: "#6a1b9a",
    },
    statNumber: {
        fontSize: "34px",
        fontWeight: "700",
        color: "#222",
    },
    statLabel: {
        fontSize: "15px",
        color: "#666",
    },
    cardGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        width: "90%",
        marginBottom: "40px",
    },
    card: {
        background: "#ffffff",
        borderRadius: "16px",
        padding: "35px 25px",
        boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
        cursor: "pointer",
        transition: "all 0.3s ease",
        border: "1px solid #eee",
    },
    icon: {
        fontSize: "35px",
        marginBottom: "10px",
        color: "#7b1fa2",
    },
    cardTitle: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#4b0082",
        marginBottom: "8px",
    },
    cardText: {
        fontSize: "15px",
        color: "#555",
    },
};

export default Staffdashboard;
