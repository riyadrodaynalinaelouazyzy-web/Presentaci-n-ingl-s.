/*
 * HOTEL DE INSECTOS — CONTENIDO EDITABLE
 * =======================================
 * 1) Para cambiar textos definitivos, funciones ecológicas o rutas de imágenes, edita el array MATERIALES.
 * 2) Para mover un punto del hotel, modifica top y left (valores en porcentaje) de cada material.
 *    Ejemplo: top: 42, left: 64 sitúa el punto al 42 % de alto y 64 % de ancho de la imagen.
 *    Las coordenadas se miden sobre la foto completa, sin recorte.
 * 3) Si todavía no hay una fotografía de un insecto, el modal muestra un respaldo visual
 *    sin solicitar una ruta de archivo inexistente.
 * 4) Los textos de INFORMACION_GENERAL y SOBRE_NOSOTROS quedan listos para editarse.
 * 5) Pega el enlace de inserción de Canva en CONFIG_CANVA_EMBED_URL.
 */

const MATERIALES = [
  {
    nombre: "Cañas de bambú", top: 19, left: 64, imagen: null,
    descripcion: "Los huecos secos de las cañas son pequeñas habitaciones. Muchas abejas solitarias los usan para dejar sus huevos protegidos.",
    funcion: "Ofrecen refugio y lugares de cría a polinizadores como las abejas solitarias."
  },
  {
    nombre: "Paja", top: 39, left: 34, imagen: null,
    descripcion: "La paja crea una maraña ligera y cálida con muchos espacios estrechos donde esconderse.",
    funcion: "Sirve de abrigo para crisopas, mariquitas y otros insectos beneficiosos."
  },
  {
    nombre: "Corteza y piñas", top: 39, left: 62, imagen: null,
    descripcion: "Sus grietas, escamas y relieves forman pasadizos naturales muy parecidos a los del bosque.",
    funcion: "Dan cobijo a mariquitas y pequeños escarabajos que ayudan a controlar pulgones."
  },
  {
    nombre: "Hojas secas", top: 61, left: 37, imagen: null,
    descripcion: "Una capa de hojas mantiene la humedad y se transforma lentamente en alimento para la vida del suelo.",
    funcion: "Favorece a descomponedores y protege pequeños invertebrados durante el frío."
  },
  {
    nombre: "Tejas", top: 61, left: 70, imagen: null,
    descripcion: "Las tejas crean rendijas secas, oscuras y con una temperatura más estable que el exterior.",
    funcion: "Forman escondites seguros para arañas, tijeretas y otros visitantes nocturnos."
  },
  {
    nombre: "Piedras", top: 82, left: 35, imagen: null,
    descripcion: "Entre las piedras se conservan pequeños huecos frescos y protegidos, especialmente cerca del suelo.",
    funcion: "Aportan refugio a insectos terrestres y ayudan a conservar microhábitats húmedos."
  },
  {
    nombre: "Ladrillos", top: 82, left: 64, imagen: null,
    descripcion: "Los agujeros de los ladrillos funcionan como túneles y cavidades resistentes frente al tiempo.",
    funcion: "Pueden servir de escondite a abejas solitarias y otros invertebrados que buscan cavidades."
  }
];

/*
 * INFORMACIÓN GENERAL EDITABLE
 * Reúne el contenido del documento del equipo en bloques breves para la pestaña desarrollada.
 */
