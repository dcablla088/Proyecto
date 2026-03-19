const ENDPOINT_HARRY = "https://hp-api.onrender.com/api/characters";
const cabecera_peticion = new Headers();
cabecera_peticion.append("Accept", "application/json");

const requestoptions = {
    method: "GET",
    headers: cabecera_peticion,
    redirect: "follow"
};
const contenedor = document.getElementById("contenedor-personajes");
const inputBusqueda = document.getElementById("input-busqueda");
const botonBuscar = document.getElementById("boton-buscar");
const botonTodos = document.getElementById("boton-todos");
const botonEstudiante = document.getElementById("boton-filtro-estudiante");
const botonProfesor = document.getElementById("boton-filtro-profesor");
const resultadoPersonajes = document.getElementById("resultado-personajes");
const botonGryffindor = document.getElementById("boton-gryffindor");
const botonSlytherin = document.getElementById("boton-slytherin");
const botonRavenclaw = document.getElementById("boton-ravenclaw");
const botonHufflepuff = document.getElementById("boton-hufflepuff");
let personajes = [];

document.addEventListener("DOMContentLoaded", () => {

    function mostrarPersonajes(personajesVer) {

        if (!contenedor) 
            return;

        if (personajesVer.length === 0) {
            contenedor.innerHTML = "<p>No hay resultados</p>";
            return;
        }

        let html = "";

        personajesVer.forEach(p => {
 
            const nombre = p.name || "Sin nombre"; // Traduccion al español
            const especie = p.species === "human" ? "Humano" : p.species === "half-human" ? "Medio humano" : // Traduccion al español
            p.species === "ghost" ? "Fantasma" : p.species === "ghost" ? "Fantasma" : p.species || "Desconocida"; // Traduccion al español
            const genero = p.gender === "male" ? "Masculino" : p.gender === "female" ? "Femenino" : "Desconocido"; // Traduccion al español
            const estado = p.alive ? "Vivo" : "Fallecido"; // Traduccion al español
            const casa = p.house || "Sin casa"; // Traduccion al español
            
            html += `
                <div class="tarjeta-personaje">
                    <p>${nombre}</p>
                    <p>Especie: ${especie}</p>
                    <p>Género: ${genero}</p>
                    <p>Estado: ${estado}</p>
                    <p>Casa: ${casa}</p>
                </div>
            `;
        });

        contenedor.innerHTML = html;
    }

    function cargar() {

        contenedor.innerHTML = "<p>Cargando...</p>";

        fetch(ENDPOINT_HARRY, requestoptions)
            .then(response => {
                if (!response.ok) 
                    throw new Error("Error");
                return response.json();
            })
            .then(data => {
                personajes = data;
                mostrarPersonajes(personajes);
            })
            .catch(error => {
                contenedor.innerHTML = error.message;
            });
    }

    if (botonBuscar) {
        botonBuscar.addEventListener("click", () => {

            const texto = inputBusqueda.value.toLowerCase().trim();

            if (texto === "") {
                mostrarPersonajes(personajes);
                return;
            }

            const filtrados = [];
            for (let i = 0; i < personajes.length; i++) {
                if (personajes[i].name.toLowerCase().includes(texto)) {
                    filtrados.push(personajes[i]);
                }
            }

            mostrarPersonajes(filtrados);
        });
    }

    if (botonTodos) {
        botonTodos.addEventListener("click", () => {
            mostrarPersonajes(personajes);
        });
    }

    if (botonEstudiante) {
        botonEstudiante.addEventListener("click", () => {
            const filtrados = [];
            for (let i = 0; i < personajes.length; i++) {
                if (personajes[i].hogwartsStudent === true) {
                    filtrados.push(personajes[i]);
                }
            }
            mostrarPersonajes(filtrados);
        });
    }

    if (botonProfesor) {
        botonProfesor.addEventListener("click", () => {
            const filtrados = [];
            for (let i = 0; i < personajes.length; i++) {
                if (personajes[i].hogwartsStaff === true) {
                    filtrados.push(personajes[i]);
                }
            }
            mostrarPersonajes(filtrados);
        });
    }

    if (contenedor) cargar();

    function pintarPersonajesCasa(personajesMostrar, casa) {

        if (personajesMostrar.length === 0) {
            resultadoPersonajes.innerHTML = "<p>No se encontraron personajes de esta casa.</p>";
            return;
        }
        let clases 


        let html = `<h3 class="titulo-casa">Personajes de ${casa}</h3>
                    <div class="contenedor-personajes">`;

        personajesMostrar.forEach(p => {
        const nombre = p.name || "Sin nombre"; // Traduccion al español
        const especie = p.species === "human" ? "Humano" : p.species === "half-human" ? "Medio humano" :  // Traduccion al español
        p.species === "ghost" ? "Fantasma" : p.species === "half-giant" ? "Medio-gigante" : // Traduccion al español
        p.species === "werewolf" ? "Hombre-lobo" : p.species || "Desconocida"; // Traduccion al español
        const estado = p.alive ? "Vivo" : "Fallecido"; // Traduccion al español

        html += `
            <div class="tarjeta-personaje">
                <p>${nombre}</p>
                <p>Especie: ${especie}</p>
                <p>Estado: ${estado}</p>
            </div>
        `;
        });

        html += "</div>";
        resultadoPersonajes.innerHTML = html;
    }

    function cargarPersonajesCasa(casa) {

        if (!resultadoPersonajes) return;

        resultadoPersonajes.innerHTML = "<p>Cargando...</p>";

        fetch(ENDPOINT_HARRY, requestoptions)
            .then(response => {
                if (!response.ok) throw new Error("Error");
                return response.json();
            })
            .then(data => {
                const filtrados = [];
                for (let i = 0; i < data.length; i++) {
                    if (data[i].house && data[i].house.toLowerCase() === casa.toLowerCase()) {
                        filtrados.push(data[i]);
                    }
                }
                pintarPersonajesCasa(filtrados, casa);
            })
            .catch(error => {
                resultadoPersonajes.innerHTML = "Error al cargar";
            });
    }

    if (botonGryffindor) {
        botonGryffindor.addEventListener("click", () => cargarPersonajesCasa("Gryffindor"));
    }

    if (botonSlytherin) {
        botonSlytherin.addEventListener("click", () => cargarPersonajesCasa("Slytherin"));
    }

    if (botonRavenclaw) {
        botonRavenclaw.addEventListener("click", () => cargarPersonajesCasa("Ravenclaw"));
    }

    if (botonHufflepuff) {
        botonHufflepuff.addEventListener("click", () => cargarPersonajesCasa("Hufflepuff"));
    }

});