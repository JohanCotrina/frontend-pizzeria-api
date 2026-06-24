import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import { PERMISOS } from "../constants/permisos";

function SideBar({open,setOpen}) {
    const [active, setActive] = useState("productos");
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const menu = [
        { id: "productos", label: "Gestionar productos", icon: "🍕", path: "/productos" },
        { id: "pedidos", label: "Gestionar pedidos", icon: "🧾", path: "/pedidos" },
        { id: "empleados", label: "Gestionar empleados", icon: "👨‍💼", path:"/empleados  "},
        { id: "catalogo", label: "Pedidos", icon: "📦", path: "/listapedidos" },
        { id: "cupones", label: "Cupones de Descuento", icon: "💰", path: "/cupones"},
    ];

    const menuFiltrado = menu.filter(item =>
        PERMISOS[user?.cargo]?.includes(item.id)
    );

    const handleClick = (item) => {
        setActive(item.id);
        if (window.innerWidth <800) {
            setOpen(false);
        } else {
            if (!open) setOpen(true);
        }

        navigate(item.path)
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 600) {
                setOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    console.log("SIDE BAR RENDER")

    return (
        <aside className={`sidebar ${open ? "open" : "closed"}`}>

            <ul className="sidebar-menu">

                {menuFiltrado.map((item) => (
                    <li
                        key={item.id}
                        className={`sidebar-item ${active === item.id ? "active" : ""}`}
                        onClick={() => handleClick(item)}
                    >
                        <span className="icon">{item.icon}</span>

                        {open && (
                            <span className="label">{item.label}</span>
                        )}
                    </li>
                ))}
            </ul>
            {/* BOTÓN SOLO CUANDO ESTÁ OPEN */}
            {open && (
                <button
                    className="sidebar-hide"
                    onClick={() => setOpen(false)}
                >
                    Ocultar
                </button>
            )}

        </aside>
    );
}

export default SideBar;