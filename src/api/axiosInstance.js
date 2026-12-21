import axios from "axios";
import { config } from "../config/config";

const axiosInstance = axios.create({
  baseURL: config.url,
  params: {
    key: config.key,
    token: config.token,
  },
});

export default axiosInstance;
