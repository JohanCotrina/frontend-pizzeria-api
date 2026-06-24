import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";
const API = `${BASE_URL}/api/auth`;

export const loginRequest = (data) => {
    return axios.post(`${API}/login`, data);
};

export const registerRequest = (data) => {
    return axios.post(`${API}/register`, data);
};