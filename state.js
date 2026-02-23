const itens = [
    {nome: 'Café com leite', preco: 10, quantidade: 2},
    {nome: 'Leite', preco: 5, quantidade: 1},
    {nome: 'Ovo', preco: 2, quantidade: 1},
];

const totalCarrinho = itens.reduce((total,item) => {
    return total + (item.preco * item.quantidade);
}, 0);

console.log(itens);
