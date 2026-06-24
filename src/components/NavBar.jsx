import { useNavigate } from "react-router-dom";

function NavBar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    const user = JSON.parse(localStorage.getItem("user") || "null");

    return (
        <div className="navbar-app">

            {/* Logo */}
            <div className="logo">
                <h5>🍕 PIZZA EXPRESS - CONTROL DE PEDIDOS 🍕</h5>
            </div>

            {/* Acciones usuario */}
            <div className="profile">

                <div className="user">
                    <div className="avatar">👨‍💼</div>
                    <span>{user?.nombre}</span>
                </div>

                <button
                    className="btn-logout"
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </button>

            </div>

        </div>
    );
}

export default NavBar;