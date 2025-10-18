import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // use VITE_API_URL from .env
});

// Automatically attach token from localStorage if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
