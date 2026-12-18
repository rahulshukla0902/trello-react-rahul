import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  params: {
    key: import.meta.env.VITE_API_KEY,
    token: import.meta.env.VITE_TOKEN,
  },
});

export default axiosInstance;
