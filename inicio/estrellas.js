// Puedes agregar efectos como cambio de color o velocidad
document.addEventListener("DOMContentLoaded", () => {
  const planeta = document.querySelector(".planeta");
  planeta.addEventListener("mouseenter", () => {
    planeta.style.backgroundColor = "#ff69b4";
  });
  planeta.addEventListener("mouseleave", () => {
    planeta.style.backgroundColor = "#00bfff";
  });
});