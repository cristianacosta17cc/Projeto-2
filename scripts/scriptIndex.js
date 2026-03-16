function loginUser(event) {
  event.preventDefault();

  let name = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (name === "" || password === "") {
    alert("Insere nome e password");
    return;
  }

  localStorage.setItem("logado", "true");
  localStorage.setItem("utilizador", name);

  window.location.href = "html/dashboard.html";
}
