// src/pages/BoardingPass.js
import React, { useState } from "react";
import api from "../api/api";

export default function BoardingPass() {
  const [pnr, setPnr] = useState("");
  const [passengers, setPassengers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [idProof, setIdProof] = useState("");
  const [luggageWeight, setLuggageWeight] = useState("");
  const [luggageDetails, setLuggageDetails] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Fetch passengers by PNR
  const fetchByPNR = async () => {
    setMessage("");
    if (!pnr.trim()) {
      setMessage("Please enter a valid PNR number");
      return;
    }
    try {
      const res = await api.get(`/Passengers/byPNR/${pnr}`);
      if (res.data && res.data.length > 0) {
        setPassengers(res.data);
        setSelected(res.data.map((p) => p.passengerID)); // default select all
      } else {
        setPassengers([]);
        setMessage("No passengers found for this PNR");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error fetching passengers. Please check PNR.");
      setPassengers([]);
    }
  };

  // ✅ Toggle checkbox
  const handleToggle = (id) => {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );
  };

  // ✅ Generate boarding pass
  const generate = async () => {
    setMessage("");
    if (selected.length === 0) {
      setMessage("Select at least one passenger");
      return;
    }
    if (!idProof.trim()) {
      setMessage("Please enter ID proof number");
      return;
    }

    try {
      const created = [];
      for (const pid of selected) {
        const payload = {
          passengerID: pid,
          idProof: idProof,
          luggageWeight: parseFloat(luggageWeight || 0),
          luggageDetails: luggageDetails || "",
          };

        const res = await api.post("/BoardingPasses/generate", payload);

        created.push(res.data);
      }

      setMessage(`✅ Generated ${created.length} boarding pass(es) successfully.`);

      // Open last boarding pass PDF in a new tab
      const last = created[created.length - 1];
      const bpId = last.boardingPassID || last.boardingPassId;
      if (bpId)
        window.open(
          `https://localhost:7118/api/BoardingPasses/pdf/${bpId}`,
          "_blank"
        );
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to generate boarding pass(es).");
    }
  };

  // ✅ Inline styles
  const styles = {
    container: { maxWidth: 700, margin: "40px auto", fontFamily: "Poppins" },
    card: {
      background: "#fff",
      padding: 20,
      borderRadius: 12,
      boxShadow: "0 8px 18px rgba(0,0,0,0.1)",
    },
    input: {
      padding: 12,
      borderRadius: 8,
      border: "1px solid #ccc",
      width: "100%",
      marginBottom: 10,
      fontSize: 15,
    },
    btn: {
      padding: "10px 20px",
      background: "#7a1fa2",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 15,
    },
    passengerBox: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      background: "#f9f9f9",
      padding: 8,
      borderRadius: 8,
      marginTop: 8,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🛫 Generate Boarding Pass</h2>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            style={{ ...styles.input, width: "250px" }}
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
            placeholder="Enter PNR number"
          />
          <button style={styles.btn} onClick={fetchByPNR}>
            Fetch
          </button>
        </div>

        {message && <p style={{ color: "#d32f2f" }}>{message}</p>}

        {passengers.length > 0 && (
          <>
            <div style={{ marginTop: 12 }}>
              <strong>Passengers:</strong>
              {passengers.map((p) => (
                <div key={p.passengerID} style={styles.passengerBox}>
                  <input
                    type="checkbox"
                    checked={selected.includes(p.passengerID)}
                    onChange={() => handleToggle(p.passengerID)}
                  />
                  <div>
                    <div>
                      <b>{p.passengerName}</b> — Seat: {p.seatNumber || "N/A"}
                    </div>
                    <div style={{ fontSize: 13, color: "#666" }}>
                      Flight:{" "}
                      {p.dailySchedule?.flightMaster?.flightNumber ||
                        p.flightNumber ||
                        "N/A"}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 12 }}>
              <input
                style={styles.input}
                placeholder="ID Proof Number"
                value={idProof}
                onChange={(e) => setIdProof(e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="Luggage Weight (kg)"
                value={luggageWeight}
                onChange={(e) => setLuggageWeight(e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="Luggage Details"
                value={luggageDetails}
                onChange={(e) => setLuggageDetails(e.target.value)}
              />
              <button style={styles.btn} onClick={generate}>
                Generate Boarding Pass
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
