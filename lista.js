const produtos = [
    {id: 1, nome:'Mouse', preco: 60, estoque: 20},
    {id: 2, nome:'Fone Gamer', preco: 140,estoque: 30},
    {id: 3, nome:'Teclado', preco: 120, estoque: 6},
    {id: 4, nome:'Monitor', preco: 500, estoque: 56},
    {id: 5, nome:'SSD Sata', preco: 600, estoque: 42}
];

produtos.push({id: 6, nome:'Mouse pad', preco: 20, estoque: 10})

function buscarPorNome(nome){
    const resultado = produtos.filter(p =>
        p.nome.toLowerCase().includes(nome.toLowerCase()))
}

function atualizar(id, dados){

    const produto = produtos.find(p => p.id === id);

    // CORRETO: se NÃO existir
    if(!produto){
        console.log("Produto não encontrado!");
        return;
    }

    if(dados.preco != null && dados.preco < 0){
        console.log("Preço não pode ser negativo");
        return;
    }

    Object.assign(produto, dados);
}
function remover(id){

    const tamanhoAntes = produtos.length;

    const novosProdutos = produtos.filter(p => p.id !== id);

    if(novosProdutos.length === tamanhoAntes){
        console.log("Produto não encontrado!");
        return;
    }

    produtos.length = 0; // limpa o array
    produtos.push(...novosProdutos);

    console.log("Produto removido!");
}
console.table(produtos);


