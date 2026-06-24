    import {useEffect, useState} from 'react';
    import 'bootstrap/dist/css/bootstrap.min.css';
    import {listarProductos} from "../api/productoApi.js";
    import {guardarCliente,listarClientes} from "../api/clienteApi.js";
    import {createPortal} from "react-dom";
    import {crearPedido} from "../api/pedido.Api.js";
    import {encontrarCupon} from "../api/cuponApi.js";


    function GestionPedidos() {

        const [form, setForm] = useState({
            nombre: "",
            dni: "",
            telefono: "",
            direccion: ""
        });

        const [productos, setProductos] = useState([]);
        const [busqueda, setBusqueda] = useState("");
        const [dni, setDni] = useState("");
        const [clientes, setClientes] = useState([]);
        const [carrito, setCarrito] = useState([]);
        const [showModal, setShowModal] = useState(false);
        const [cliente,setCliente] = useState({
            nombre: "",
            dni: "",
            telefono: "",
            direccion: ""
        });

        const [cupon,setCupon] = useState("")
        const [cuponAplicado, setCuponAplicado] = useState(null);
        const [descuento, setDescuento] = useState(0);

        const [tipoEntrega, setTipoEntrega] = useState("recojo");

        const confirmarPedido = async () => {
            try {
                const pedidoData = {
                    clienteNombre: cliente.nombre,
                    codigoCupon: cuponAplicado?.codigo || null,
                    detalles: carrito.map(p => ({
                        productoId: p.id,
                        cantidad: p.cantidad
                    }))
                };

                console.log(pedidoData)

                const res = await (crearPedido(pedidoData))

                console.log("PEDIDO ENVIADO:", res.data);

                setCarrito([]);
                setCliente({
                    nombre: "",
                    dni: "",
                    telefono: "",
                    direccion: ""
                });
                setTipoEntrega("recojo");

            } catch (error) {
                console.error("Error al crear pedido", error);
            }
        };
        useEffect(() => {
            cargarProductos();
            cargarClientes();
        }, []);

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

        const cargarProductos = async () => {
            try {
                const res = await listarProductos();
                setProductos(res.data);
            } catch (error) {
                console.error("Error al listar productos:", error);
            }
        };

        const cargarCupon = async (cupon) => {
            try {
                const res = await encontrarCupon(cupon);
                setCuponAplicado(res.data)
                setDescuento(res.data.porcentajeDescuento)
            } catch (error) {
                console.error("Error al cargar el cupon:", error);
            }
        }

        const cargarClientes= async () => {
            try {
                const res = await listarClientes();
                setClientes(res.data);
            } catch (error) {
                console.error("Error al listar productos:", error);
            }
        };

        const handleChange = (e) => {
            const {name, value} = e.target;

            setForm((prev) => ({
                ...prev,
                [name]: value
            }));
        };

        const handleSubmit = async (e) => {
            e.preventDefault();

            try {
                const res = await guardarCliente({
                    nombre: form.nombre,
                    dni: form.dni,
                    telefono: form.telefono,
                    direccion: form.direccion

                });

                setForm({nombre: "", dni: "", telefono: "",direccion: ""});
                cargarClientes();
                setCliente(res.data)
                setShowModal(false)

            } catch (error) {
                console.error("Error al crear cliente", error);
            }
        };

        const clientesFiltrados = clientes.filter((p) => p.dni.includes(dni));

        const productosFiltrados = productos.filter((p) =>
            p.nombre.toLowerCase().includes(busqueda.toLowerCase())
        );

        const agregarProducto = (producto) => {
            setCarrito((prev) => {
                const existe = prev.find(p => p.id === producto.id);

                if (existe) {
                    return prev.map(p =>
                        p.id === producto.id
                            ? { ...p, cantidad: p.cantidad + 1 }
                            : p
                    );
                }

                return [...prev, { ...producto, cantidad: 1 }];
            });
        };

        const totalSinDescuento = carrito.reduce(
            (sum, p) => sum + Number(p.precio) * (p.cantidad || 1),
            0
        );

        const total = totalSinDescuento - (totalSinDescuento * (descuento / 100));

        const eliminarProducto = (id) => {
            setCarrito((prev) => prev.filter(p => p.id !== id));
        };


        return (
            <div className="crud-container three-cols">

                    <div className="card-app-principal form-card">
                    <h2>Buscar Cliente</h2>

                    <input
                        type="text"
                        placeholder="Ingrese DNI"
                        value={dni}
                        onChange={(e) => setDni(e.target.value)}
                    />

                    <button className="btn-guardar" onClick={() => setShowModal(true)}>
                        Nuevo Cliente
                    </button>

                        {showModal && (
                            createPortal(
                            <div className="modal-overlay">

                                <div className="modal-card">

                                    <h2>Nuevo Cliente</h2>

                                    <form onSubmit={handleSubmit} className="form">

                                        <div>
                                            <label>Nombre</label>
                                            <input
                                                name="nombre"
                                                value={form.nombre}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div>
                                            <label>Dni</label>
                                            <input
                                                name="dni"
                                                value={form.dni}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div>
                                            <label>Telefono</label>
                                            <input
                                                name="telefono"
                                                value={form.telefono}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div>
                                            <label>Direccion</label>
                                            <textarea
                                                name="direccion"
                                                value={form.direccion}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div className="modal-actions">

                                            <button className="btn-guardar" type="submit">
                                                Guardar
                                            </button>

                                            <button
                                                type="button"
                                                className="btn-cancelar"
                                                onClick={() => setShowModal(false)}
                                            >
                                                Cancelar
                                            </button>

                                        </div>

                                    </form>

                                </div>

                            </div>,
                                document.body
                            )
                        )}


                    <h3>Lista de Clientes</h3>

                        <div className="cliente-result">

                            {clientesFiltrados.map((p) => (
                                <div
                                    key={p.id}
                                    className="card-app-grid-cliente"
                                    onClick={() => setCliente(p)}
                                >
                                    <p>👨‍💼</p>
                                    <p>{p.nombre}</p>
                                    <p>{p.dni}</p>
                                </div>
                            ))}

                        </div>
                </div>

                {/* LISTA */}
                <div className="card-app-principal list-card small">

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

                    <div className="product-grid small-grid">
                        {productosFiltrados.map((p) => (
                            <div key={p.id} className="card-app-grid mini"
                                onClick={() => agregarProducto(p)}
                            >
                                <h4>{p.nombre} {iconoProducto(p.descripcion)}</h4>
                                <p>{p.descripcion}</p>
                                <span className="price">S/ {p.precio}</span>

                            </div>
                        ))}
                    </div>

                </div>

                <div className="card-app-principal form-card">

                    <h2>Comanda</h2>

                    <p>Cliente: {cliente.nombre} Telefono: {cliente.telefono}</p>
                    {tipoEntrega === "delivery" && (
                        <p>Direccion: {cliente.direccion}</p>
                    )}

                    <div className="delivery-toggle">
                        <button
                            className={tipoEntrega === "recojo" ? "active" : ""}
                            onClick={() => setTipoEntrega("recojo")}
                        >
                            Recojo
                        </button>

                        <button
                            className={tipoEntrega === "delivery" ? "active" : ""}
                            onClick={() => setTipoEntrega("delivery")}
                        >
                            Delivery
                        </button>
                    </div>

                    {carrito.map((p) => (
                        <div key={p.id} className="comanda-item">

        <span>
            {p.nombre} x{p.cantidad}
        </span>

                            <span>
            S/ {p.precio * p.cantidad}
        </span>

                            <button
                                className="btn-delete-small"
                                onClick={() => eliminarProducto(p.id)}
                            >
                                ✕
                            </button>

                        </div>
                    ))}

                    <hr />

                    <div className="cupon-section">

                        <input
                            type="text"
                            placeholder="Código de cupón"
                            value={cupon}
                            onChange={(e) => setCupon(e.target.value)}
                        />

                        <button
                            className="btn-guardar"
                            onClick={() => {cargarCupon(cupon)}}
                        >
                            Aplicar
                        </button>

                        {cuponAplicado && (
                            <p style={{ color: "green" }}>
                                Cupón aplicado: {cuponAplicado.codigo} (-{cuponAplicado.porcentajeDescuento}%)
                            </p>
                        )}

                    </div>

                    <h3>Total: S/ {total}</h3>

                    <button className="btn-guardar" onClick={() => {confirmarPedido()}}>
                        Confirmar Pedido
                    </button>

                </div>
            </div>
        );
    }

    export default GestionPedidos;