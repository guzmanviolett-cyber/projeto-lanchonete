const produtosDiv = document.getElementById("produtos");
const carrinhoUl = document.getElementById("carrinho");

let carinho = [];

async function carregarProdutos() {
    const resposta = await fetch("http://localhost:3000/produtos");

    const produtos = await resposta.json();

    produtos.array.forEach(produto => {
        produtosDiv.innerHTML += `
        <div class="card">
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco}</p>
        <button onclick="adicionarCarrinho(
        '${produto.nome}',
        ${produto.preco}
        )">
            Adicionar
        </button>
        </div>
        `;
    });
}
function adicionarCarrinho(nome, preco){
    carrinhoUl.push({
        nome,
        preco
    });

    atualizarCarrinho();
}
function atualizarCarrinho(){
    carrinhoUl.innerHTML = "";
    carinho.forEach(item => {
        carrinhoUl.innerHTML += `
        <li>
            ${item.nome} -R$ ${item.preco}
        </li>   
        ;`
    });
}

async function finalizarPedido() {
    const total = carrinhoUl.reduce((acc,item) => {
        return acc + item.preço;
    },0);

    const pedido = {
        cliente: "Helen",
        itens: carinho.map(item => item.nome),
        total
    };

    const resposta = await fetch(
        "http://localhost:3000/pedidos",
        {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(pedido)
        }
    );

    const dados = await resposta.json();
    alert(dados.mensagem);

    carrinho = [];

    atualizarCarrinho();
}

carregarProdutos();