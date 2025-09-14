let amigos = [];

function adicionarAmigo() {
    let amigo = document.getElementById("amigo").value;
    if (amigo) {
        amigos.push(amigo);
        document.getElementById("listaAmigos").innerHTML = amigos.join(", ");
        document.getElementById("amigo").value = ""; // limpa campo
    } else {
        alert("Por favor, insira um nome."); // mensagem ajustada
    }
}

function exibirAmigos() {
    // 1. Obter o elemento da lista
    let lista = document.getElementById("listaAmigos");

    // 2. Limpar a lista existente
    lista.innerHTML = "";

    // 3. Percorrer o array de amigos
    for (let i = 0; i < amigos.length; i++) {
        // 4. Criar um novo elemento <li>
        let item = document.createElement("li");
        item.textContent = amigos[i];

        // 5. Adicionar o <li> na lista
        lista.appendChild(item);
    }
}

function sortearAmigo() {
    // 1. Validar se há amigos disponíveis
    if (amigos.length === 0) {
        alert("A lista de amigos está vazia. Adicione um nome primeiro!");
        return;
    }

    // 2. Gerar índice aleatório
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obter o nome sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // 4. Mostrar resultado no HTML
    document.getElementById("resultado").innerHTML = "Amigo sorteado: " + amigoSorteado;
}

function reiniciarJogo() {
    // 1. Zerar o array
    amigos = [];

    // 2. Limpar a lista exibida
    document.getElementById("listaAmigos").innerHTML = "";

    // 3. Limpar o resultado do sorteio
    document.getElementById("resultado").innerHTML = "";

    // 4. (Opcional) Limpar o campo de entrada
    document.getElementById("amigo").value = "";
}
