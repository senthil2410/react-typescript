import axios from "axios";
import { getErrorMessage } from "./errorHandler";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8000",
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const authToken = user?.token || token;
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const message = getErrorMessage(error);
    console.error("Error:", message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
