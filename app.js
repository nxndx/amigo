// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombreAmigos = 
let agregarAmigo = []
let sortearAmigo = []
function asignarTexto(elemento, texto) {
    elementohtml = document.querySelector(elemento);
    elementohtml.innerText = texto;

function sortearAmigo(amigos) {
  if (amigos.length === 0) {
    return;
  }

  const indices = Array.from(Array(amigos.length).keys());
  const amigosSorteados = [];

  while (indices.length > 0) {
    const randomIndex = Math.floor(Math.random() * indices.length);
    const amigoIndex = indices.splice(randomIndex, 1)[0];
    amigosSorteados.push(amigos[amigoIndex]);
  }

  // No debes modificar el código que se encuentra debajo de este comentario.


asignarTexto("h1", "Bienvenido a mi juego");
asignarTexto("p", `Indica los nombres de tus amigos.`);