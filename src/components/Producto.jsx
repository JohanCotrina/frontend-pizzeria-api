import { useEffect, useState } from "react";
import {
    actualizarProducto,
    crearProducto,
    eliminarProducto,
    listarProductos
} from "../api/productoApi.js";

function Producto() {

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: ""
    });

    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [editando, setEditando] = useState(null);

    const handleEdit = (producto) => {

        setEditando(producto.id);

        setForm({
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            precio: producto.precio
        });

    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            const res = await listarProductos();
            setProductos(res.data);
        } catch (error) {
            console.error("Error al listar productos:", error);
        }
    };

    const iconoProducto = (descripcion) => {

        const texto = descripcion?.toLowerCase() || "";

        if (texto.includes("pizza")) {
            return "🍕";
        }

        if (texto.includes("bebida") || texto.includes("gaseosa") || texto.includes("cola")) {
            return "🥤";
        }

        if (texto.includes("postre") || texto.includes("dulce") || texto.includes("torta")) {
            return "🍰";
        }

        return "🍽️";
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if(editando) {

                await actualizarProducto(form, editando);

                console.log("Producto actualizado");

                setEditando(null);
                setForm({ nombre: "", descripcion: "", precio: "" });
                cargarProductos();
            }else
                {
                    await crearProducto({
                        nombre: form.nombre,
                        descripcion: form.descripcion,
                        precio: parseFloat(form.precio)
                    });

                    setForm({nombre: "", descripcion: "", precio: ""});
                    setEditando(null);
                    cargarProductos();
                }
        } catch (error) {
            console.error("Error al crear producto", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await eliminarProducto(id);
            setProductos((prev) => prev.filter(p => p.id !== id));
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    };


    const productosFiltrados = productos.filter((p) =>
        p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="crud-container">

            {/* FORM */}
            <div className="card-app-principal form-card">
                <h2>
                    {
                        editando
                            ? "Editar Producto"
                            : "Crear Producto"
                    }
                </h2>

                <form onSubmit={handleSubmit} className="form">

                    <div>
                        <label>Nombre</label>
                        <input
                            type="text"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Descripción</label>
                        <textarea
                            name="descripcion"
                            value={form.descripcion}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Precio</label>
                        <input
                            type="number"
                            name="precio"
                            value={form.precio}
                            onChange={handleChange}
                        />
                    </div>

                    <button className="btn-guardar">
                        {
                            editando
                                ? "Actualizar"
                                : "Guardar"
                        }
                    </button>
                </form>
            </div>

            {/* LISTA */}
            <div className="card-app-principal list-card">

                <h2>Lista de Productos</h2>

                <div className="list-header">

                    <input
                        type="text"
                        placeholder="Buscar producto..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        className="search-input"
                    />

                </div>

                <div className="product-grid">
                    {productosFiltrados.map((p) => (
                        <div key={p.id} className="card-app-grid">

                            <h3>{p.nombre}  {iconoProducto(p.descripcion)}</h3>
                            <p>{p.descripcion}</p>
                            <strong className="price">S/ {p.precio}</strong>
                            <div className="price-row">


                                <div className="actions">
                                    <button
                                        className="btn-editar"
                                        onClick={() => handleEdit(p)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => handleDelete(p.id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>

                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
export default Producto;