import {ROLES} from "./Roles.js";


export const PERMISOS = {
    [ROLES.ADMINISTRADOR]: [
        "productos",
        "pedidos",
        "empleados",
        "catalogo",
        "cupones",
        "empleados"
    ],

    [ROLES.CAJERO]: [
        "pedidos",
        "cupones",
        "catalogo"
    ],

    [ROLES.COCINA]: [
        "catalogo"
    ]
};