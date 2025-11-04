import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8000",
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token)
    {
     config.headers.Authorization = `Bearer ${token}`;
    } 
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Error", error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
