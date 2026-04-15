const filmes = [
    { titulo: "2001 - Uma Odisseia no Espaço", duracao: 149, genero: "Ficção Científica", nota: 8.3 },
    { titulo: "Piratas do Caribe", duracao: 137, genero: "Fantasia", nota: 6.5 },
    { titulo: "Pokémon: O Retorno de Mewtwo", duracao: 60, genero: "Animação", nota: 6.4 },
    { titulo: "Ponyo", duracao: 101, genero: "Animação", nota: 7.6},
    { titulo: "Como Treinar o Seu Dragão", duracao: 101, genero: "Animação", nota: 8.1 },
    { titulo: "Armageddon", duracao: 90, genero: "Ficção Científica", nota: 6.7 }
];
/*titulos*/
const titulos = filmes.map(filme => filme.titulo)
console.log("Títulos: ", titulos);
/*Duração maior que 2 horas*/
const filmesLongos = filmes.filter(filme => filme.duracao > 120)
console.log("Filmes > 120:", filmesLongos) 
/*soma total de duração*/
const tempoTotal = filmes.reduce((acc, filme)=> acc + filme.duracao, 0);
console.log("Duraçaõ total do catálogo: ", tempoTotal," minutos" )
/*buscar nota maior que 9*/
const notaMaior = filmes.find(filme => filme.nota >= 9)
console.log("O filme com nota acima de 9 é: ",notaMaior)
/*verificação de qualidade*/
const temNota_baixa = filmes.some(filme => filme.nota < 5)
console.log("tem filme com nota menor que 5: ", temNota_baixa)
const notaAcima = filmes.every(filme => filme.nota >= 6 )
console.log("Todos os filmes tem nota acima de 6: ",notaAcima)
/*ordenar da maior para a menor nota*/
const ordemNota = filmes.sort((a, b) => b.nota - a.nota);
console.log(ordemNota);
/*remover um filme e adicionar outro no lugar*/
filmes.splice(1, 1 ,{ titulo:"Brilho Eterno de uma Mente sem Lembranças", duracao: 90, genero: "Drama", nota:8.3 });
console.log("Lista após atualização: ",filmes);
/*Desafio Extra*/

const generoAlvo = "Animação";

const mediaFinal = filmes
    .filter(filme => filme.genero === generoAlvo) 
    .reduce((acumulador, filme, index, array) => { 
        acumulador += filme.nota;
        
        
        if (index === array.length - 1) {
            return acumulador / array.length;
        }
        
        return acumulador;
    }, 0);

console.log(`A média de ${generoAlvo} é: ${mediaFinal.toFixed(1)}`);

