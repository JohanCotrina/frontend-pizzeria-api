import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";
const API_URL = `${BASE_URL}/api/clientes`;

export const guardarCliente = async (cliente) => {
    return await axios.post(API_URL, cliente);
}

export const listarClientes = async () => {
    return await axios.get(API_URL);
}