const INFORMACION_GENERAL = {
  objetivos: [
    { titulo: "Comprobar si hay algún insecto", texto: "Revisaremos periódicamente cada rincón y buscaremos pistas de presencia para saber si los insectos eligen el hotel para vivir o pasar el invierno." },
    { titulo: "Dar a conocer por qué importa", texto: "Queremos mostrar cómo funciona el hotel y por qué estos pequeños animales son esenciales para polinizar las plantas y controlar plagas de forma natural." },
    { titulo: "Descubrir quién vive en el instituto", texto: "Durante 15 días haremos un pequeño censo de biodiversidad. Observaremos el hotel y anotaremos lo que ocurra en al menos 5 días diferentes." }
  ],
  insectos: {
    texto: "Los insectos son animales invertebrados del grupo de los artrópodos: pequeños, versátiles y los más variados del planeta. Se han descrito más de un millón de especies, distribuidas en 24 órdenes.",
    partes: ["Cabeza", "Tórax", "Abdomen"]
  },
  importancia: {
    texto: "Son esenciales para los ecosistemas y para nuestra vida. El 84% de las especies vegetales y el 76% de la producción alimentaria en Europa dependen de la polinización que realizan los insectos.",
    funciones: ["Polinizan plantas", "Controlan plagas", "Airean y mejoran el suelo", "Limpian los ecosistemas", "Sostienen muchas cadenas alimentarias"],
    amenaza: "Están en peligro: su tasa de extinción puede ser hasta 8 veces más rápida que la de mamíferos, aves y reptiles.",
    cierre: "¿Te parecen pocos motivos para hablar de los insectos?"
  },
  queEs: {
    texto: "Es un refugio creado para que los insectos beneficiosos puedan vivir, poner sus huevos, protegerse del frío, descansar y reproducirse. Más que una casita de madera, es un hogar para los insectos que ayudan a cuidar jardines, huertos y ecosistemas.",
    cierre: "¡Darles un lugar donde vivir es una forma sencilla de ayudar a la naturaleza!"
  },
  proceso: {
    texto: "Primero se eligió la ubicación. Después se investigó qué insectos podían aprovechar cada material y qué condiciones necesitaban; se prepararon materiales reutilizados y se organizó la construcción en compartimentos.",
    pasos: ["Elegir el lugar", "Investigar los refugios", "Preparar los materiales", "Construir los compartimentos"],
    materiales: ["Cañas de bambú", "Paja", "Corteza de árbol", "Piedras", "Ladrillos", "Tejas", "Hojas secas", "Un trozo de tronco", "Piñas", "Ramas"]
  },
  ubicacion: {
    introduccion: "Para que el hotel ofrezca un refugio adecuado, conviene valorar estos siete factores antes de instalarlo:",
    factores: [
      { titulo: "Orientación", texto: "Preferiblemente al sur o al este, con sol por la mañana y sombra durante las horas de más calor." },
      { titulo: "Protección climática", texto: "Resguardado de los vientos fuertes y de la lluvia directa." },
      { titulo: "Vegetación y biodiversidad", texto: "Cerca de espacios verdes con variedad de plantas, flores y árboles." },
      { titulo: "Altura", texto: "Aproximadamente entre 0,5 y 1,5 metros del suelo, sobre una estructura estable." },
      { titulo: "Humedad", texto: "Lejos de zonas encharcadas, con materiales secos y ventilados." },
      { titulo: "Sin pesticidas", texto: "En un lugar donde no se utilicen productos químicos perjudiciales para los insectos." },
      { titulo: "Clima local", texto: "Teniendo en cuenta las temperaturas, las precipitaciones y los vientos de la zona." }
    ],
    proyecto: "Para este proyecto se ha elegido el entorno de las aulas de segundo de bachillerato."
  },
  beneficios: [
    { titulo: "Favorece la biodiversidad", texto: "Proporciona refugio a distintas especies y puede aumentar la variedad de seres vivos del entorno." },
    { titulo: "Apoya la polinización", texto: "Atrae abejas solitarias y otros polinizadores que contribuyen a la reproducción de las plantas, los frutos y las semillas." },
    { titulo: "Ayuda a controlar plagas", texto: "Ofrece refugio a insectos beneficiosos, como mariquitas y crisopas, que ayudan a controlar pulgones y otras plagas." },
    { titulo: "Protege a los insectos", texto: "Crea espacios para resguardarse del frío, del viento y de otros depredadores." },
    { titulo: "Favorece la reproducción", texto: "Ofrece lugares donde algunas especies pueden depositar sus huevos y desarrollar sus larvas." },
    { titulo: "Mejora el equilibrio ecológico", texto: "Contribuye a las relaciones naturales entre las plantas, los insectos y otros organismos." },
    { titulo: "Tiene valor educativo", texto: "Invita a observar y conocer a los insectos, fomenta el respeto por la naturaleza y despierta la conciencia ambiental." },
    { titulo: "Reutiliza materiales", texto: "Aprovecha materiales naturales y reciclados, como cañas, madera, piñas y cortezas." }
  ],
  motivacion: {
    introduccion: "¿Te imaginas poder ayudar a la naturaleza desde tu propia casa? Construir un hotel de insectos es una actividad sencilla, divertida y llena de beneficios. Cualquier persona puede hacerlo.",
    razones: [
      { titulo: "Ayuda a los pequeños habitantes", texto: "Ofrece un refugio a insectos beneficiosos que necesitan lugares donde esconderse, descansar y reproducirse." },
      { titulo: "Llena de vida el entorno", texto: "Atrae insectos polinizadores que ayudan a las flores y las plantas a crecer y reproducirse." },
      { titulo: "Protege las plantas de forma natural", texto: "Algunos insectos, como las mariquitas, ayudan a controlar plagas como los pulgones." },
      { titulo: "Recicla y reutiliza", texto: "Puedes construirlo con materiales naturales o reutilizados, como cañas, piñas, madera y pequeñas ramas." },
      { titulo: "Es una actividad para compartir", texto: "Una oportunidad para aprender, crear y disfrutar en familia mientras cuidáis el medio ambiente." },
      { titulo: "Descubre un mundo fascinante", texto: "Observa qué insectos visitan el hotel y aprende más sobre su importante papel en la naturaleza." },
      { titulo: "Pon tu granito de arena", texto: "Aunque sea un pequeño refugio, contribuyes a cuidar la biodiversidad de tu entorno." }
    ],
    cierre: "Anímate a construir el tuyo: no necesitas grandes materiales ni ser experto, solo imaginación, ganas de crear y respeto por la naturaleza.",
    destacado: "¡Cada hotel de insectos cuenta! Pequeñas acciones pueden conseguir grandes cambios para nuestro planeta."
  },
  galeria: [
    { src: "assets/proyecto-hotel/01-estructura-de-madera.jpg", alt: "Estructura de madera del hotel antes de llenarla", pie: "La estructura de madera y sus primeros compartimentos." },
    { src: "assets/proyecto-hotel/02-panel-trasero.jpg", alt: "Panel trasero de madera del hotel de insectos", pie: "El panel trasero prepara el soporte del refugio." },
    { src: "assets/proyecto-hotel/03-montaje-de-compartimentos.jpg", alt: "Manos ajustando los compartimentos de madera", pie: "Ajuste y montaje de los espacios interiores." },
    { src: "assets/proyecto-hotel/04-trabajo-en-equipo.jpg", alt: "Varias personas trabajan juntas en el armazón", pie: "El equipo trabaja en el ensamblaje del hotel." },
    { src: "assets/proyecto-hotel/05-herramientas-y-materiales.jpg", alt: "Herramientas, maderas y materiales sobre una mesa de trabajo", pie: "Herramientas y piezas preparadas para la construcción." },
    { src: "assets/proyecto-hotel/06-construccion-en-taller.jpg", alt: "Construcción del hotel en el taller del aula", pie: "Una sesión de construcción compartida en el taller." },
    { src: "assets/proyecto-hotel/07-relleno-con-paja-y-malla.jpg", alt: "Un compartimento se rellena con paja y se asegura con malla", pie: "La paja y la malla completan uno de los refugios." },
    { src: "assets/proyecto-hotel/08-hotel-terminado.jpg", alt: "Hotel de insectos terminado y lleno de cañas, paja, corteza, hojas, tejas, piedras y ladrillos", pie: "El hotel terminado, con sus compartimentos y materiales diversos." }
  ]
};

