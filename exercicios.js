//  Exercício 01
const nomes = ["Arthur", "Julia", "Gabriel", "Diego"];

nomes.forEach(nome => console.log(`Nome: ${nome}`));

//  Exercício 02
const numeros = [5, 4, 7, 8];

numeros.forEach(num => console.log(num * 2));

//  Exercício 03
const dados = [1, 2, 3, 4, 5];

const quadrados = dados.map(num => num ** 2);
console.log(quadrados); 

//  Exercício 04
const alunos = ["Arthur", "Maria", "Julia"];

const alunosObjetos = alunos.map(nome => ({ nome, ativo: true }));
console.log(alunosObjetos);

//  Exercício 05
const numero = [10, 15, 20, 25, 30];

const maioresQue20 = numero.filter(num => num > 20);
console.log(maioresQue20); 

//  Exercício 06
const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: true },
  { id: 2, titulo: "Praticar React", concluida: false },
  { id: 3, titulo: "Fazer exercícios", concluida: true }
];

const concluidas = tarefas.filter(tarefa => tarefa.concluida);
console.log(concluidas);

//  Exercício 07
const valores = [10, 20, 30, 40];

const total = valores.reduce((acumulador, atual) => acumulador + atual, 0);
console.log(total); 

//  Exercício 08
const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const contagem = frutas.reduce((acc, fruta) => {
  acc[fruta] = (acc[fruta] || 0) + 1;
  return acc;
}, {});

console.log(contagem);

//  Exercício 09
const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 }
];

const nomesCaros = produtos
  .filter(p => p.preco > 100)
  .map(p => p.nome);

console.log(nomesCaros);

/*  Exercício 10
a) Renderizar uma lista na tela: Método: map. Porque o React precisa de um novo array de elementos JSX transformados a partir dos dados originais.

b) Somar total do carrinho: Método:	reduce.	Porque você quer transformar um array de vários itens em um único valor (o total).

c) Exibir apenas itens ativos: Método: filter.	Porque você quer gerar um subconjunto do array original, removendo os que não atendem ao critério.

d) Apenas executar um log: Método:	forEach.	Porque não há necessidade de retornar um novo array; você quer apenas iterar e causar um "efeito colateral".
