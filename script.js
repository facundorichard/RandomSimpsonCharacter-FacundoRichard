const imageUrl = "https://cdn.thesimpsonsapi.com/500";
const API_URL = "https://thesimpsonsapi.com/api/characters";

const spinner = document.getElementById("spinner");
const galeria = document.getElementById("galeria");
const boton = document.getElementById("recargar");

/**
 * fetch a character from the simpsons api
 * @param {number} id - character id
 * @returns {Promise<Object>} - character data
 */
const fetchCharacters = async (url, id) => {
  const response = await fetch(`${url}/${id}`);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  const data = await response.json();
  return data;
};

/**
 * Devuelve un número aleatorio entre 1 y 1182
 */
const randomId = () => Math.floor(Math.random() * 1182) + 1;

/**
 * Carga 6 personajes aleatorios
 */
const cargarPersonajes = async () => {
  galeria.innerHTML = "";
  spinner.classList.remove("oculto");

  try {
    const promises = [];
    for (let i = 0; i < 6; i++) {
      const id = randomId();
      promises.push(fetchCharacters(API_URL, id));
    }

    const personajes = await Promise.all(promises);

    personajes.forEach(personaje => {
      const div = document.createElement("div");
      div.className = "cuadro";
      div.innerHTML = `
        <img src="${imageUrl}${personaje.portrait_path}" alt="${personaje.name}">
        <h2>${personaje.name}</h2>
        <p>Edad: ${personaje.age || 'Desconocida'}</p>
      `;
      galeria.appendChild(div);
    });
  } catch (error) {
    console.error("Error al cargar personajes:", error);
    galeria.innerHTML = "<p>Error al cargar los personajes 😢</p>";
  } finally {
    spinner.classList.add("oculto");
  }
};

boton.addEventListener("click", cargarPersonajes);

// Cargar al inicio
cargarPersonajes();