/* SOBRE NOSOTROS: reemplaza estos marcadores por la presentación acordada del equipo. */
const SOBRE_NOSOTROS = {
  intro: "Este apartado presenta al equipo que ha creado el proyecto. Completa los bloques con información revisada por el grupo.",
  bloques: [
    { titulo: "Nuestro equipo", texto: "[Añadir nombres o presentación colectiva del equipo y del centro.]" },
    { titulo: "Cómo nació la idea", texto: "[Contar brevemente qué motivó este proyecto y qué queríamos aprender.]" },
    { titulo: "Qué queremos compartir", texto: "[Explicar a quién va dirigida la web y qué esperamos que descubra cada visitante.]" }
  ]
};

/*
 * ECOESCUELAS: sustituye estos textos de preparación por la información confirmada del equipo.
 * Añade, elimina o reordena tarjetas editando el array secciones.
 */
const ECOESCUELAS = {
  intro: "Este espacio está preparado para incorporar la información del proyecto Ecoescuelas.",
  secciones: [
    { titulo: "El proyecto", texto: "Añade aquí la presentación, el centro participante y los objetivos acordados." },
    { titulo: "Acciones y calendario", texto: "Añade las actividades, fechas y personas responsables cuando estén confirmadas." },
    { titulo: "Recursos y contacto", texto: "Incluye enlaces, materiales y el contacto oficial que el equipo decida publicar." }
  ]
};

const PREGUNTAS_FRECUENTES = [
  { pregunta: "¿Qué es un hotel de insectos?", respuesta: "Es una estructura con cavidades y materiales que ofrece refugio a distintos invertebrados." },
  { pregunta: "¿Cómo exploro las zonas del hotel?", respuesta: "Entra en “Los 7 materiales del hotel” y toca cualquiera de los siete puntos para abrir su explicación." },
  { pregunta: "¿El juego es una prueba?", respuesta: "No. Es una defensa por carriles: coloca materiales, recoge néctar y evita que las plagas lleguen al hotel." },
  { pregunta: "¿Dónde se guardan los récords?", respuesta: "Por ahora se guardan únicamente en el almacenamiento local de este navegador." }
];

/* Pega aquí la URL pública de inserción de Canva cuando esté disponible. */
const CONFIG_CANVA_EMBED_URL = "";
/* Activa estos medios después de guardar los archivos en assets/. */
const VIDEO_INFORMATIVO_SRC = ""; // Por ejemplo: "assets/video-informativo.mp4"
const PODCAST_SRC = ""; // Por ejemplo: "assets/podcast.mp3"

const $ = (selector) => document.querySelector(selector);
const views = [...document.querySelectorAll(".view")];
let currentView = "bienvenida";
let hotelIlustrado = true;
let currentInfoTab = "desarrollada";
let introLoadTimer = 0;
let introStallTimer = 0;
let introFallbackTimer = 0;
let introSession = 0;

function pushAppState(viewName, modal = null, data = {}, mode = "push") {
  const state = { hotelApp: true, view: viewName, modal, ...data };
  const subroute = modal || data.infoTab || "";
  const hash = `#${viewName}${subroute ? `/${subroute}` : ""}`;
  if (mode === "replace") window.history.replaceState(state, "", hash);
  else window.history.pushState(state, "", hash);
}

