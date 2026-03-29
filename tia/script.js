function abrirCardapio() {
    document.getElementById("bemvindo").style.display = "none";
    document.getElementById("cardapio").style.display = "flex";
}

function voltarInicio() {
    document.getElementById("cardapio").style.display = "none";
    document.getElementById("bemvindo").style.display = "flex";
}

function addItem(nome, preco) {
    alert(nome + " adicionado ao carrinho!");
}
