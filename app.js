// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombreAmigos = [];

function agregarAmigo() {
const inputNombre = document.querySelector("#amigo");
if (inputNombre === null || inputNombre.value.trim() === "") {
    alert("Por favor, ingresa un nombre.");
    return;
}
const nombre = inputNombre.value.trim();
    if (nombre) {
        nombreAmigos.push(nombre);
        inputNombre.value = ""; // Limpia el input
        console.log(nombreAmigos); // Muestra la lista en consola
    }
//});

mostrarListaAmigos();
}

function mostrarListaAmigos() {
    const listaAmigos = document.querySelector("#listaAmigos");
    listaAmigos.innerHTML = ""; // Limpia la lista actual

    nombreAmigos.forEach(function(nombre) {
        const li = document.createElement("li");
        li.textContent = nombre;
        listaAmigos.appendChild(li);
    });
}
function sortearAmigo() {
  
  realizarSorteo(nombreAmigos);
}
function realizarSorteo(amigos) {

  if (amigos.length < 2) {
    alert("Por favor, agrega al menos dos amigos para realizar el sorteo.");
    return;
  }
  const indices = Array.from(Array(amigos.length).keys());
  const amigosSorteados = [];

  while (indices.length > 0) {
    const randomIndex = Math.floor(Math.random() * indices.length);
    const amigoIndex = indices.splice(randomIndex, 1)[0];
    amigosSorteados.push(amigos[amigoIndex]);
  }
  amigosSorteados;
  const parejaSeleccionada = ` el amigo seleccionado es: ${amigosSorteados[0]} `;
  console.log(parejaSeleccionada);
  alert(parejaSeleccionada);
  
}

  // No debes modificar el código que se encuentra debajo de este comentario.
