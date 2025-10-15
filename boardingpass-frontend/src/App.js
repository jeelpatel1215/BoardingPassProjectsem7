// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import StaffDashboard from "./pages/StaffDashboard";
import AdminFlights from "./pages/AdminFlights";
import Passengers from "./pages/Passengers";
import BoardingPass from "./pages/BoardingPass";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/staff/dashboard" element={<StaffDashboard />} />
        <Route path="/admin/flights" element={<AdminFlights />} />
        <Route path="/passengers" element={<Passengers />} />
        <Route path="/staff/generate" element={<BoardingPass />} />
      </Routes>
    </Router>
  );
}

export default App;
