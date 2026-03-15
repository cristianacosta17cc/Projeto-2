function logoutUser() {
            localStorage.removeItem("logado");
            localStorage.removeItem("utilizador");
            window.location.href = "../index.html";
        }

        const utilizador = localStorage.getItem("utilizador");
        if (utilizador) {
            document.getElementById("nomeUtilizador").textContent = utilizador;
        }

        function atualizarResumo() {
            const todo = document.querySelectorAll("#todoList .task-card").length;
            const doing = document.querySelectorAll("#doingList .task-card").length;
            const done = document.querySelectorAll("#doneList .task-card").length;
            const total = todo + doing + done;

            document.getElementById("todoCount").textContent = todo;
            document.getElementById("doingCount").textContent = doing;
            document.getElementById("doneCount").textContent = done;
            document.getElementById("totalCount").textContent = total;
        }

        atualizarResumo();