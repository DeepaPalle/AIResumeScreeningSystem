import axios from "axios";

// Central Axios instance used by every service in the app.
// Base URL points at the Spring Boot backend (server.port=8081, context /api).
const api = axios.create({
    baseURL: "http://localhost:8081/api",
});

// Attach the JWT (if present) to every outgoing request.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// If the token is invalid/expired, kick the user back to the login page.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);

export default api;
