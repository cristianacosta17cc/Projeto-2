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
function loginUser() {
    let name = document.getElementById("username").value;

    if (name.trim() === "") {
        alert("Insere um nome");
        return;
    }

    let loginArea = document.getElementById("loginArea");

    loginArea.innerHTML = `
        <span style="color:white; margin-right:10px;">
            <i class="bi bi-person-circle"></i> ${name}
        </span>
        <button class="btn btn-outline-light btn-sm" onclick="logoutUser()">
            Logout
        </button>
    `;

     let modalEl = document.getElementById("loginModal");
    let modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.hide();
        setTimeout(() => {
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }, 300);
}

function logoutUser() {
    let loginArea = document.getElementById("loginArea");

    loginArea.innerHTML = `
        <button class="btn btn-outline-light btn-sm"
            data-bs-toggle="modal"
            data-bs-target="#loginModal">
            Login
        </button>
    `;
}

function login(event){

    event.preventDefault()

    let nome = document.getElementById("nome").value
    let senha = document.getElementById("senha").value

    if(nome !== "" && senha !== ""){

        // guardar sessão
        localStorage.setItem("logado", "true")

        // ir para o dashboard
        window.location.href = "html/dashboard.html"

    }else{

        alert("Preenche os campos")

    }

}