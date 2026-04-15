/*metodo MAP
const nums = [1,2,3,4,5]

let resultado = nums.map(function(valor){
    return valor * 2
})
console.log(resultado)
*/

/*
const produtos = [
    {nome: 'banana',preco: 3}
    {nome: 'berinjela',preco: 2}
    {nome: 'laranja',preco: 4}
]
const produtosDesconto = produtos.map(function(produto){
    return{
        nome: produto.nome,
        preco: produto.preco * 0.10
    }
})
console.log(produtos)
console.log(produtosDesconto)
*/

/*filter - filtra valores

let numeros = [8,4,7,6,20]
let pares = numeros.filter(n => n % 2 === 0)
console.log(pares)

let numbers = [10,20,80,6,9,7]
let maior = numbers.filter(n => n > 20)
console.log(maior)

*/

/* includes

let cores = ['rosa','vermelhor']
console.log(cores.includes('verde'))
*/

/*some()
let valores = [2,58,100,56,2,6,8]
let temImpar = numeros.some(n => n % 2 !== 0)
console.log(temImpar)

/*every
let todosPares = numeros.every(n=>n % 2 !== 0)
console.log(todosPares)*/

let alunos = [
    {nome: "Ana", nota: 8},
    {nome: "João", nota: 5},
    {nome: "Carlos", note: 7}
];

let reprovar = alunos.some(n => n.nota < 5)
console.log(reprovar)

let  passaram = alunos.every(n => n.nota > 5)
console.log(passaram)
