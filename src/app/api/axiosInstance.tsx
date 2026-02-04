import axios from "axios";
import type { AxiosError, AxiosInstance, AxiosResponse } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:5003/web",
  withCredentials: true, // optional (use if cookies / auth needed)
});

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error: AxiosError) => {
    // Optional: centralized error handling
    return Promise.reject(error.response?.data || error.message);
  }
);

export default api;
