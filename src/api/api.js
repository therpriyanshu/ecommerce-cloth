import axios from "axios";

const api = axios.create({
  baseURL: "https://coding-assignment-server.vercel.app",
});

export default api;
