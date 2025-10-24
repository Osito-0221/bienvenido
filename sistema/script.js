document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const mensaje = document.getElementById("loginMensaje");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const clave = document.getElementById("clave").value.trim();

    mensaje.textContent = "";
    mensaje.className = "mensaje";

    if (usuario === "" || clave === "") {
      mensaje.textContent = "⚠️ Por favor, completa todos los campos.";
      mensaje.classList.add("error");
      return;
    }

    // Simulación de login con backend PHP
    fetch(loginForm.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `usuario=${encodeURIComponent(usuario)}&clave=${encodeURIComponent(clave)}`
    })
    .then(res => res.text())
    .then(data => {
      if (data === "ok") {
        mensaje.textContent = "✅ Bienvenido, acceso concedido.";
        mensaje.classList.add("success");
        loginForm.reset();
      } else {
        mensaje.textContent = "❌ Usuario o contraseña incorrectos.";
        mensaje.classList.add("error");
      }
    })
    .catch(() => {
      mensaje.textContent = "⚠️ Error de conexión con el servidor.";
      mensaje.classList.add("error");
    });
  });
});