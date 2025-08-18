let listaAmigos = [];
let limiteLista = listaAmigos.length;

// responsável por adicionar os nomes na lista de amigos
function adicionarAmigo(){
    let adicionar = document.querySelector('input');
    if(adicionar.value == ''){
        alert("Por favor, insira um nome");
    }
    else{
        adicionar = document.querySelector('input').value;
        listaAmigos.push(adicionar)
        atualizarLista();
        limparInput();
    }
}

// responsável por mostrar a lista de amigos na tela.
function atualizarLista(){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; // limpa a lista antes de atualizar

    for (let i = 0; i < listaAmigos.length; i++) {
        let li = document.createElement("li"); // cria um <li>
        li.textContent = listaAmigos[i];      // coloca o nome dentro do <li>
        lista.appendChild(li);                // adiciona o <li> na <ul>
    }
}


// responsável por sortear os nomes dentro da lista e mostrar o escolhido na tela
function sortearAmigo(){
    if(listaAmigos.length === 0){
        alert("Adicione um nome para fazer o sorteio")
    }
    else{
        let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
        let amigoEscolhido = listaAmigos[indiceAleatorio];
        let mostrarEscolhido = document.getElementById('resultado');
        mostrarEscolhido.innerHTML = amigoEscolhido;
    }
}

// Limpa o texto dentro do input
function limparInput(){
    adicionar = document.querySelector('input');
    adicionar.value = '';
}

// Reinicia o jogo , limpando a lista e a tela
function reiniciarJogo(){
    listaAmigos = [];
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
}

