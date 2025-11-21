let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("input");
let dados = [];

window.addEventListener("DOMContentLoaded", async () => {
    let resposta = await fetch('data.json');
    dados = await resposta.json();
    renderizarCards(dados);
});

function iniciarBusca() {
    let termoBusca = inputBusca.value.toLowerCase();
    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards anteriores
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba
        mais</a>
        `
        cardContainer.appendChild(article);
    }
}
