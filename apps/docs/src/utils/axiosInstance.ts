import axios from "axios";

const API_HOST = process.env.NEXT_PUBLIC_API_HOST || "localhost";

const protocol = typeof window !== 'undefined' ? window.location.protocol : "http:";

export default axios.create({
    baseURL: `${protocol}//${API_HOST}/api`,
    headers: {
        "Content-type": "application/json",
    },
}); 