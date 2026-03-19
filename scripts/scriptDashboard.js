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







console.log("dashboard.js carregado");

if (localStorage.getItem("logado") !== "true") {
    window.location.href = "../index.html";
}

const userEmailElement = document.getElementById("userEmail");
const savedEmail = localStorage.getItem("userEmail");

if (userEmailElement && savedEmail) {
    userEmailElement.textContent = savedEmail;
}

function logoutDashboard() {
    localStorage.removeItem("logado");
    localStorage.removeItem("userEmail");
    window.location.href = "../index.html";
}

const callsData = [
    {
        cliente: "Cátia Lopes",
        numero: "919 201 808",
        tipo: "inbound",
        estado: "Atendida",
        espera: 33,
        duracao: 280,
        agente: "Rita",
        data: "2026-03-17 15:30",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Vasco Duarte",
        numero: "918 607 390",
        tipo: "inbound",
        estado: "Em espera",
        espera: 75,
        duracao: 0,
        agente: "Daniel",
        data: "2026-03-17 15:50",
        satisfacao: 0,
        retorno: true
    },
    {
        cliente: "Ana Martins",
        numero: "912 345 678",
        tipo: "inbound",
        estado: "Atendida",
        espera: 35,
        duracao: 260,
        agente: "Sofia",
        data: "2026-03-17 09:10",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Carlos Silva",
        numero: "913 221 111",
        tipo: "outbound",
        estado: "Resolvida",
        espera: 10,
        duracao: 320,
        agente: "Miguel",
        data: "2026-03-17 09:35",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Joana Costa",
        numero: "914 555 890",
        tipo: "inbound",
        estado: "Perdida",
        espera: 90,
        duracao: 0,
        agente: "Sofia",
        data: "2026-03-17 10:00",
        satisfacao: 0,
        retorno: true
    },

    {
        cliente: "Ana Martins",
        numero: "912 345 678",
        tipo: "inbound",
        estado: "Atendida",
        espera: 35,
        duracao: 260,
        agente: "Sofia",
        data: "2026-03-17 09:10",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Carlos Silva",
        numero: "913 221 111",
        tipo: "outbound",
        estado: "Resolvida",
        espera: 10,
        duracao: 320,
        agente: "Miguel",
        data: "2026-03-17 09:35",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Joana Costa",
        numero: "914 555 890",
        tipo: "inbound",
        estado: "Perdida",
        espera: 90,
        duracao: 0,
        agente: "Sofia",
        data: "2026-03-17 10:00",
        satisfacao: 0,
        retorno: true
    },
    {
        cliente: "Pedro Rocha",
        numero: "916 876 342",
        tipo: "inbound",
        estado: "Atendida",
        espera: 42,
        duracao: 210,
        agente: "Beatriz",
        data: "2026-03-17 10:20",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Inês Lopes",
        numero: "918 456 777",
        tipo: "outbound",
        estado: "Resolvida",
        espera: 12,
        duracao: 180,
        agente: "Miguel",
        data: "2026-03-17 10:45",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Ricardo Almeida",
        numero: "919 888 333",
        tipo: "inbound",
        estado: "Em espera",
        espera: 70,
        duracao: 0,
        agente: "Beatriz",
        data: "2026-03-17 11:10",
        satisfacao: 0,
        retorno: true
    },
    {
        cliente: "Mariana Sousa",
        numero: "917 120 444",
        tipo: "outbound",
        estado: "Atendida",
        espera: 8,
        duracao: 240,
        agente: "Miguel",
        data: "2026-03-17 11:30",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Tiago Ferreira",
        numero: "915 444 222",
        tipo: "inbound",
        estado: "Atendida",
        espera: 55,
        duracao: 300,
        agente: "Sofia",
        data: "2026-03-17 12:05",
        satisfacao: 3,
        retorno: false
    },
    {
        cliente: "Helena Gomes",
        numero: "911 234 987",
        tipo: "inbound",
        estado: "Resolvida",
        espera: 28,
        duracao: 190,
        agente: "Beatriz",
        data: "2026-03-17 12:35",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Luís Pinto",
        numero: "910 999 111",
        tipo: "outbound",
        estado: "Perdida",
        espera: 15,
        duracao: 0,
        agente: "Miguel",
        data: "2026-03-17 13:10",
        satisfacao: 0,
        retorno: true
    },

    {
        cliente: "Patrícia Neves",
        numero: "917 654 300",
        tipo: "inbound",
        estado: "Atendida",
        espera: 20,
        duracao: 275,
        agente: "Rita",
        data: "2026-03-17 13:25",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Nuno Correia",
        numero: "916 112 908",
        tipo: "outbound",
        estado: "Resolvida",
        espera: 9,
        duracao: 230,
        agente: "Rita",
        data: "2026-03-17 13:40",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Sílvia Ramos",
        numero: "915 220 123",
        tipo: "inbound",
        estado: "Atendida",
        espera: 48,
        duracao: 310,
        agente: "Daniel",
        data: "2026-03-17 14:00",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Marco Pires",
        numero: "914 778 650",
        tipo: "outbound",
        estado: "Perdida",
        espera: 18,
        duracao: 0,
        agente: "Daniel",
        data: "2026-03-17 14:20",
        satisfacao: 0,
        retorno: true
    },
    {
        cliente: "Laura Mendonça",
        numero: "913 410 555",
        tipo: "inbound",
        estado: "Resolvida",
        espera: 22,
        duracao: 205,
        agente: "Carla",
        data: "2026-03-17 14:45",
        satisfacao: 5,
        retorno: false
    },
    {
        cliente: "Bruno Faria",
        numero: "912 780 444",
        tipo: "outbound",
        estado: "Atendida",
        espera: 11,
        duracao: 250,
        agente: "Carla",
        data: "2026-03-17 15:05",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Marta Cunha",
        numero: "917 900 212",
        tipo: "outbound",
        estado: "Resolvida",
        espera: 14,
        duracao: 265,
        agente: "Carla",
        data: "2026-03-17 16:10",
        satisfacao: 4,
        retorno: false
    },
    {
        cliente: "Filipe Santos",
        numero: "916 345 999",
        tipo: "inbound",
        estado: "Atendida",
        espera: 29,
        duracao: 295,
        agente: "Daniel",
        data: "2026-03-17 16:40",
        satisfacao: 5,
        retorno: false
    }
];


