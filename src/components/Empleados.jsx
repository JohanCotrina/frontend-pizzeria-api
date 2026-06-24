import { useEffect, useState } from "react";
import { listarEmpleados } from "../api/empleadoApi.js";
import {registerRequest} from "../api/loginApi.js";
import {createPortal} from "react-dom";

function ListaEmpleados() {

    const [empleados, setEmpleados] = useState([]);
    const [openModal, setOpenModal] = useState(false);

    const [form, setForm] = useState({
        nombre: "",
        dni: "",
        password: "",
        telefono: "",
        cargo: ""
    });

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        try {
            const res = await listarEmpleados();
            setEmpleados(res.data);
        } catch (error) {
            console.error("Error cargando empleados", error);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerRequest(form);

            setForm({
                nombre: "",
                dni: "",
                password: "",
                telefono: "",
                cargo: "CAJERO"
            });

            setOpenModal(false);
            cargarEmpleados();

        } catch (error) {
            console.error("Error registrando empleado", error);
        }
    };

    const iconoRol = (cargo) => {
        switch (cargo) {
            case "ADMINISTRADOR":
                return "👨‍💼";
            case "CAJERO":
                return "💰";
            case "COCINA":
                return "🍕";
            default:
                return "👤";
        }
    };

    return (

        <div className="crud-container">
        <div className="card-app-principal list-card">

            {/* HEADER */}
            <div className="list-header">

                <h2>Lista de Empleados</h2>

                <button
                    className="btn-guardar"
                    onClick={() => setOpenModal(true)}
                >
                    + Nuevo Empleado
                </button>

            </div>

            {openModal && (
                createPortal(
                <div className="modal-bg">

                    <div className="modal-box">

                        <h3>Registrar Empleado</h3>

                        <form onSubmit={handleSubmit} className="form">

                            <input name="nombre" placeholder="Nombre" onChange={handleChange} />
                            <input name="dni" placeholder="DNI" onChange={handleChange} />
                            <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} />
                            <input name="telefono" placeholder="Teléfono" onChange={handleChange} />

                            <select name="cargo" value={form.cargo} onChange={handleChange}>
                                <option selected={true} value="">Seleccione un cargo</option>
                                <option value="ADMINISTRADOR">ADMINISTRADOR</option>
                                <option value="CAJERO">CAJERO</option>
                                <option value="COCINA">COCINA</option>
                            </select>

                            <div className="modal-footer">

                                <button className="btn-guardar" type="submit">
                                    Guardar
                                </button>

                                <button
                                    className="btn-cancelar"
                                    type="button"
                                    onClick={() => setOpenModal(false)}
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

            {/* LISTA */}
            <div className="pedidos-grid">

                {empleados.map((emp) => (
                    <div
                        key={emp.id}
                        className="card-app-grid empleado-card"
                    >

                        <div className="empleado-header">

                            <h3>
                                {iconoRol(emp.cargo)} {emp.nombre}
                            </h3>

                        </div>

                        <div className="empleado-info">
                            <p>🆔 DNI: {emp.dni}</p>
                            <p>📞 {emp.telefono}</p>
                        </div>

                        <div className="empleado-footer">
                            <strong>
                                {iconoRol(emp.cargo)} {emp.cargo}
                            </strong>
                        </div>

                    </div>
                ))}

            </div>

        </div>
        </div>
    );
}

export default ListaEmpleados;