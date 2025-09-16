const parrafo = document.querySelector(".parrafo");
const botonEstilo = document.querySelector("#btn-estilo");

botonEstilo.addEventListener("click", () => {
  parrafo.classList.toggle("resaltado");
});