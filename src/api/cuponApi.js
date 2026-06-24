import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";
const API_URL = `${BASE_URL}/api/cupones`;

export const crearCupon = async(cupon) => {
    return await axios.post(API_URL, cupon);
}

export const listarCupones = async() => {
    return await axios.get(API_URL);
}

export const encontrarCupon = async (cupon) => {
    return await axios.get(`${API_URL}/${cupon}`);
}