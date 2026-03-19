async function adicionarTarefa() {
  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const status = document.getElementById("status").value;

  if (titulo === "" || descricao === "") {
    alert("Por favor, preencha título e descrição!");
    return;
  }

  // 2. ADICIONAR A CHAVE 'action' AQUI
  const dadosTarefa = {
    action: "add", // <--- Importante para o seu switch no PHP
    titulo: titulo,
    descricao: descricao,
    estado: status,
  };

  try {
    const resposta = await fetch("../api/tarefas.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dadosTarefa),
    });

    const resultado = await resposta.json();

    if (resultado.success) {
      // Lógica de adicionar à tabela que já criámos...
      const tabela = document.querySelector("#tabelaTarefas tbody");
      const novaLinha = tabela.insertRow();

      novaLinha.innerHTML = `
                <td>${titulo}</td>
                <td>${descricao}</td>
                <td><span class="badge bg-info">${status}</span></td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="eliminarTarefa(${resultado.id}, this.closest('tr'))">
                        <i class="bi bi-trash"></i> Remover
                    </button>
                </td>
            `;

      // Limpar inputs
      document.getElementById("titulo").value = "";
      document.getElementById("descricao").value = "";
      carregarLista();
    } else {
      alert("Erro: " + resultado.error);
    }
  } catch (erro) {
    console.error("Erro:", erro);
  }
  carregarLista();
}
async function carregarLista() {
  try {
    const resposta = await fetch("../api/tarefas.php", {
      method: "GET",
    });

    const dados = await resposta.json();

    // 1. Seleciona o corpo da tabela (tbody)
    const tbody = document.querySelector("#tabelaTarefas tbody");

    // 2. Limpa o conteúdo anterior da tabela para não duplicar
    tbody.innerHTML = "";

    // 3. Itera sobre os dados e cria as linhas
    dados.forEach((tarefa) => {
      const linha = document.createElement("tr");

      linha.innerHTML = `
    <td>${tarefa.idTarefa}</td>
    <td>${tarefa.descricao}</td>
    <td>
      <span class="badge bg-primary">${tarefa.estado}</span>
    </td>
    <td class="text-end">
      <button class="btn btn-sm btn-danger" onclick="eliminarTarefa(${tarefa.idTarefa})">
        <i class="bi bi-trash"></i> Remover
      </button>
    </td>
  `;

      tbody.appendChild(linha);
    });

    // Opcional: Se ainda quiser limpar a div de parágrafos
    document.getElementById("listaTarefas").innerHTML = "";
  } catch (erro) {
    console.error("Erro ao carregar a lista:", erro);
  }
}

async function eliminarTarefa(id) {
  // 1. Confirmação para evitar apagar por acidente
  if (!confirm("Tem a certeza que deseja eliminar esta tarefa?")) {
    return;
  }

  // 2. Prepara os dados exatamente como o seu switch no PHP espera
  const dadosParaApagar = {
    action: "delete",
    method: "POST",
    id: id,
  };

  try {
    const resposta = await fetch("../api/tarefas.php", {
      action: "delete",
      method: "POST",
      id: id,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dadosParaApagar),
    });

    const resultado = await resposta.json();

    if (resultado.success) {
      // 3. Se apagou na BD, recarregamos a tabela para atualizar a vista
      carregarLista();
    } else {
      alert(
        "Erro ao eliminar da base de dados: " +
        (resultado.error || "Erro desconhecido"),
      );
    }
  } catch (erro) {
    console.error("Erro na comunicação:", erro);
    alert("Erro ao ligar ao servidor.");
  }
}

// Executa a função ao carregar a página
carregarLista();
