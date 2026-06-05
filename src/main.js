import "./styles/global.css";
import { renderLogin } from "./views/auth/login";
import { renderNotFound } from "./views/auth/not-found";
import { renderRegister } from "./views/auth/register";
import { renderHome } from "./views/home";
import { renderDashboard } from "./views/users/dashboard";



const app = document.getElementById("app");

app.innerHTML = renderDashboard();