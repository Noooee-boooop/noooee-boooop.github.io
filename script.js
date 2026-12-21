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

/* ==========================================================
   COLOR DE FONDO: izquierda = blanco · derecha = negro
   ========================================================== */
(function () {
  /* Barra de arriba a la derecha (la comparten el fondo y el idioma) */
  var barra = document.createElement("div");
  barra.id = "controles-superiores";
  document.body.appendChild(barra);

  /* ---- Estilos (se inyectan solos) ---- */
  var estilo = document.createElement("style");
  estilo.textContent =
    "#controles-superiores{position:absolute;top:12px;right:12px;z-index:1000;" +
    "display:flex;align-items:center;gap:8px;}" +

    /* Botón doble de fondo */
    ".selector-tema{display:flex;padding:3px;gap:2px;" +
    "background:rgba(15,20,32,.9);border:1px solid var(--acento,#4da3ff);border-radius:999px;}" +
    ".selector-tema button{width:30px;height:26px;display:flex;align-items:center;justify-content:center;" +
    "background:none;border:none;border-radius:999px;cursor:pointer;padding:0;}" +
    ".selector-tema button:focus-visible{outline:2px solid var(--acento,#4da3ff);outline-offset:1px;}" +
    ".selector-tema .punto{width:16px;height:16px;border-radius:50%;border:1px solid #8a93a8;box-sizing:border-box;}" +
    ".selector-tema .punto-blanco{background:#ffffff;}" +
    ".selector-tema .punto-negro{background:#0f1420;}" +
    ".selector-tema button.activo{box-shadow:inset 0 0 0 2px var(--acento,#4da3ff);}" +

    /* ===== TEMA BLANCO ===== */
    "html[data-tema='light']{color-scheme:light;--fondo:#f4f6fb;--fondo-tarjeta:#e3e8f2;" +
    "--texto:#1a2133;--texto-suave:#5b6680;}" +
    "html[data-tema='light'] .selector-tema{background:rgba(255,255,255,.95);}" +
    "html[data-tema='light'] .selector-idioma{background:rgba(255,255,255,.95);color:#1a2133;}" +
    "html[data-tema='light'] .selector-idioma option{background:#ffffff;color:#1a2133;}" +
    "html[data-tema='light'] .info-bloque{background:rgba(0,0,0,.05);}" +
    "html[data-tema='light'] .info-bloque h2{background:rgba(0,0,0,.06);}" +
    "html[data-tema='light'] .datos div{background:rgba(0,0,0,.05);}" +
    "html[data-tema='light'] .pestanas{background:rgba(0,0,0,.05);}" +
    "html[data-tema='light'] .sin-imagen{background:linear-gradient(160deg,rgba(0,0,0,.06),rgba(0,0,0,.02));}";
  document.head.appendChild(estilo);

  /* ---- Tema guardado (negro por defecto) ---- */
  var tema = "dark";
  try {
    tema = localStorage.getItem("hv-tema") || "dark";
  } catch (e) {}
  if (tema !== "light" && tema !== "dark") tema = "dark";

  /* ---- Crear el botón doble ---- */
  var caja = document.createElement("div");
  caja.className = "selector-tema";
  caja.setAttribute("role", "group");
  caja.setAttribute("aria-label", "Fondo / Background / Tausta");

  var botonBlanco = document.createElement("button");
  botonBlanco.type = "button";
  botonBlanco.setAttribute("aria-label", "Blanco / White / Valkoinen");
  botonBlanco.innerHTML = '<span class="punto punto-blanco"></span>';

  var botonNegro = document.createElement("button");
  botonNegro.type = "button";
  botonNegro.setAttribute("aria-label", "Negro / Black / Musta");
  botonNegro.innerHTML = '<span class="punto punto-negro"></span>';

  caja.appendChild(botonBlanco);
  caja.appendChild(botonNegro);
  barra.appendChild(caja);

  function aplicarTema(nuevo) {
    tema = nuevo;
    document.documentElement.setAttribute("data-tema", nuevo);
    botonBlanco.classList.toggle("activo", nuevo === "light");
    botonNegro.classList.toggle("activo", nuevo === "dark");
    try {
      localStorage.setItem("hv-tema", nuevo);
    } catch (e) {}
  }

  botonBlanco.addEventListener("click", function () {
    aplicarTema("light");
  });
  botonNegro.addEventListener("click", function () {
    aplicarTema("dark");
  });

  aplicarTema(tema);
})();

/* ==========================================================
   IDIOMAS: Español (es) · English (en) · Suomi (fi)
   ========================================================== */
