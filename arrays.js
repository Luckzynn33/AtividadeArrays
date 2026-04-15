// criar arrays no js
let names = ["Fulano", "Ciclano","Beltrano"]
console.log(names)
//tamanho
console.log(`Tamanho do array: ${names.length}`)
//indice
console.log(`Indice ${names[0]}`)

for(let contador=0;contador < names.length; contador++){
    let mensagem = `Boas vindas ${names[contador]}`
    console.log(mensagem)
}


const cores = ['amarelo','vermelho','rosa']
cores.forEach((cores)=>{
    console.log(cores)
})
//adiciona elemento no final da lista
cores.push('Azul')
cores.log(cores)
//remove o ultimo elemento da lista
cores.pop()
console.log(cores)
//remove primeiro elemento do array
cores.shift()
console.log(cores)
//adiciona um elemento no inicio do array
cores.unshift('roxo')
console.log(cores)
//remove na posição desejada "vermelho" (indice 1)
cores.splice(1, 1)
console.log(cores)