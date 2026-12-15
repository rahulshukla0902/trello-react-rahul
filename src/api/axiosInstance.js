import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://api.trello.com/1",
  params: {
    key: import.meta.env.VITE_API_KEY,
    token: import.meta.env.VITE_TOKEN,
  },
});

export default axiosInstance;