(function () {
  // Opciones del desplegable (siempre se muestran en su propio idioma)
  var IDIOMAS = [
    { codigo: "es", nombre: "Español" },
    { codigo: "en", nombre: "English" },
    { codigo: "fi", nombre: "Suomi" }
  ];

  // TRADUCCIONES DE LA INTERFAZ
  // La clave es el texto en español tal cual está escrito en el HTML.
  // Para agregar otra, copiá una línea y cambiá los textos.
  var TRAD = {
    "← Volver al catálogo": { en: "← Back to catalog", fi: "← Takaisin katalogiin" },

    "Personajes de la liga Finlandesa": { en: "Characters of the Finnish League", fi: "Suomalaisen liigan hahmot" },
    "Personajes de la liga Canadiense": { en: "Characters of the Canadian League", fi: "Kanadalaisen liigan hahmot" },
    "Ver personaje": { en: "View character", fi: "Näytä hahmo" },

    "Liga Finlandesa": { en: "Finnish League", fi: "Suomalainen liiga" },
    "Liga Canadiense": { en: "Canadian League", fi: "Kanadalainen liiga" },
    "Información de la liga": { en: "League information", fi: "Liigan tiedot" },
    "Descripción": { en: "Description", fi: "Kuvaus" },
    "Escribí acá la descripción de la liga.": { en: "Write the league description here.", fi: "Kirjoita liigan kuvaus tähän." },
    "Escribí acá la descripción de tu personaje.": { en: "Write your character's description here.", fi: "Kirjoita hahmosi kuvaus tähän." },

    "Nombre del personaje": { en: "Character name", fi: "Hahmon nimi" },
    "Posición · Equipo": { en: "Position · Team", fi: "Pelipaikka · Joukkue" },

    "Acerca": { en: "About", fi: "Tietoja" },
    "Galería": { en: "Gallery", fi: "Galleria" },

    "Información": { en: "Information", fi: "Tiedot" },
    "Información deportiva": { en: "Sports information", fi: "Urheilutiedot" },

    "Nombre real:": { en: "Real name:", fi: "Oikea nimi:" },
    "Apodo(s):": { en: "Nickname(s):", fi: "Lempinimi(t):" },
    "Edad real:": { en: "Real age:", fi: "Todellinen ikä:" },
    "Género:": { en: "Gender:", fi: "Sukupuoli:" },
    "Especie:": { en: "Species:", fi: "Laji:" },
    "Nacionalidad:": { en: "Nationality:", fi: "Kansallisuus:" },
    "Lenguaje(s):": { en: "Language(s):", fi: "Kieli(t):" },
    "Posición:": { en: "Position:", fi: "Pelipaikka:" },
    "Equipo:": { en: "Team:", fi: "Joukkue:" },
    "Número:": { en: "Number:", fi: "Numero:" },

    "Edad": { en: "Age", fi: "Ikä" },
    "Altura": { en: "Height", fi: "Pituus" },
    "Número": { en: "Number", fi: "Numero" },
    "Cumpleaños": { en: "Birthday", fi: "Syntymäpäivä" },

    // Datos de ejemplo de Aleksi
    "Hombre": { en: "Male", fi: "Mies" },
    "Humana": { en: "Human", fi: "Ihminen" },
    "Finlandesa": { en: "Finnish", fi: "Suomalainen" },
    "Finés": { en: "Finnish", fi: "Suomi" }
  };

  /* ---- Estilos del selector (se inyectan solos) ---- */
  var estilo = document.createElement("style");
  estilo.textContent =
    ".selector-idioma{" +
    "padding:6px 10px;font:inherit;font-size:.85rem;font-weight:600;" +
    "color:var(--texto,#eef2fa);background:rgba(15,20,32,.9);" +
    "border:1px solid var(--acento,#4da3ff);border-radius:999px;cursor:pointer;}" +
    ".selector-idioma:focus-visible{outline:2px solid var(--acento,#4da3ff);outline-offset:2px;}" +
    ".selector-idioma option{background:#1a2133;color:#eef2fa;}";
  document.head.appendChild(estilo);

  /* ---- Idioma guardado (español por defecto) ---- */
  var actual = "es";
  try {
    actual = localStorage.getItem("hv-idioma") || "es";
  } catch (e) {}
  if (actual !== "es" && actual !== "en" && actual !== "fi") actual = "es";

  /* ---- Buscar los textos traducibles de la página ---- */
  var nodos = [];
  var recorrido = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var nodo;
  while ((nodo = recorrido.nextNode())) {
    var padre = nodo.parentNode.nodeName;
    if (padre === "SCRIPT" || padre === "STYLE" || padre === "OPTION" || padre === "SELECT") continue;
    var original = nodo.nodeValue;
    var clave = original.trim().replace(/\s+/g, " ");
    if (clave && Object.prototype.hasOwnProperty.call(TRAD, clave)) {
      nodos.push({ nodo: nodo, original: original, clave: clave });
    }
  }

  /* Textos propios con data-es / data-en / data-fi (para tu escritura) */
  var propios = [];
  document.querySelectorAll("[data-es],[data-en],[data-fi]").forEach(function (el) {
    propios.push({ el: el, original: el.innerHTML });
  });

  /* ---- Aplicar el idioma ---- */
  function aplicar(idioma) {
    document.documentElement.lang = idioma;

    nodos.forEach(function (item) {
      if (idioma === "es") {
        item.nodo.nodeValue = item.original;
        return;
      }
      var traduccion = TRAD[item.clave][idioma];
      if (traduccion) {
        var inicio = item.original.match(/^\s*/)[0];
        var fin = item.original.match(/\s*$/)[0];
        item.nodo.nodeValue = inicio + traduccion + fin;
      }
    });

    propios.forEach(function (item) {
      var texto = item.el.getAttribute("data-" + idioma);
      if (texto === null) texto = item.el.getAttribute("data-es");
      item.el.innerHTML = texto !== null ? texto : item.original;
    });
  }

  /* ---- Crear el desplegable ---- */
  var selector = document.createElement("select");
  selector.className = "selector-idioma";
  selector.setAttribute("aria-label", "Idioma / Language / Kieli");
  IDIOMAS.forEach(function (idioma) {
    var opcion = document.createElement("option");
    opcion.value = idioma.codigo;
    opcion.textContent = idioma.nombre;
    selector.appendChild(opcion);
  });
  selector.value = actual;
  selector.addEventListener("change", function () {
    actual = selector.value;
    try {
      localStorage.setItem("hv-idioma", actual);
    } catch (e) {}
    aplicar(actual);
  });
  (document.getElementById("controles-superiores") || document.body).appendChild(selector);

  aplicar(actual);
})();
