document.addEventListener("DOMContentLoaded", () => {
  const styleLink = document.getElementById("mainStyle");
  const savedStyle = localStorage.getItem("estilo");

  // Aplica el estilo guardado si existe
  if (savedStyle) {
    styleLink.setAttribute("href", savedStyle);
  }

  // Botones múltiples para cambiar estilo
  const buttons = document.querySelectorAll(".style-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const newStyle = btn.getAttribute("data-style");
      styleLink.setAttribute("href", newStyle);
      localStorage.setItem("estilo", newStyle);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const styleLink = document.getElementById("mainStyle");
  const savedStyle = localStorage.getItem("estilo");

  // Aplica estilo guardado
  if (savedStyle) {
    styleLink.setAttribute("href", savedStyle);
    document.body.className = estiloClase(savedStyle);
  }

  // Botones para cambiar estilo
  const buttons = document.querySelectorAll(".style-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const newStyle = btn.getAttribute("data-style");
      styleLink.setAttribute("href", newStyle);
      localStorage.setItem("estilo", newStyle);
      document.body.className = estiloClase(newStyle);
    });
  });

  // Función para asignar clase según estilo
  function estiloClase(nombre) {
    if (nombre === "style-dark.css") return "tema-oscuro";
    if (nombre === "style-tech.css") return "tema-minimalista";
    return "tema-asmr";
  }
});

