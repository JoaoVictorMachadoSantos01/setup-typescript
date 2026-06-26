const app = document.querySelector<HTMLDivElement>('#app')!;

async function carregarProdutos() {
  const resposta = await fetch('http://localhost:3000/produtos');
  const produtos = await resposta.json();

  app.innerHTML = '<h1>Produtos</h1>';
  for (const produto of produtos) {
    app.innerHTML += `<p>${produto.nome} - R$ ${produto.preco}</p>`;
  }
}

carregarProdutos();