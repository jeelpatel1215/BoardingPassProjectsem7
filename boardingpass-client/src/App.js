import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Staffdashboard from "./Components/Staffdashboard";
import FlightDashboard from "./Components/FlightDashboard";
import Passengers from "./Components/Passengers";
import Boardingpass from "./Components/Boardingpass";
import AdminDashboard from "./Components/AdminDashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Staffdashboard />} />
        <Route path="/flights" element={<FlightDashboard />} />
        <Route path="/passengers" element={<Passengers />} />
        <Route path="/boarding-pass" element={<Boardingpass />} />
       

<Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

