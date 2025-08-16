let listaAmigos = [];

// responsável por adicionar os nomes na lista de amigos
function adicionarAmigo(){
    let adicionar = document.querySelector('input');
    if(adicionar.value == ''){
        alert("Por favor, insira um nome");
    }
    else{
        adicionar = document.querySelector('input').value;
        listaAmigos.push(adicionar)
        limparInput();
    }
}

// responsável por sortear os nomes dentro da lista
function sortearAmigo(){
    
}

// responsável por atualizar a lista de amigos
function AtualizarAmigo(){

}


function limparInput(){
    adicionar = document.querySelector('input');
    adicionar.value = '';
}