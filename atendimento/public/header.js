// Páginas onde o ícone de login aparece
const paginasComLogin = [
  "index.html",
  "login_func.html",
  "cadastro_func.html",
  "chamar.html"
];

// Páginas que possuem o botão INÍCIO circular
const paginasComInicio = [
  "cadastro.html",
  "ticket.html",
  "lista.html",
  "chamar.html",
  "login_func.html",
  "cadastro_func.html"
];

window.addEventListener("DOMContentLoaded", () => {

  const pagina = location.pathname.split("/").pop();

  // Ícone de login (direita)
  if (paginasComLogin.includes(pagina)) {
    const icon = document.createElement("div");
    icon.innerHTML = "👤";
    icon.style.position = "fixed";
    icon.style.top = "20px";
    icon.style.right = "20px";
    icon.style.width = "55px";
    icon.style.height = "55px";
    icon.style.background = "#00A99D";
    icon.style.color = "white";
    icon.style.borderRadius = "50%";
    icon.style.display = "flex";
    icon.style.alignItems = "center";
    icon.style.justifyContent = "center";
    icon.style.fontSize = "28px";
    icon.style.cursor = "pointer";
    icon.style.boxShadow = "0 0 10px #0004";
    icon.style.zIndex = "9999";

    icon.onclick = () => location.href = "login_func.html";

    document.body.appendChild(icon);
  }

  // Botão de início circular (esquerda)
  if (paginasComInicio.includes(pagina)) {
    const btn = document.createElement("div");
    btn.innerHTML = "🏠";
    btn.style.position = "fixed";
    btn.style.top = "20px";
    btn.style.left = "20px";
    btn.style.width = "55px";
    btn.style.height = "55px";
    btn.style.background = "#00A99D";
    btn.style.color = "white";
    btn.style.borderRadius = "50%";
    btn.style.display = "flex";
    btn.style.alignItems = "center";
    btn.style.justifyContent = "center";
    btn.style.fontSize = "28px";
    btn.style.cursor = "pointer";
    btn.style.boxShadow = "0 0 10px #0004";
    btn.style.zIndex = "9999";

    btn.onclick = () => location.href = "index.html";

    document.body.appendChild(btn);
  }

});

