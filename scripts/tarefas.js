document.addEventListener("DOMContentLoaded", () => {
    const tituloInput = document.getElementById("titulo");
    const descricaoInput = document.getElementById("descricao");
    const statusInput = document.getElementById("status");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const listaTarefas = document.getElementById("listaTarefas");
    const totalTasksBadge = document.getElementById("totalTasksBadge");

    let tarefas = JSON.parse(localStorage.getItem("tasks")) || [];

    function getStatusBadge(status) {
        if (status === "todo") {
            return `<span class="status-badge status-todo">To-Do</span>`;
        }

        if (status === "doing") {
            return `<span class="status-badge status-doing">Doing</span>`;
        }

        return `<span class="status-badge status-done">Done</span>`;
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tarefas));
    }

    function updateTotalBadge() {
        if (totalTasksBadge) {
            totalTasksBadge.textContent = `Total: ${tarefas.length}`;
        }
    }

    function clearForm() {
        if (tituloInput) tituloInput.value = "";
        if (descricaoInput) descricaoInput.value = "";
        if (statusInput) statusInput.value = "todo";
    }

    function renderEmptyState() {
        if (!listaTarefas) return;

        listaTarefas.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-4">
                    Ainda não existem tarefas adicionadas.
                </td>
            </tr>
        `;
    }

    function deleteTask(id) {
        const confirmDelete = confirm("Tens a certeza que queres remover esta tarefa?");
        if (!confirmDelete) return;

        tarefas = tarefas.filter(tarefa => tarefa.id !== id);
        saveTasks();
        renderTasks();
    }

    function renderTasks() {
        if (!listaTarefas) return;

        listaTarefas.innerHTML = "";

        if (tarefas.length === 0) {
            renderEmptyState();
            updateTotalBadge();
            return;
        }

        tarefas.forEach((tarefa) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${tarefa.titulo}</td>
                <td>${tarefa.descricao || "-"}</td>
                <td>${getStatusBadge(tarefa.estado)}</td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-danger delete-task-btn" data-id="${tarefa.id}">
                        Remover
                    </button>
                </td>
            `;

            listaTarefas.appendChild(row);
        });

        const deleteButtons = document.querySelectorAll(".delete-task-btn");

        deleteButtons.forEach(button => {
            button.addEventListener("click", () => {
                const taskId = Number(button.dataset.id);
                deleteTask(taskId);
            });
        });

        updateTotalBadge();
    }

    function addTask() {
        if (!tituloInput || !descricaoInput || !statusInput) return;

        const titulo = tituloInput.value.trim();
        const descricao = descricaoInput.value.trim();
        const estado = statusInput.value;

        if (titulo === "") {
            alert("O título da tarefa é obrigatório.");
            tituloInput.focus();
            return;
        }

        const novaTarefa = {
            id: Date.now(),
            titulo: titulo,
            descricao: descricao,
            estado: estado
        };

        tarefas.push(novaTarefa);
        saveTasks();
        renderTasks();
        clearForm();
    }

    if (addTaskBtn) {
        addTaskBtn.addEventListener("click", addTask);
    }

    renderTasks();
});