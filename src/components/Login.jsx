import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {loginRequest} from "../api/loginApi.js";
import iconoLogo from "../assets/iconoLogo.png";

function Login() {

    const [form, setForm] = useState({
        dni: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await loginRequest(form);

            console.log("LOGIN OK:", res.data);

            const user = {
                dni: res.data.dni,
                nombre: res.data.nombre,
                cargo: res.data.cargo
            };

            console.log(user.cargo)

            localStorage.setItem("user", JSON.stringify(user));

            const cargo = res.data.cargo?.trim().toUpperCase();

            // 👇 REDIRECCIÓN POR ROL
            switch (cargo) {
                case "ADMINISTRADOR":
                    navigate("/pedidos");
                    break;

                case "CAJERO":
                    navigate("/pedidos");
                    break;

                case "COCINA":
                    navigate("/listapedidos");
                    break;

                default:
                    navigate("/");
            }

        } catch (error) {
            console.error(error);
            alert("Credenciales inválidas");
        }
    };

    return (
        <div className="login-container">
            <form className="login-card" onSubmit={handleSubmit}>

                <div className="logo-login">
                    <img src={iconoLogo} alt="logo" />
                <h1>PIZZA EXPRESS</h1>

                </div>
                <h2>Login</h2>

                <input
                    name="dni"
                    placeholder="DNI"
                    onChange={handleChange}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Contraseña"
                    onChange={handleChange}
                />

                <button type="submit">
                    Entrar
                </button>

            </form>
        </div>
    );
}

export default Login;