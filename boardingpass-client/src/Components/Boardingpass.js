import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BoardingPass() {
  const [ticket, setTicket] = useState("");
  const [passenger, setPassenger] = useState(null);
  const [flight, setFlight] = useState(null);
  const [idProof, setIdProof] = useState("");
  const [luggageWeight, setLuggageWeight] = useState("");
  const [luggageDetails, setLuggageDetails] = useState("");
  const [message, setMessage] = useState("");
  const [generatedBP, setGeneratedBP] = useState(null);
  const navigate = useNavigate();

  const fetchPassenger = async () => {
    if (!ticket) {
      setMessage("Enter ticket number");
      return;
    }
    try {
      const res = await axios.get(`https://localhost:7118/api/boardingpasses/fetch/${ticket}`);
      setPassenger(res.data);
      const flightRes = await axios.get(
        `https://localhost:7118/api/flights/byflightnumber/${res.data.flightNumber}`
      );
      setFlight(flightRes.data);
      setMessage("");
    } catch (err) {
      setPassenger(null);
      setFlight(null);
      setMessage("Passenger not found.");
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!passenger) {
      setMessage("Fetch passenger first.");
      return;
    }
    try {
      const payload = {
        ticketNumber: passenger.ticketNumber,
        idProof: idProof,
        luggageWeight: parseFloat(luggageWeight),
        luggageDetails: luggageDetails,
      };
      const res = await axios.post(
        "https://localhost:7118/api/boardingpasses/generate",
        payload
      );
      setGeneratedBP(res.data);
      setMessage("Boarding pass generated.");
    } catch (err) {
      const msg = err?.response?.data?.message || "Failed to generate";
      setMessage(msg);
    }
  };

  const styles = {
    container: {
      padding: "30px",
      background: "linear-gradient(135deg, #f6e6ff 0%, #e3d0ff 50%, #cbb2fe 100%)",
      minHeight: "100vh",
      fontFamily: "'Poppins', sans-serif",
    },
    title: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#3b0066",
      marginBottom: "20px",
      textAlign: "center",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      background: "#fff",
      padding: "25px",
      borderRadius: "15px",
      boxShadow: "0 8px 18px rgba(0,0,0,0.1)",
      maxWidth: "600px",
      margin: "20px auto",
    },
    input: {
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "16px",
      width: "100%",
    },
    button: {
      padding: "12px",
      background: "#7a1fa2",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      transition: "background 0.3s ease",
    },
    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 8px 18px rgba(0,0,0,0.1)",
      marginTop: "20px",
      maxWidth: "600px",
      margin: "20px auto",
    },
    message: {
      color: "#d32f2f",
      fontWeight: "600",
      textAlign: "center",
    },
    boardingPass: {
      display: "flex",
      justifyContent: "space-between",
      backgroundColor: "#fff",
      borderRadius: "10px",
      boxShadow: "0 5px 10px rgba(0,0,0,0.15)",
      border: "2px solid #ff5252",
      overflow: "hidden",
      width: "600px",
      margin: "30px auto",
      fontFamily: "'Poppins', sans-serif",
    },
    left: {
      flex: 2,
      padding: "20px",
      borderRight: "2px dashed #ccc",
    },
    right: {
      flex: 1.2,
      padding: "20px",
      backgroundColor: "#fff5f5",
    },
    header: {
      backgroundColor: "#ff5252",
      color: "#fff",
      padding: "8px 0",
      textAlign: "center",
      fontWeight: "600",
      letterSpacing: "1px",
      fontSize: "18px",
    },
    label: {
      color: "#666",
      fontSize: "13px",
      marginBottom: "2px",
    },
    value: {
      fontWeight: "600",
      fontSize: "15px",
      marginBottom: "8px",
    },
    qr: {
      textAlign: "center",
      marginTop: "15px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎟 Generate Boarding Pass</h2>

      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <input
          value={ticket}
          onChange={(e) => setTicket(e.target.value)}
          placeholder="Enter ticket number"
          style={{ ...styles.input, width: "240px", display: "inline-block" }}
        />
        <button onClick={fetchPassenger} style={{ ...styles.button, marginLeft: 8 }}>
          Fetch
        </button>
      </div>

      {message && <p style={styles.message}>{message}</p>}

      {passenger && (
        <div style={styles.card}>
          <p>
            <b>Passenger:</b> {passenger.passengerName}
          </p>
          <p>
            <b>Seat:</b> {passenger.seatNumber}
          </p>
          <p>
            <b>Flight:</b> {passenger.flightNumber}
          </p>
          {flight && (
            <p>
              <b>Route:</b> {flight.source} → {flight.destination} (
              {new Date(flight.departureTime).toLocaleString()})
            </p>
          )}
        </div>
      )}

      <form onSubmit={handleGenerate} style={styles.form}>
        <input
          value={idProof}
          onChange={(e) => setIdProof(e.target.value)}
          placeholder="ID Proof number"
          style={styles.input}
        />
        <input
          value={luggageWeight}
          onChange={(e) => setLuggageWeight(e.target.value)}
          placeholder="Luggage weight (kg)"
          style={styles.input}
        />
        <input
          value={luggageDetails}
          onChange={(e) => setLuggageDetails(e.target.value)}
          placeholder="Luggage details (dims, notes)"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Generate Boarding Pass
        </button>
      </form>

      {generatedBP && (
        <div>
          <div style={styles.header}>BOARDING PASS</div>
          <div style={styles.boardingPass}>
            <div style={styles.left}>
              <div style={styles.label}>Passenger</div>
              <div style={styles.value}>{generatedBP.passengerName}</div>

              <div style={styles.label}>From</div>
              <div style={styles.value}>{generatedBP.source}</div>

              <div style={styles.label}>To</div>
              <div style={styles.value}>{generatedBP.destination}</div>

              <div style={styles.label}>Flight</div>
              <div style={styles.value}>{generatedBP.flightNumber}</div>

              <div style={styles.label}>Seat</div>
              <div style={styles.value}>{generatedBP.seatNumber}</div>

              <div style={styles.label}>Gate</div>
              <div style={styles.value}>{generatedBP.gateNo}</div>

              <div style={styles.label}>Boarding Time</div>
              <div style={styles.value}>
                {new Date(generatedBP.boardingTime).toLocaleString()}
              </div>
            </div>

            <div style={styles.right}>
              <div style={styles.label}>Luggage</div>
              <div style={styles.value}>
                {generatedBP.luggageWeight} kg — {generatedBP.luggageDetails}
              </div>
              <div style={styles.qr}>
                <img
                  alt="QR code"
                  src={`data:image/png;base64,${
                    generatedBP.qRCodeBase64 ||
                    generatedBP.qrCodeBase64 ||
                    generatedBP.qrcodeBase64
                  }`}
                  style={{ width: 130, height: 130 }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BoardingPass;
