import axios from "axios";
import { getEnvConfig } from "./envConfig";

const config = getEnvConfig();
const API_HOST = config.apiHost;

const protocol = typeof window !== 'undefined' ? window.location.protocol : "http:";

const axiosInstance = axios.create({
    baseURL: `${protocol}//${API_HOST}/api`,
    headers: {
        "Content-type": "application/json",
    },
});

// Add a request interceptor to set the x-access-token header
axiosInstance.interceptors.request.use(
    (config) => {
        // Only access localStorage in browser environment
        if (typeof window !== 'undefined') {
            try {
                const token = localStorage.getItem("dia-token");
                if (token && config.headers) {
                    config.headers["x-access-token"] = token;
                }
            } catch (error) {
                console.warn("Failed to retrieve token from localStorage:", error);
            }
        }
        return config;
    },
    (error) => {
        console.log("Request interceptor error:", error);
        return Promise.reject(error);
    }
);

export default axiosInstance;