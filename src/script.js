const contadorElemento = document.querySelector("#contador");

const addButton = document.querySelector(".add-btn");
const removeButton = document.querySelector(".rmv-btn");
const resetButton = document.querySelector(".reset-btn");
const saveButton = document.querySelector(".save-btn");
const loadButton = document.querySelector(".load-btn");

addButton.addEventListener("click", aumentarContador);

let contador = 0;

function atualizarContador() {
    contadorElemento.innerHTML = contador;
}

function aumentarContador() {
    contador++;
    atualizarContador();
}

removeButton.addEventListener("click", diminuirContador);

function diminuirContador() {
    contador--;
    atualizarContador();
}

resetButton.addEventListener("click", resetarContador);

function resetarContador() {
    contador = 0;
    atualizarContador();
}

saveButton.addEventListener("click", salvarContador);

function salvarContador() {
    localStorage.setItem("contador", contador);
}

loadButton.addEventListener("click", carregarContador);

function carregarContador () {
    let itemSalvo = localstorage.getItem("contador");
    if (itemSalvo !== null) {
        contador = Number(itemSalvo);
    }
    atualizarContador();
}