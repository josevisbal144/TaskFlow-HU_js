export async function crearUsuario(usuario) {
    const response = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });
    if (!response.ok) {
        throw new Error("Error al crear usuario");
    }
    return await response.json();
    
}

async function obtenerUsuarios() {
    const response = await fetch("http://localhost:3000/users");
    if (!response.ok) {
        throw new Error("Error al obtener usuarios");
    }
    return await response.json();
}
async function obtenerUsuarioPorEmail(email) {
    const response = await fetch(`http://localhost:3000/users?email=${email}`);
    if (!response.ok) {
        throw new Error("Error al obtener usuario por email");
    }
    const usuarios = await response.json();
    return usuarios.length > 0 ? usuarios[0] : null;
}