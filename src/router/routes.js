import { renderLogin } from "../views/auth/login";
import { renderNotFound } from "../views/auth/not-found";
import { renderRegister, setupRegister } from "../views/auth/register";
import { renderHome } from "../views/home";
import { renderDashboard, setupDashboard } from "../views/users/dashboard";


const routes = {
    "/":{
        render: renderHome
    },
    "/Login":{
        render: renderLogin,
        setup: setupLogin,
        autorize: false

    },
    "/Register":{
        render: renderRegister,
        setup: setupRegister,
        autorize: false
    },
    "/dashboard":{
        render: renderDashboard,
        setup: setupDashboard,
        autorize: true
    },
    "/admin":{
        render: renderAdmin,
        setup: setupAdmin,
        autorize: true,
        requiredRole: "ADMIN"
    }
}
