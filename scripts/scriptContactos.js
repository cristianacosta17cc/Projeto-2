// Formulario de contacto - Validação e feedback
const form = document.getElementById("form-contacto");
const sucesso = document.getElementById("sucesso");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const assunto = document.getElementById("assunto");
const mensagem = document.getElementById("mensagem");

function mostrarErro(campo, texto) {
  const container = campo.parentElement;
  container.classList.add("erro-input");
  container.querySelector(".erro").textContent = texto;
}

function limparErro(campo) {
  const container = campo.parentElement;
  container.classList.remove("erro-input");
  container.querySelector(".erro").textContent = "";
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function validarCampo(campo) {
  const valor = campo.value.trim();

  limparErro(campo);

  if (campo.id === "nome" && valor === "") {
    mostrarErro(campo, "O nome é obrigatório.");
    return false;
  }

  if (campo.id === "email") {
    if (valor === "") {
      mostrarErro(campo, "O email é obrigatório.");
      return false;
    }
    if (!validarEmail(valor)) {
      mostrarErro(campo, "Insere um email válido.");
      return false;
    }
  }

  if (campo.id === "assunto" && valor === "") {
    mostrarErro(campo, "O assunto é obrigatório.");
    return false;
  }

  if (campo.id === "mensagem" && valor === "") {
    mostrarErro(campo, "A mensagem é obrigatória.");
    return false;
  }

  return true;
}

[nome, email, assunto, mensagem].forEach((campo) => {
  campo.addEventListener("input", () => validarCampo(campo));
  campo.addEventListener("blur", () => validarCampo(campo));
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  sucesso.style.display = "none";

  const nomeValido = validarCampo(nome);
  const emailValido = validarCampo(email);
  const assuntoValido = validarCampo(assunto);
  const mensagemValida = validarCampo(mensagem);

  if (nomeValido && emailValido && assuntoValido && mensagemValida) {
    sucesso.style.display = "block";
    form.reset();

    [nome, email, assunto, mensagem].forEach((campo) => limparErro(campo));
  }
});