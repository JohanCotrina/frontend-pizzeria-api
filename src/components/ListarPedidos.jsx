import { useEffect, useState } from "react";
import { cambiarEstado, listarPedidos } from "../api/pedido.Api.js";
import {ROLES} from "../constants/Roles.js";


function ListaPedidos() {

    const [pedidos, setPedidos] = useState([]);
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const rol = user?.cargo;

    const puedeGestionarPedidos =
        rol === ROLES.ADMINISTRADOR || rol === ROLES.COCINA;


    useEffect(() => {
        cargarPedidos();
    }, []);


    const cargarPedidos = async () => {
        try {

            const res = await listarPedidos();

            setPedidos(res.data);

        } catch(error) {
            console.error("Error cargando pedidos", error);
        }
    };


    const actualizarEstado = async (id, estado) => {

        try {

            await cambiarEstado(id, estado);

            // refrescar lista
            cargarPedidos();

        } catch(error) {

            console.error("Error cambiando estado", error);

        }

    };



    return (

        <div className="crud-container">
        <div className="card-app-principal list-card">

            <h2>Lista de Pedidos</h2>


            <div className="pedidos-grid">

                {[...pedidos]
                    .sort((a, b) => {
                        const orden = {
                            PENDIENTE: 0,
                            EN_PREPARACION: 1,
                            ENTREGADO: 2
                        };

                        return orden[a.estado] - orden[b.estado];
                    })
                    .map((pedido) => (

                    <div
                        key={pedido.id}
                        className="card-app-grid pedido-card"
                    >


                        <div className="pedido-header">

                            <h3>
                                Pedido #{pedido.id}
                            </h3>


                            <span
                                className={`estado ${pedido.estado.replace("_","-").toLowerCase()}`}
                            >
                                {pedido.estado.replace("_"," ")}
                            </span>

                        </div>



                        <div className="pedido-info">

                            <p>
                                👤 {pedido.clienteNombre}
                            </p>


                            <p>
                                📅 {new Date(pedido.fechaPedido)
                                .toLocaleString()}
                            </p>

                        </div>



                        <div className="detalle-pedido">

                            {pedido.detalles.map((d)=>(

                                <p key={d.id}>
                                    {d.productoNombre} x {d.cantidad}
                                </p>

                            ))}

                        </div>

                        <div className="pedido-footer">


                            <strong>
                                S/ {pedido.total}
                            </strong>


                            {puedeGestionarPedidos && pedido.estado === "PENDIENTE" && (
                                <button
                                    className="btn-preparar"
                                    onClick={() =>
                                        actualizarEstado(pedido.id, "EN_PREPARACION")
                                    }
                                >
                                    Preparar
                                </button>
                            )}

                            {puedeGestionarPedidos && pedido.estado === "EN_PREPARACION" && (
                                <button
                                    className="btn-entregar"
                                    onClick={() =>
                                        actualizarEstado(pedido.id, "ENTREGADO")
                                    }
                                >
                                    Entregar
                                </button>
                            )}

                            {rol === "ADMINISTRADOR" && pedido.estado === "ENTREGADO" && (
                                <button className="btn-finalizado" disabled>
                                    Finalizado
                                </button>
                            )}


                        </div>


                    </div>

                ))}


            </div>

        </div>
        </div>

    )
}


export default ListaPedidos;