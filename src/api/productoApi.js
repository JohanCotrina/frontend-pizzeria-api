import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";
const API_URL = `${BASE_URL}/api/productos`;

export const listarProductos = async () => {
    return await axios.get(API_URL);
};

export const crearProducto = async(producto) => {
    return await axios.post(API_URL, producto);
}

export const eliminarProducto = async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
}

export const actualizarProducto = async(producto, id) => {
    return await axios.put(`${API_URL}/${id}`, producto);
}
