const precoEmReais = [10, 20, 30];

const precoEmDolares = precoEmReais.map(preco => preco * 5);
console.log(precoEmDolares);


const precoEmRublos = precoEmReais.map(preco => preco * 14.85)
console.log(precoEmRublos);


const  temperaturaEmCelsius = [10, 20, 30];
const temperaturaEmFarenheit = temperaturaEmCelsius.map(temperatura => temperatura * 1.8 + 32);
console.log(temperaturaEmFarenheit);