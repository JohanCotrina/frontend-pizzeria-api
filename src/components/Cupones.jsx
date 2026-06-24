import { useEffect, useState } from "react";
import {listarCupones, crearCupon} from "../api/cuponApi.js";

function Cupones() {

    const [form, setForm] = useState({
        codigo: "",
        porcentajeDescuento: "",
        fechaExpiracion: "",
        usoMaximo: ""
    });

    const [cupones, setCupones] = useState([]);

    useEffect(() => {
        cargarCupones();
    }, []);

    const cargarCupones = async () => {
        try {
            const res = await listarCupones();
            setCupones(res.data);
        } catch (err) {
            console.error(err);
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
            await crearCupon({
                codigo: form.codigo,
                porcentajeDescuento: parseFloat(form.porcentajeDescuento),
                usoMaximo: parseInt(form.usoMaximo),
                fechaExpiracion: new Date(form.fechaExpiracion).toISOString().slice(0, 19)

        });

            setForm({
                codigo: "",
                porcentajeDescuento: "",
                fechaExpiracion: "",
                usoMaximo: ""
            });

            cargarCupones();

        } catch (err) {
            console.error("Error creando cupón", err);
        }
    };

    return (
        <div className="crud-container">

            {/* FORM */}
            <div className="card-app-principal form-card">
                <h2>Crear Cupón</h2>

                <form onSubmit={handleSubmit} className="form">

                    <input
                        name="codigo"
                        placeholder="Código (PROMO10)"
                        value={form.codigo}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="porcentajeDescuento"
                        placeholder="Porcentaje (%)"
                        value={form.porcentajeDescuento}
                        onChange={handleChange}
                    />

                    <input
                        type="datetime-local"
                        name="fechaExpiracion"
                        value={form.fechaExpiracion}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="usoMaximo"
                        placeholder="Uso máximo"
                        value={form.usoMaximo}
                        onChange={handleChange}
                    />

                    <button className="btn-guardar" type="submit">
                        Guardar Cupón
                    </button>

                </form>
            </div>

            {/* LISTA */}
            <div className="card-app-principal list-card">

                <h2>Cupones activos</h2>

                <div className="product-grid small-grid">

                    {cupones.map((c) => (
                        <div key={c.id} className="card-app-grid mini">

                            <h3>{c.codigo}</h3>

                            <p>{c.porcentajeDescuento}% descuento</p>

                            <div className="price-row">
                                <span>Uso: {c.usoActual}/{c.usoMaximo}</span>
                            </div>

                            <small>
                                Expira: {new Date(c.fechaExpiracion).toLocaleString("es-PE")}
                            </small>

                            <p>Estado: {c.activo? "Activo" : "Falso"}</p>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}

export default Cupones;