function formatSecondsToMinSec(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

function getStatusClass(status) {
    if (status === "Atendida") return "status-atendida";
    if (status === "Perdida") return "status-perdida";
    if (status === "Em espera") return "status-espera";
    return "status-resolvida";
}

function getTypeClass(type) {
    return type === "inbound" ? "type-inbound" : "type-outbound";
}

function renderMetrics() {
    const total = callsData.length;
    const inbound = callsData.filter(call => call.tipo === "inbound").length;
    const outbound = callsData.filter(call => call.tipo === "outbound").length;
    const answered = callsData.filter(call => call.estado === "Atendida" || call.estado === "Resolvida").length;
    const missed = callsData.filter(call => call.estado === "Perdida").length;

    const totalWait = callsData.reduce((sum, call) => sum + call.espera, 0);
    const avgWait = Math.round(totalWait / total);

    const ratedCalls = callsData.filter(call => call.satisfacao > 0);
    const avgSatisfaction = ratedCalls.length
        ? (ratedCalls.reduce((sum, call) => sum + call.satisfacao, 0) / ratedCalls.length).toFixed(1)
        : 0;

    const callsWithDuration = callsData.filter(call => call.duracao > 0);
    const avgDurationSeconds = callsWithDuration.length
        ? Math.round(callsWithDuration.reduce((sum, call) => sum + call.duracao, 0) / callsWithDuration.length)
        : 0;

    document.getElementById("inboundCount").textContent = inbound;
    document.getElementById("outboundCount").textContent = outbound;
    document.getElementById("avgWait").textContent = `${avgWait}s`;
    document.getElementById("avgSatisfaction").textContent = `${avgSatisfaction} / 5`;
    document.getElementById("answeredCount").textContent = answered;
    document.getElementById("missedCount").textContent = missed;
    document.getElementById("totalCalls").textContent = total;
    document.getElementById("avgDuration").textContent = formatSecondsToMinSec(avgDurationSeconds);
}

function renderTable(data) {
    const tbody = document.getElementById("callsTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";

    data.forEach(call => {
        const row = document.createElement("tr");

        row.innerHTML = `
      <td>${call.cliente}</td>
      <td>${call.numero}</td>
      <td><span class="type-badge ${getTypeClass(call.tipo)}">${call.tipo}</span></td>
      <td><span class="badge-status ${getStatusClass(call.estado)}">${call.estado}</span></td>
      <td>${call.espera}s</td>
      <td>${call.duracao > 0 ? formatSecondsToMinSec(call.duracao) : "-"}</td>
      <td>${call.agente}</td>
      <td>${call.data}</td>
      <td>${call.satisfacao > 0 ? `${call.satisfacao} ⭐` : "-"}</td>
    `;

        tbody.appendChild(row);
    });
}

function fillAgentFilter() {
    const agentSelect = document.getElementById("filterAgent");
    if (!agentSelect) return;

    const uniqueAgents = [...new Set(callsData.map(call => call.agente))];

    uniqueAgents.forEach(agent => {
        const option = document.createElement("option");
        option.value = agent;
        option.textContent = agent;
        agentSelect.appendChild(option);
    });
}

function setupFilters() {
    const searchInput = document.getElementById("searchInput");
    const filterType = document.getElementById("filterType");
    const filterStatus = document.getElementById("filterStatus");
    const filterAgent = document.getElementById("filterAgent");

    if (!searchInput || !filterType || !filterStatus || !filterAgent) return;

    function applyFilters() {
        const search = searchInput.value.toLowerCase();
        const type = filterType.value;
        const status = filterStatus.value;
        const agent = filterAgent.value;

        const filtered = callsData.filter(call => {
            const matchesSearch =
                call.cliente.toLowerCase().includes(search) ||
                call.numero.toLowerCase().includes(search);

            const matchesType = type === "" || call.tipo === type;
            const matchesStatus = status === "" || call.estado === status;
            const matchesAgent = agent === "" || call.agente === agent;

            return matchesSearch && matchesType && matchesStatus && matchesAgent;
        });

        renderTable(filtered);
    }

    searchInput.addEventListener("input", applyFilters);
    filterType.addEventListener("change", applyFilters);
    filterStatus.addEventListener("change", applyFilters);
    filterAgent.addEventListener("change", applyFilters);
}

function renderCharts() {
    if (typeof Chart === "undefined") {
        console.log("Chart.js não carregou");
        return;
    }

    const callsPerDayCanvas = document.getElementById("callsPerDayChart");
    const callStatusCanvas = document.getElementById("callStatusChart");

    if (!callsPerDayCanvas || !callStatusCanvas) return;

    const answered = callsData.filter(call => call.estado === "Atendida" || call.estado === "Resolvida").length;
    const missed = callsData.filter(call => call.estado === "Perdida").length;

    new Chart(callsPerDayCanvas, {
        type: "bar",
        data: {
            labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
            datasets: [{
                label: "Chamadas",
                data: [18, 24, 20, 28, 31, 26, 34]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    new Chart(callStatusCanvas, {
        type: "doughnut",
        data: {
            labels: ["Atendidas", "Perdidas"],
            datasets: [{
                data: [answered, missed]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}
function renderAgents() {
    const container = document.getElementById("agentsList");
    container.innerHTML = "";

    const agents = [...new Set(callsData.map(call => call.agente))];

    agents.forEach((agent, index) => {
        const agentCalls = callsData.filter(call => call.agente === agent);

        const total = agentCalls.length;
        const atendidas = agentCalls.filter(
            call => call.estado === "Atendida" || call.estado === "Resolvida"
        ).length;
        const perdidas = agentCalls.filter(call => call.estado === "Perdida").length;

        const comDuracao = agentCalls.filter(call => call.duracao > 0);
        const avgDuration = comDuracao.length
            ? Math.round(comDuracao.reduce((sum, call) => sum + call.duracao, 0) / comDuracao.length)
            : 0;

        const comSatisfacao = agentCalls.filter(call => call.satisfacao > 0);
        const avgSatisfaction = comSatisfacao.length
            ? (comSatisfacao.reduce((sum, call) => sum + call.satisfacao, 0) / comSatisfacao.length).toFixed(1)
            : "-";

        const taxaAtendimento = total > 0
            ? Math.round((atendidas / total) * 100)
            : 0;

        const statuses = ["Online", "Em chamada", "Pausa", "Online", "Em chamada"];
        const statusClasses = ["status-online", "status-busy", "status-pause", "status-online", "status-busy"];
        const currentStatus = statuses[index % statuses.length];
        const currentClass = statusClasses[index % statusClasses.length];

        const card = document.createElement("div");
        card.className = "agent-card";
        card.innerHTML = `
      <div class="agent-top">
        <p class="agent-name">${agent}</p>
        <span class="agent-status ${currentClass}">${currentStatus}</span>
      </div>
      <p class="agent-meta">Total de chamadas: ${total}</p>
      <p class="agent-meta">Atendidas: ${atendidas}</p>
      <p class="agent-meta">Perdidas: ${perdidas}</p>
      <p class="agent-meta">Taxa de atendimento: ${taxaAtendimento}%</p>
      <p class="agent-meta">Tempo médio: ${formatSecondsToMinSec(avgDuration)}</p>
      <p class="agent-meta">Satisfação média: ${avgSatisfaction === "-" ? "-" : avgSatisfaction + " / 5"}</p>
    `;

        container.appendChild(card);
    });
}

function renderSumary() {
    const container = document.getElementById("dailySummary");
    if (!container) return;

    container.innerHTML = "";

    const total = callsData.length;
    const inbound = callsData.filter(call => call.tipo === "inbound").length;
    const outbound = callsData.filter(call => call.tipo === "outbound").length;
    const atendidas = callsData.filter(
        call => call.estado === "Atendida" || call.estado === "Resolvida"
    ).length;
    const perdidas = callsData.filter(call => call.estado === "Perdida").length;

    const totalWait = callsData.reduce((sum, call) => sum + call.espera, 0);
    const avgWait = Math.round(totalWait / total);

    const comSatisfacao = callsData.filter(call => call.satisfacao > 0);
    const avgSatisfaction = comSatisfacao.length
        ? (comSatisfacao.reduce((sum, call) => sum + call.satisfacao, 0) / comSatisfacao.length).toFixed(1)
        : 0;

    const comDuracao = callsData.filter(call => call.duracao > 0);
    const avgDuration = comDuracao.length
        ? Math.round(comDuracao.reduce((sum, call) => sum + call.duracao, 0) / comDuracao.length)
        : 0;

    const agentes = [...new Set(callsData.map(call => call.agente))];

    const melhorAgente = agentes
        .map(agente => {
            const chamadasAgente = callsData.filter(call => call.agente === agente);
            const atendidasAgente = chamadasAgente.filter(
                call => call.estado === "Atendida" || call.estado === "Resolvida"
            ).length;

            return {
                nome: agente,
                atendidas: atendidasAgente
            };
        })
        .sort((a, b) => b.atendidas - a.atendidas)[0];

    const resumo = [
        `Total de chamadas registadas hoje: ${total}`,
        `Chamadas inbound: ${inbound}`,
        `Chamadas outbound: ${outbound}`,
        `Chamadas atendidas: ${atendidas}`,
        `Chamadas perdidas: ${perdidas}`,
        `Tempo médio de espera: ${avgWait}s`,
        `Duração média das chamadas: ${formatSecondsToMinSec(avgDuration)}`,
        `Satisfação média do cliente: ${avgSatisfaction} / 5`,
        `Melhor operador do dia: ${melhorAgente.nome} (${melhorAgente.atendidas} chamadas atendidas)`
    ];

    resumo.forEach(item => {
        const p = document.createElement("p");
        p.textContent = item;
        container.appendChild(p);
    });
}


fillAgentFilter();
renderMetrics();
renderTable(callsData);
setupFilters();
renderCharts();
renderAgents();
renderSumary();

// Variáveis do Kanban
const todoList = document.getElementById("todoList");
const doingList = document.getElementById("doingList");
const doneList = document.getElementById("doneList");
const modalTitle = document.getElementById("modalTitle");
const taskModal = document.getElementById("taskModal");
const closeTaskModalBtn = document.getElementById("closeTaskModal");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Funções do Kanban
function renderColumn(column, colTasks) {
    if (!column) return;
    column.innerHTML = "";
    colTasks.forEach(task => {
        const taskEl = document.createElement("div");
        taskEl.className = `task-card task-${task.estado}`;
        taskEl.innerHTML = `<strong>${task.titulo}</strong><p>${task.descricao || ""}</p>`;
        column.appendChild(taskEl);
    });
}

function updateTaskCounters() {
    const todoCount = tasks.filter(t => t.estado === "todo").length;
    const doingCount = tasks.filter(t => t.estado === "doing").length;
    const doneCount = tasks.filter(t => t.estado === "done").length;

    const todoCountEl = document.getElementById("todoCount");
    const doingCountEl = document.getElementById("doingCount");
    const doneCountEl = document.getElementById("doneCount");
    const totalCountEl = document.getElementById("totalCount");

    if (todoCountEl) todoCountEl.textContent = todoCount;
    if (doingCountEl) doingCountEl.textContent = doingCount;
    if (doneCountEl) doneCountEl.textContent = doneCount;
    if (totalCountEl) totalCountEl.textContent = todoCount + doingCount + doneCount;
}

function renderTasks() {
    // let filteredTasks = tasks;

    // if (currentFilter !== "all") {
    //     filteredTasks = tasks.filter(task => task.estado === currentFilter);
    // }

    // const todoTasks = filteredTasks.filter(task => task.estado === "todo");
    // const doingTasks = filteredTasks.filter(task => task.estado === "doing");
    // const doneTasks = filteredTasks.filter(task => task.estado === "done");

    // if (todoList) renderColumn(todoList, todoTasks);
    // if (doingList) renderColumn(doingList, doingTasks);
    // if (doneList) renderColumn(doneList, doneTasks);

    // updateTaskCounters();
}

function clearTaskForm() {
    document.getElementById("taskTitulo").value = "";
    document.getElementById("taskDescricao").value = "";
    document.getElementById("taskEstado").value = "todo";
}

function openTaskModal() {
    if (taskModal) taskModal.classList.remove("d-none");
}

function closeTaskModal() {
    if (taskModal) taskModal.classList.add("d-none");
}

// Event listeners do Modal
if (closeTaskModalBtn) {
    closeTaskModalBtn.addEventListener("click", closeTaskModal);
}

if (taskModal) {
    taskModal.addEventListener("click", (e) => {
        if (e.target === taskModal) closeTaskModal();
    });
}

// Evento do botão de nova tarefa
// const openTaskModalSidebarBtn = document.getElementById("openTaskModalSidebar");

// if (openTaskModalSidebarBtn) {
//     openTaskModalSidebarBtn.addEventListener("click", (event) => {
//         event.preventDefault();
//         clearTaskForm();
//         if (modalTitle) modalTitle.textContent = "Nova tarefa";
//         openTaskModal();
//     });
// }

// Filtros de tarefas
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active-filter"));
        button.classList.add("active-filter");

        renderTasks();
    });
});

const defaultFilterBtn = document.querySelector('.filter-btn[data-filter="all"]');
if (defaultFilterBtn) {
    defaultFilterBtn.classList.add("active-filter");
}

// Inicializar tarefas
renderTasks();