function mostrarRegisto() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("modalTitulo").innerText = "Registo";
}

function mostrarLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("modalTitulo").innerText = "Login";
}

function registerUser(event) {
    event.preventDefault();

    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value.trim();
    let confirmPassword = document.getElementById("registerPasswordConfirm").value.trim();

    if (email === "" || password === "" || confirmPassword === "") {
        alert("Preenche todos os campos.");
        return;
    }

    if (password !== confirmPassword) {
        alert("As passwords não coincidem.");
        return;
    }

    let user = {
        email: email,
        password: password
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));
    alert("Conta criada com sucesso.");
    mostrarLogin();
}

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) {
        alert("Ainda não existe conta. Regista-te primeiro.");
        return;
    }

    if (email === savedUser.email && password === savedUser.password) {
        localStorage.setItem("logado", "true");
        localStorage.setItem("userEmail", email);

        window.location.href = "html/dashboard.html";
    } else {
        alert("Email ou password incorretos.");
    }
}

function logoutUser() {
    localStorage.removeItem("logado");
    localStorage.removeItem("userEmail");

    let loginArea = document.getElementById("loginArea");

    if (loginArea) {
        loginArea.innerHTML = `
            <button class="btn btn-outline-light btn-sm"
                data-bs-toggle="modal"
                data-bs-target="#loginModal">
                <i class="bi bi-box-arrow-in-right"></i> Login
            </button>
        `;
    }
}

window.onload = function () {
    let email = localStorage.getItem("userEmail");
    let loginArea = document.getElementById("loginArea");

    if (email && loginArea) {
        loginArea.innerHTML = `
            <span style="color:white; margin-right:10px;">
                <i class="bi bi-person-circle"></i> ${email}
            </span>
            <button class="btn btn-outline-light btn-sm" onclick="logoutUser()">
                Logout
            </button>
        `;
    }
};