// 1. Localizar elementos
const titulo = document.getElementById("titulo");
const parrafosTag = document.getElementsByTagName("p");
const parrafosClass = document.getElementsByClassName("parrafo");
const primerDiv = document.querySelector("#contenedor");
const todosParrafos = document.querySelectorAll(".parrafo");

console.log("getElementById:", titulo);
console.log("getElementsByTagName:", parrafosTag);
console.log("getElementsByClassName:", parrafosClass);
console.log("querySelector:", primerDiv);
console.log("querySelectorAll:", todosParrafos);

// 2. Trabajar con listas de elementos
const arrayParrafos = Array.from(parrafosClass);
arrayParrafos.forEach(p => console.log("Párrafo:", p.textContent));

// 3. Responder a acciones del usuario
primerDiv.addEventListener("click", () => {
  alert("¡Hola usuario!");
  console.log("Ancho del div:", primerDiv.offsetWidth);
});

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("input", () => {
  if (passwordInput.value.length >= 8) {
    console.log("Password válido");
  } else {
    console.log("Password demasiado corto");
  }
});

// 4. Procesar formulario con FormData
const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(formulario);
  const objeto = Object.fromEntries(datos.entries());
  console.log("Datos del formulario:", objeto);
});

// 5. Crear y agregar elementos nuevos
const nuevoTitulo = document.createElement("h3");
nuevoTitulo.textContent = "Soy un título dinámico";
nuevoTitulo.classList.add("resaltado", "subrayado");
document.getElementById("contenedorTitulo").appendChild(nuevoTitulo);

const nuevaImagen = document.createElement("img");
nuevaImagen.src = "https://placehold.net/1-800x600.png";
nuevaImagen.alt = "Imagen de prueba";
nuevaImagen.width = 150;
document.getElementById("contenedorImagen").appendChild(nuevaImagen);

// 6. Modificar clases y estilos
titulo.classList.add("resaltado");
setTimeout(() => {
  titulo.classList.remove("resaltado");
  titulo.style.color = "blue";
  titulo.style.fontSize = "24px";
}, 2000);

// 7. Eliminar elementos del DOM
const paraEliminar = document.getElementById("paraEliminar");
paraEliminar.remove();