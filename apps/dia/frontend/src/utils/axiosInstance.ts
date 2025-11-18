import axios from "axios";
import { getEnvConfig } from "./envConfig";

const config = getEnvConfig();
const API_HOST = config.apiHost;

const protocol = typeof window !== "undefined" ? window.location.protocol : "http:";

const axiosInstance = axios.create({
    baseURL: `${protocol}//${API_HOST}/api`,
    headers: {
        "Content-type": "application/json",
    },
});

export default axiosInstance;
