const body = document.querySelector("body")
const button = document.querySelector("button")

button.addEventListener("click", trocarTema)

function trocarTema() {
    body.classList.toggle("tema-escuro")

    if (body.classList.contains("tema-escuro")) {
    button.innerText = "tema claro"
    } else {
    button.innerText = "tema escuro"
    }
}
