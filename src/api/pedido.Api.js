import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";
const API_URL = `${BASE_URL}/api/pedidos`;

export const crearPedido = async(pedido) => {
    return await axios.post(API_URL, pedido);
}

export const listarPedidos = async() => {
    return await axios.get(API_URL);
}

export const cambiarEstado = async (id, nuevoEstado) => {
    return await axios.patch(
        `${API_URL}/${id}/estado?nuevoEstado=${nuevoEstado}`
    );
}
