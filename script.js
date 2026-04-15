let filmes = ['Interestelar', 'Duna', '300', 'Avatar', 'Pokemon']

function atualizarLista(){
    let ul = document.getElementById("lista")
    ul.innerText = ""

    filmes.forEach((filme)=>{
        let li = document.createElement("li")
        li.innerHTML = `${filme}`
        ul.appendChild(li)
    })
}

function adicionarFilme(){
    let input = document.getElementById("filmeInput")
    if(input.value !== ""){
        filmes.push(input.value)
        input.value = ""
        atualizarLista()
    }
}

function removerUltimo(){
    filmes.pop()
    atualizarLista()
}

function adicionarInicio(){
    filmes.unshift('Vingadores')
    atualizarLista()
}

function removerInicio(){
    filmes.shift()
    atualizarLista()
}

function removerPosicao(){
    filmes.splice(1,1)
    atualizarLista()
}

function adicionarPosicao(){
    filmes.splice(1,0,'Bananas Assasinas')
    atualizarLista()
}

atualizarLista()