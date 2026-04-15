let filmes = ['Carros', 'Avatar', 'Aviões', 'Monstros S.A', 'Toy Story']

filmes.forEach((filme) =>{
    console.log(filmes)
})

filmes.push('O espetacular Homem-Aranha')
console.log(filmes)

filmes.pop()
console.log(filmes)

filmes.unshift('Castelo Infinito')
console.log(filmes) 

filmes.shift()
console.log(filmes)

filmes.splice(1,1)
console.log(filmes)

filmes.splice(2,0,'Jumanji')
console.log(filmes)

