class Usuarios {

    constructor() {
        this.usuarios = [];

        const xhr = new XMLHttpRequest();

        xhr.open(
            "GET",
            "https://jsonplaceholder.typicode.com/users"
        );

        xhr.onload = () => {
            this.usuarios = JSON.parse(xhr.responseText);
            console.log("Datos cargados");
        };

        xhr.send();
    }

    listarNombres() {
        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
        });
    }

    infoBasica() {

        const nombre = prompt("Ingrese nombre completo, por favor");

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {
            console.log("Username:", usuario.username);
            console.log("Email:", usuario.email);
        } else {
            console.log("Usuario no encontrado");
        }
    }

    direccionUsuario() {

        const nombre = prompt("Ingrese nombre completo, por favor");

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {
            console.log(usuario.address);
        } else {
            console.log("Usuario no encontrado");
        }
    }

    infoAvanzada() {

        const nombre = prompt("Ingrese nombre completo, por favor");

        const usuario = this.usuarios.find(
            u => u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {

            console.log("Teléfono:", usuario.phone);
            console.log("Sitio Web:", usuario.website);

            console.log("Compañía:");
            console.log(usuario.company);

        } else {
            console.log("Usuario no encontrado");
        }
    }

    listarCompanias() {

        this.usuarios.forEach(usuario => {

            console.log(
                usuario.company.name +
                " - " +
                usuario.company.catchPhrase
            );

        });
    }

    ordenarUsuarios() {

        const ordenados = [...this.usuarios]
            .sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        ordenados.forEach(usuario => {
            console.log(usuario.name);
        });
    }
}

const usuarios = new Usuarios();