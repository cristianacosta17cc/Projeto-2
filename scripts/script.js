function adicionarTarefa() {
    // obtem os valores dos inputs
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const status = document.getElementById("status").value;

    if (titulo === "" || descricao === "") {
        alert("Por favor, preencha título e descrição!");
        return;
    }

    // Obtem a tabela pelo ID
    const tabela = document.getElementById("tabelaTarefas").getElementsByTagName('tbody')[0];

    // Cria uma nova linha
    const novaLinha = tabela.insertRow();

    // Cria as células
    const celulaTarefa = novaLinha.insertCell(0);
    const celulaDescricao = novaLinha.insertCell(1);
    const celulaStatus = novaLinha.insertCell(2);
    const celulaAcoes = novaLinha.insertCell(3);

    // // Adiciona conteúdo às células conteudo estatico
    // celulaTarefa.textContent = "Nova Tarefa";
    // celulaDescricao.textContent = "Descrição da tarefa";
    // celulaStatus.textContent = "Pendente";

    // conteudo dinamico de acordo com inputs
    celulaTarefa.textContent = titulo;
    celulaDescricao.textContent = descricao;
    celulaStatus.textContent = status;

    // Adiciona botão de remover
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.className = "btn btn-danger btn-sm";
    botaoRemover.onclick = function () {
        tabela.deleteRow(novaLinha.rowIndex - 1); // Ajusta índice por causa do thead
    };
    celulaAcoes.appendChild(botaoRemover);
}
//LOGIN


