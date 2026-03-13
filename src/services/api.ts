import axios from "axios";

const api = axios.create({
  baseURL: "https://hargatelur.co.id/api",
  timeout: 10000,
});

export default api;
