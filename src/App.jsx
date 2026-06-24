import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import GestionPedidos from "./components/GestionDePedidos.jsx";
import Producto from "./components/Producto.jsx";
import Login from "./components/Login.jsx";
import Cupones from "./components/Cupones.jsx";
import ListaPedidos from "./components/ListarPedidos.jsx";
import {ROLES} from "./constants/Roles.js";
import ListaEmpleados from "./components/Empleados.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* PUBLICO */}
                <Route path="/" element={<Login />} />

                {/* PRIVADO */}
                <Route
                    path="/productos"
                    element={
                        <ProtectedRoute allowRoles={[ROLES.ADMINISTRADOR]}>
                            <Layout>
                                <Producto />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/empleados"
                    element={
                        <ProtectedRoute allowRoles={[ROLES.ADMINISTRADOR]}>
                            <Layout>
                                <ListaEmpleados />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/pedidos"
                    element={
                        <ProtectedRoute allowRoles={[ROLES.ADMINISTRADOR,ROLES.CAJERO]}>
                            <Layout>
                                <GestionPedidos />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cupones"
                    element={
                        <ProtectedRoute allowRoles={[ROLES.ADMINISTRADOR,ROLES.CAJERO]}>
                            <Layout>
                                <Cupones />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/listapedidos"
                    element={
                        <ProtectedRoute allowRoles={[ROLES.ADMINISTRADOR,ROLES.CAJERO,ROLES.COCINA]}>
                            <Layout>
                                <ListaPedidos />
                            </Layout>
                        </ProtectedRoute>
                    }
                />


            </Routes>

        </BrowserRouter>
    );
}

export default App;