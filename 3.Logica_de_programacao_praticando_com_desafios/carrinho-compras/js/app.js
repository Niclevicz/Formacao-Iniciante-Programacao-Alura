let totalGeral;
limpar();

function adicionar() {
    // recuperar nome do produto, quantidade e valore;
    let produto = document.getElementById("produto").value;
    let quantidade = document.getElementById("quantidade").value;

    // verificar se o produto selecionado é válido
    if(!produto || produto.trim() === "") {
        alert("Selecionar um produto válido.");
        return;
    }

    // verificar se a quantidade inserida é válida
    if(isNaN(quantidade) || quantidade <=0){
    alert("Insira uma quantidade válida");
    return;
    }

    let nomeProduto = produto.split("-")[0];
    let valorUnidade = parseFloat(produto.split("R$")[1]);
    
    // calcular o preço, o nosso subtotal; 
    let preco = quantidade * valorUnidade;

    // adicionar no carrinho;
    let carrinho = document.getElementById("lista-produtos");
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;

    // atualizar o valor total;
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$ ${totalGeral}`;
    document.getElementById("quantidade").value = 0;
}

function limpar() {
    totalGeral = 0;
    document.getElementById("lista-produtos").innerHTML = "";
    document.getElementById("valor-total").textContent = "R$ 0";
}

