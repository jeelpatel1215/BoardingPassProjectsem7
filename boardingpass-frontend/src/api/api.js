import axios from "axios";

const API_BASE = "https://localhost:7187/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true // enable if you use cookies auth
});

export default api;
