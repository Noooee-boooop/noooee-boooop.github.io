// Si una imagen todavía no existe, muestra un espacio vacío en su lugar.
document.querySelectorAll(".marco img, .marco-banner img").forEach(function (img) {
  function marcarVacio() {
    img.parentElement.classList.add("sin-imagen");
  }

  if (img.complete && img.naturalWidth === 0) {
    marcarVacio();
  } else {
    img.addEventListener("error", marcarVacio);
  }
});

// Lo mismo para el marco comic del perfil (muestra el "+").
document.querySelectorAll(".pb img").forEach(function (img) {
  function marcarVacio() {
    img.parentElement.classList.add("pb-vacio");
  }

  if (img.complete && img.naturalWidth === 0) {
    marcarVacio();
  } else {
    img.addEventListener("error", marcarVacio);
  }
});

// Selector Acerca / Galería de las páginas de personaje.
document.querySelectorAll(".pestana").forEach(function (boton) {
  boton.addEventListener("click", function () {
    document.querySelectorAll(".pestana").forEach(function (b) {
      b.classList.remove("activa");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.remove("activa");
    });

    boton.classList.add("activa");
    boton.setAttribute("aria-selected", "true");
    document.getElementById(boton.dataset.panel).classList.add("activa");
  });
});
