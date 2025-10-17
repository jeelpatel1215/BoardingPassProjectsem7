import axios from "axios";

const API_URL = "https://localhost:7118/api/Flights"; // 🔹 update if needed

export const getFlights = () => axios.get(API_URL);
export const getFlight = (id) => axios.get(`${API_URL}/${id}`);
export const addFlight = (data) => axios.post(API_URL, data);
export const updateFlight = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteFlight = (id) => axios.delete(`${API_URL}/${id}`);