function renderView(viewName) {
  document.body.classList.toggle("is-game-view", viewName === "juego");
  document.body.classList.toggle("is-welcome-view", viewName === "bienvenida");
  document.body.classList.toggle("is-hub-view", viewName === "hub");
  document.body.classList.toggle("is-info-view", viewName === "info");
  document.body.classList.toggle("is-main-app-view", viewName !== "bienvenida" && viewName !== "intro");
  views.forEach((view) => {
    const shouldShow = view.id === viewName;
    view.hidden = !shouldShow;
    view.classList.toggle("is-active", shouldShow);
  });
  currentView = viewName;
  window.dispatchEvent(new CustomEvent("hotel:viewchange", { detail: { view: viewName, infoTab: currentInfoTab } }));
  document.body.classList.toggle("is-intro", viewName === "intro");
  syncActiveNavigation(viewName);
  window.requestAnimationFrame(fitHotelImage);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(viewName, { historyMode = "push" } = {}) {
  if (viewName === currentView && !document.querySelector(".modal:not([hidden])")) return;
  if (currentView === "intro" && viewName !== "intro") cancelIntroPlayback();
  leaveCanvaFullscreen();
  hideAllModals();
  $(".section-nav").open = false;
  renderView(viewName);
  const stateData = viewName === "info" ? { infoTab: currentInfoTab } : {};
  pushAppState(viewName, null, stateData, historyMode);
}

function syncActiveNavigation(viewName) {
  document.querySelectorAll("[data-go]").forEach((button) => {
    const selected = button.dataset.go === viewName;
    button.classList.toggle("is-current", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const homeButton = $("#volverMenu");
  const guideButton = $("#abrirGuia");
  const isHub = viewName === "hub";
  const canShowActions = viewName !== "bienvenida" && viewName !== "intro";
  $(".quick-actions").hidden = !canShowActions;
  homeButton.hidden = !canShowActions;
  guideButton.hidden = !isHub;
  homeButton.classList.toggle("is-current", isHub);
  if (isHub) homeButton.setAttribute("aria-current", "page");
  else homeButton.removeAttribute("aria-current");
}

function setInfoTab(tabName, { history = true, focus = false } = {}) {
  const tab = document.querySelector(`[data-info-tab="${tabName}"]`);
  const validTab = tab ? tabName : "desarrollada";
  currentInfoTab = validTab;
  document.querySelectorAll("[data-info-tab]").forEach((button) => {
    const selected = button.dataset.infoTab === validTab;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll(".info-panel").forEach((panel) => {
    panel.hidden = panel.id !== `infoPanel${validTab[0].toUpperCase()}${validTab.slice(1)}`;
  });
  if (validTab !== "canva") $(".canva-layout").classList.remove("is-expanded");
  updateCanvaFullscreenButton();
  window.dispatchEvent(new CustomEvent("hotel:viewchange", { detail: { view: currentView, infoTab: validTab } }));
  if (history && currentView === "info") pushAppState("info", null, { infoTab: validTab });
  if (focus) tab?.focus();
}

function hideAllModals() {
  document.querySelectorAll(".modal").forEach((modal) => { modal.hidden = true; });
  document.body.style.overflow = "";
}

function restoreHistoryState(state) {
  leaveCanvaFullscreen();
  const validView = state?.hotelApp && views.some((view) => view.id === state.view) ? state.view : "bienvenida";
  if (validView !== "intro") cancelIntroPlayback();
  renderView(validView);
  if (validView === "info") setInfoTab(state.infoTab || "desarrollada", { history: false });
  hideAllModals();
  if (!state?.hotelApp || !state.modal) return;
  if (state.modal === "material") renderMaterialModal(state.materialIndex ?? 0, { history: false });
  else if (state.modal === "guia") showUtilityModal(state.modal, { history: false });
}

function showUtilityModal(kind, { history = true } = {}) {
  hideAllModals();
  const modal = $("#modalGuia");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (history) pushAppState(currentView, kind, currentView === "info" ? { infoTab: currentInfoTab } : {});
  modal.querySelector(".modal-close").focus();
}

function markImageFallback(image, container) {
  // No se usa { once: true }: el visitante puede abrir varios materiales con fotos aún pendientes.
  image.addEventListener("error", () => container.classList.add("is-missing"));
  image.addEventListener("load", () => container.classList.remove("is-missing"));
  // La imagen puede haber fallado antes de que se registre el listener (por ejemplo, desde la caché).
  if (image.complete && !image.naturalWidth) container.classList.add("is-missing");
}

// Crea los 7 puntos. No hay coordenadas en CSS: todas están agrupadas en MATERIALES arriba.
function buildHotspots() {
  const container = $("#puntosHotel");
  MATERIALES.forEach((material, index) => {
    const point = document.createElement("button");
    point.type = "button";
    point.className = "hotspot";
    point.style.top = `${material.top}%`;
    point.style.left = `${material.left}%`;
    point.textContent = index + 1;
    point.setAttribute("aria-label", `Abrir información: ${material.nombre}`);
    point.addEventListener("click", () => openMaterial(index));
    container.append(point);
  });
}

function renderGeneralInfo() {
  const container = $("#infoStory");
  const make = (tag, className = "", text = "") => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const makeSection = (className, eyebrow, title, intro = "") => {
    const section = make("section", `info-block ${className}`);
    const heading = make("header", "info-block-heading");
    if (eyebrow) heading.append(make("p", "eyebrow", eyebrow));
    heading.append(make("h4", "info-block-title", title));
    if (intro) heading.append(make("p", "info-block-intro", intro));
    section.append(heading);
    return section;
  };
  const makeCards = (items, className, cardClass = "info-card") => {
    const grid = make("div", className);
    items.forEach((item, index) => {
      const card = make("article", cardClass);
      card.append(make("span", "info-card-index", String(index + 1).padStart(2, "0")));
      card.append(make("h5", "info-card-title", item.titulo));
      card.append(make("p", "info-card-copy", item.texto));
      grid.append(card);
    });
    return grid;
  };
  const makeList = (items, className) => {
    const list = make("ul", className);
    items.forEach((item) => list.append(make("li", "", item)));
    return list;
  };
  const makeChips = (items, className) => {
    const list = make("ul", className);
    items.forEach((item) => list.append(make("li", "", item)));
    return list;
  };

  container.replaceChildren();

  const hero = make("section", "info-story-hero");
  const heroCopy = make("div", "info-story-hero-copy");
  heroCopy.append(
    make("p", "info-hero-kicker", "Un proyecto para observar, aprender y cuidar"),
    make("h4", "info-story-title", "Un refugio pequeño, una gran oportunidad para la naturaleza"),
    make("p", "info-story-summary", "El hotel nos acerca a la vida de los insectos y nos ayuda a comprender cómo un entorno cuidado puede ofrecerles refugio.")
  );
  const heroStats = make("div", "info-hero-stats");
  [
    { valor: "15", unidad: "días de observación" },
    { valor: "5", unidad: "días de registro, como mínimo" }
  ].forEach((stat) => {
    const item = make("div", "info-hero-stat");
    item.append(make("strong", "", stat.valor), make("span", "", stat.unidad));
    heroStats.append(item);
  });
  hero.append(heroCopy, heroStats);
  container.append(hero);

  const objectives = makeSection("info-objectives", "Lo que queremos conseguir", "Tres objetivos para nuestro hotel");
  objectives.append(makeCards(INFORMACION_GENERAL.objetivos, "info-cards-grid info-cards-three", "info-card info-objective-card"));
  container.append(objectives);

  const insecto = make("article", "info-topic-card info-insects-card");
  insecto.append(
    make("p", "eyebrow", "Quiénes son los insectos"),
    make("h4", "info-topic-title", "Pequeños, versátiles y muy diversos"),
    make("p", "info-topic-copy", INFORMACION_GENERAL.insectos.texto)
  );
  const insectStats = make("div", "info-insect-stats");
  [
    { valor: "1M+", etiqueta: "especies descritas" },
    { valor: "24", etiqueta: "órdenes" }
  ].forEach((stat) => {
    const item = make("div", "info-insect-stat");
    item.append(make("strong", "", stat.valor), make("span", "", stat.etiqueta));
    insectStats.append(item);
  });
  insecto.append(insectStats, make("p", "info-anatomy-label", "Su cuerpo se divide en tres partes"));
  insecto.append(makeChips(INFORMACION_GENERAL.insectos.partes, "info-anatomy-list"));

  const importance = make("article", "info-topic-card info-importance-card");
  importance.append(
    make("p", "eyebrow", "Por qué son importantes"),
    make("h4", "info-topic-title", "Sostienen la vida que nos rodea"),
    make("p", "info-topic-copy", INFORMACION_GENERAL.importancia.texto)
  );
  const pollinationStats = make("div", "info-pollination-stats");
  [
    { valor: "84%", etiqueta: "de las especies vegetales" },
    { valor: "76%", etiqueta: "de la producción alimentaria en Europa" }
  ].forEach((stat) => {
    const item = make("div", "info-pollination-stat");
    item.append(make("strong", "", stat.valor), make("span", "", stat.etiqueta));
    pollinationStats.append(item);
  });
  importance.append(pollinationStats, makeList(INFORMACION_GENERAL.importancia.funciones, "info-check-list"));
  importance.append(make("p", "info-threat-note", INFORMACION_GENERAL.importancia.amenaza));
  importance.append(make("p", "info-reflection", INFORMACION_GENERAL.importancia.cierre));
  const ecosystem = make("section", "info-block info-insects-importance");
  ecosystem.append(insecto, importance);
  container.append(ecosystem);

  const whatIs = make("section", "info-what-is");
  whatIs.append(
    make("p", "eyebrow", "¿Qué es un hotel de insectos?"),
    make("h4", "info-feature-title", "Más que una casita: un hogar para quienes cuidan el entorno"),
    make("p", "info-feature-copy", INFORMACION_GENERAL.queEs.texto),
    make("p", "info-feature-quote", INFORMACION_GENERAL.queEs.cierre)
  );
  container.append(whatIs);

  const process = makeSection("info-process", "Del plano al refugio", "¿Cómo se ha hecho?", INFORMACION_GENERAL.proceso.texto);
  const processSteps = make("ol", "info-process-steps");
  INFORMACION_GENERAL.proceso.pasos.forEach((step, index) => {
    const item = make("li", "info-process-step");
    item.append(make("span", "info-card-index", String(index + 1).padStart(2, "0")), make("strong", "", step));
    processSteps.append(item);
  });
  process.append(processSteps, make("h5", "info-subheading", "Materiales utilizados"));
  process.append(makeChips(INFORMACION_GENERAL.proceso.materiales, "info-material-chips"));
  container.append(process);

  const gallery = makeSection("info-project-gallery", "Así fue el proceso", "Del trabajo en equipo al hotel terminado", "Las fotografías muestran la estructura, el montaje y algunos de los materiales que dan forma al refugio. Selecciona una imagen para verla a mayor tamaño.");
  const galleryGrid = make("div", "project-gallery-grid");
  INFORMACION_GENERAL.galeria.forEach((photo) => {
    const figure = make("figure", "project-photo-card");
    const link = make("a", "project-photo-link");
    link.href = photo.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `Ampliar fotografía: ${photo.pie} (se abre en una pestaña nueva)`);
    const image = make("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";
    link.append(image);
    figure.append(link, make("figcaption", "", photo.pie));
    galleryGrid.append(figure);
  });
  gallery.append(galleryGrid);
  container.append(gallery);

  const location = makeSection("info-location", "Elegir bien el lugar", "¿Dónde se encuentra?", INFORMACION_GENERAL.ubicacion.introduccion);
  const locationCards = INFORMACION_GENERAL.ubicacion.factores.map((factor) => ({ titulo: factor.titulo, texto: factor.texto }));
  location.append(makeCards(locationCards, "info-cards-grid info-location-grid", "info-card info-location-card"));
  location.append(make("p", "info-location-note", INFORMACION_GENERAL.ubicacion.proyecto));
  container.append(location);

  const benefits = makeSection("info-benefits", "Lo que aporta", "Beneficios de un hotel de insectos");
  benefits.append(makeCards(INFORMACION_GENERAL.beneficios, "info-cards-grid info-cards-benefits", "info-card info-benefit-card"));
  container.append(benefits);

  const motivation = makeSection("info-motivation", "Una idea que cualquiera puede poner en marcha", "¿Por qué construir uno?", INFORMACION_GENERAL.motivacion.introduccion);
  motivation.append(makeCards(INFORMACION_GENERAL.motivacion.razones, "info-cards-grid info-cards-motivation", "info-card info-motivation-card"));
  const motivationEnd = make("div", "info-motivation-end");
  motivationEnd.append(make("p", "", INFORMACION_GENERAL.motivacion.cierre), make("strong", "", INFORMACION_GENERAL.motivacion.destacado));
  motivation.append(motivationEnd);
  container.append(motivation);
}

function renderAbout() {
  $("#aboutIntro").textContent = SOBRE_NOSOTROS.intro;
  const container = $("#aboutCards");
  SOBRE_NOSOTROS.bloques.forEach((item, index) => {
    const card = document.createElement("article");
    const number = document.createElement("span");
    const title = document.createElement("h3");
    const text = document.createElement("p");
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = item.titulo;
    text.textContent = item.texto;
    card.append(number, title, text);
    container.append(card);
  });
}

function renderEcoescuelas() {
  $("#ecoIntro").textContent = ECOESCUELAS.intro;
  const container = $("#ecoCards");
  ECOESCUELAS.secciones.forEach((item, index) => {
    const card = document.createElement("article");
    card.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><h3></h3><p></p>`;
    card.querySelector("h3").textContent = item.titulo;
    card.querySelector("p").textContent = item.texto;
    container.append(card);
  });
}

function renderFaq() {
  const container = $("#faqList");
  PREGUNTAS_FRECUENTES.forEach((item, index) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    if (index === 0) details.open = true;
    const summary = document.createElement("summary");
    const answer = document.createElement("p");
    summary.textContent = item.pregunta;
    answer.textContent = item.respuesta;
    details.append(summary, answer);
    container.append(details);
  });
}

function configureCanvaEmbed() {
  const placeholder = $("#canvaPlaceholder");
  const iframe = $("#canvaPresentation");
  const embedUrl = CONFIG_CANVA_EMBED_URL.trim();
  if (!embedUrl) return;
  try {
    const url = new URL(embedUrl);
    if (url.protocol !== "https:" || !(url.hostname === "canva.com" || url.hostname.endsWith(".canva.com"))) {
      throw new Error("Usa el enlace seguro de inserción de Canva.");
    }
    iframe.src = url.href;
    iframe.hidden = false;
    placeholder.hidden = true;
  } catch {
    placeholder.querySelector("strong").textContent = "Revisa el enlace de Canva";
    placeholder.querySelector("p").textContent = "Pega un enlace HTTPS de inserción de Canva en CONFIG_CANVA_EMBED_URL, en js/app.js.";
  }
}

function updateCanvaFullscreenButton() {
  const viewer = $(".canva-layout");
  const button = $("#canvaFullscreen");
  const expanded = viewer.classList.contains("is-expanded");
  button.setAttribute("aria-pressed", String(expanded));
  button.textContent = expanded ? "Cerrar vista ampliada" : "Ampliar presentación";
}

function toggleCanvaFullscreen() {
  const viewer = $(".canva-layout");
  viewer.classList.toggle("is-expanded");
  updateCanvaFullscreenButton();
}

function leaveCanvaFullscreen() {
  $(".canva-layout").classList.remove("is-expanded");
  updateCanvaFullscreenButton();
}

function openCanvaMaterial(index) {
  const viewer = $(".canva-layout");
  viewer.classList.remove("is-expanded");
  updateCanvaFullscreenButton();
  renderMaterialModal(index);
}

// Ajusta el contenedor de puntos al rectángulo visible de la imagen completa.
// Así object-fit: contain nunca deja los puntos desplazados en las bandas laterales/superiores.
function fitHotelImage() {
  const scene = $("#hotelScene");
  const stage = $("#hotelStage");
  const image = $("#imagenHotel");
  if (!image.naturalWidth || !image.naturalHeight || !scene.clientWidth || !scene.clientHeight) return;
  const scale = Math.min(scene.clientWidth / image.naturalWidth, scene.clientHeight / image.naturalHeight);
  stage.style.width = `${Math.round(image.naturalWidth * scale)}px`;
  stage.style.height = `${Math.round(image.naturalHeight * scale)}px`;
}

function renderMaterialModal(index, { history = true } = {}) {
  const material = MATERIALES[index];
  if (!material) return;
  const modal = $("#modalMaterial");
  const image = $("#imagenInsecto");
  const imageBox = $("#modalImage");
  $("#modalNumber").textContent = `Material ${String(index + 1).padStart(2, "0")}`;
  $("#modalTitle").textContent = material.nombre;
  $("#modalDescription").textContent = material.descripcion;
  $("#modalFunction").textContent = material.funcion;
  image.alt = `Ejemplo de insecto asociado a ${material.nombre}`;
  image.removeAttribute("src");
  imageBox.classList.toggle("is-missing", !material.imagen);
  if (material.imagen) image.src = material.imagen;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (history) pushAppState(currentView, "material", {
    materialIndex: index,
    ...(currentView === "info" ? { infoTab: currentInfoTab } : {})
  });
  $(".modal-close").focus();
}

function openMaterial(index) {
  renderMaterialModal(index);
}

function closeModal() {
  if (document.querySelector(".modal:not([hidden])")) {
    if (window.history.state?.hotelApp && window.history.state.modal) window.history.back();
    else hideAllModals();
  }
}

function cancelIntroPlayback() {
  window.clearTimeout(introLoadTimer);
  window.clearTimeout(introStallTimer);
  window.clearTimeout(introFallbackTimer);
  introLoadTimer = 0;
  introStallTimer = 0;
  introFallbackTimer = 0;
  introSession += 1;

  const welcome = $("#bienvenida");
  const button = $("#empezar");
  const video = $("#videoEntrada");
  welcome.classList.remove("is-flying");
  button.disabled = false;
  video.pause();
  video.onended = null;
  video.onerror = null;
  video.onplaying = null;
  video.onwaiting = null;
  video.onstalled = null;
  video.ontimeupdate = null;
  video.style.display = "";
  $("#introFallback").hidden = true;
}

function goHub() {
  showView("hub", { historyMode: "replace" });
}

function toggleHotelImage() {
  hotelIlustrado = !hotelIlustrado;
  const image = $("#imagenHotel");
  image.src = hotelIlustrado ? "assets/hotel-animado.jpg" : "assets/hotel-real.jpg";
  image.alt = hotelIlustrado
    ? "Ilustración interactiva de un hotel de insectos con siete zonas"
    : "Fotografía interactiva de un hotel de insectos con siete zonas";
  $("#alternarHotel").textContent = hotelIlustrado ? "Ver foto real" : "Ver versión ilustrada";
}

function playIntroVideo() {
  showView("intro");
  const video = $("#videoEntrada");
  const fallback = $("#introFallback");
  const session = ++introSession;
  let movedOn = false;
  let fallbackStarted = false;
  const isCurrentSession = () => session === introSession;
  const finish = () => {
    if (!isCurrentSession() || movedOn) return;
    movedOn = true;
    goHub();
  };
  const clearStallTimer = () => {
    window.clearTimeout(introStallTimer);
    introStallTimer = 0;
  };
  const armStallTimer = () => {
    clearStallTimer();
    introStallTimer = window.setTimeout(useFallback, 8000);
  };
  const useFallback = () => {
    if (!isCurrentSession() || movedOn || fallbackStarted) return;
    fallbackStarted = true;
    window.clearTimeout(introLoadTimer);
    introLoadTimer = 0;
    clearStallTimer();
    video.pause();
    video.onended = null;
    video.onerror = null;
    video.onplaying = null;
    video.onwaiting = null;
    video.onstalled = null;
    video.ontimeupdate = null;
    video.style.display = "none";
    fallback.hidden = false;
    // La animación visual tiene una duración finita y el temporizador garantiza la salida.
    introFallbackTimer = window.setTimeout(finish, 4200);
  };
  fallback.hidden = true;
  video.style.display = "block";
  video.onended = finish;
  video.onerror = useFallback;
  video.onplaying = () => {
    window.clearTimeout(introLoadTimer);
    introLoadTimer = 0;
    clearStallTimer();
  };
  video.onwaiting = armStallTimer;
  video.onstalled = armStallTimer;
  video.ontimeupdate = clearStallTimer;

  // Si la descarga o el inicio de reproducción se quedan pendientes, la entrada no se bloquea.
  introLoadTimer = window.setTimeout(useFallback, 12000);
  try {
    video.pause();
    video.currentTime = 0;
    video.load();
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(useFallback);
  } catch {
    useFallback();
  }
}

// La entrada empieza en el mismo gesto del usuario para iniciar el vídeo sin espera.
function startIntro() {
  const button = $("#empezar");
  if (button.disabled) return;
  cancelIntroPlayback();
  button.disabled = true;
  playIntroVideo();
}

function setupMediaFallbacks() {
  const videoInfo = $("#videoInformativo");
  const podcast = $("#audioPodcast");
  const videoEmpty = videoInfo.parentElement.querySelector(".media-empty");
  const videoTitle = videoEmpty.querySelector("h3");
  const videoMessage = videoEmpty.querySelector("p");
  let videoLoadTimer = 0;

  videoInfo.addEventListener("loadstart", () => {
    videoTitle.textContent = "Cargando vídeo";
    videoMessage.textContent = "El archivo está tardando en prepararse; puedes continuar explorando la web mientras se carga.";
  });
  videoInfo.addEventListener("canplay", () => {
    window.clearTimeout(videoLoadTimer);
    videoLoadTimer = 0;
    videoInfo.classList.remove("is-unavailable");
    videoEmpty.hidden = true;
  });
  videoInfo.addEventListener("error", () => {
    window.clearTimeout(videoLoadTimer);
    videoLoadTimer = 0;
    videoInfo.classList.add("is-unavailable");
    videoEmpty.hidden = false;
    videoTitle.textContent = "Vídeo pendiente";
    videoMessage.textContent = "No se pudo cargar el archivo. Comprueba la ruta configurada en VIDEO_INFORMATIVO_SRC.";
  });
  if (VIDEO_INFORMATIVO_SRC.trim()) {
    videoInfo.src = VIDEO_INFORMATIVO_SRC.trim();
    videoInfo.load();
    videoLoadTimer = window.setTimeout(() => {
      if (videoInfo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
        videoInfo.classList.add("is-unavailable");
        videoEmpty.hidden = false;
        videoTitle.textContent = "El vídeo está tardando en cargar";
        videoMessage.textContent = "Puedes continuar por el resto de la web. El reproductor aparecerá cuando el archivo esté listo.";
      }
    }, 12000);
  }

  podcast.addEventListener("loadstart", () => {
    $("#podcastHeading").textContent = "Cargando pódcast";
    $("#podcastDescription").textContent = "El audio está tardando en prepararse. Puedes continuar explorando la web mientras se carga.";
  });
  podcast.addEventListener("canplay", () => {
    podcast.closest(".audio-panel").querySelector("h3").textContent = "Pódcast disponible";
    podcast.closest(".audio-panel").querySelector("p").textContent = "Pulsa reproducir para escucharlo.";
    $("#podcastPending").hidden = true;
    podcast.hidden = false;
  });
  podcast.addEventListener("error", () => {
    podcast.hidden = true;
    $("#podcastPending").hidden = false;
    $("#podcastHeading").textContent = "El pódcast llegará pronto";
    $("#podcastDescription").textContent = "No se pudo cargar el audio. Comprueba la ruta configurada en PODCAST_SRC.";
  });
  if (PODCAST_SRC.trim()) {
    podcast.src = PODCAST_SRC.trim();
    podcast.load();
  }
}

function init() {
  document.body.classList.add("is-welcome-view");
  buildHotspots();
  renderGeneralInfo();
  renderAbout();
  renderEcoescuelas();
  renderFaq();
  configureCanvaEmbed();
  updateCanvaFullscreenButton();
  markImageFallback($("#imagenHotel"), $("#hotelScene"));
  document.querySelectorAll(".zoom-frame img").forEach((image) => markImageFallback(image, image.parentElement));
  markImageFallback($("#imagenInsecto"), $("#modalImage"));
  setupMediaFallbacks();

  $("#imagenHotel").addEventListener("load", () => window.requestAnimationFrame(fitHotelImage));
  window.addEventListener("resize", fitHotelImage);
  if (window.ResizeObserver) new ResizeObserver(fitHotelImage).observe($("#hotelScene"));
  if ($("#imagenHotel").complete) window.requestAnimationFrame(fitHotelImage);

  $("#empezar").addEventListener("click", startIntro);
  $("#saltarIntro").addEventListener("click", goHub);
  $("#volverMenu").addEventListener("click", () => showView("hub"));
  $("#volverPortada").addEventListener("click", () => showView("bienvenida"));
  $("#abrirGuia").addEventListener("click", () => showUtilityModal("guia"));
  document.querySelectorAll("[data-guide-go]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.guideGo, { historyMode: "replace" }));
  });
  $("#guiaAbrirAsistente").addEventListener("click", () => {
    hideAllModals();
    const assistantOpen = $("#assistantToggle").getAttribute("aria-pressed") === "true";
    const guideState = {
      ...(currentView === "info" ? { infoTab: currentInfoTab } : {}),
      ...(assistantOpen ? { assistantOpen: true } : {})
    };
    pushAppState(currentView, null, guideState, "replace");
    if (!assistantOpen) $("#assistantToggle").click();
  });
  $("#alternarHotel").addEventListener("click", toggleHotelImage);
  document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
    showView(button.dataset.go);
    $(".section-nav").open = false;
  }));
  document.querySelectorAll("[data-info-tab]").forEach((button) => {
    button.addEventListener("click", () => setInfoTab(button.dataset.infoTab));
  });
  $(".info-tabs").addEventListener("keydown", (event) => {
    const tabs = [...document.querySelectorAll("[data-info-tab]")];
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    setInfoTab(tabs[nextIndex].dataset.infoTab, { focus: true });
  });
  document.querySelectorAll("[data-material-index]").forEach((button) => {
    button.addEventListener("click", () => openCanvaMaterial(Number(button.dataset.materialIndex)));
  });
  $("#canvaFullscreen").addEventListener("click", toggleCanvaFullscreen);
  document.querySelectorAll("[data-close-modal]").forEach((node) => node.addEventListener("click", closeModal));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
  window.addEventListener("popstate", (event) => restoreHistoryState(event.state));
  // La bienvenida es la raíz interna: el primer atrás del dispositivo sale de ella de forma normal.
  window.history.replaceState({ hotelApp: true, view: "bienvenida", modal: null }, "", "#bienvenida");
}

init();
