(() => {
  "use strict";

  // Configuración del asistente remoto. Para volver al modo solo local, cambia useRemoteWorker a false.
  const ASSISTANT_CONFIG = Object.freeze({
    workerUrl: "https://asistente-hotel-insectos.rcuentaparaia1.workers.dev",
    useRemoteWorker: true,
    // En pruebas registra los fallos y el respaldo; cambia a false para silenciar este diagnóstico.
    debugWorkerErrors: true
  });
  const STORAGE_KEY = "hotelInsectosAssistantEnabled";
  const GREETING = "¡Hola! Soy el asistente del proyecto. Puedo ayudarte con los insectos, los materiales, el juego y las distintas secciones de la web. Escribe tu pregunta cuando quieras.";

  /*
   * BASE DE CONOCIMIENTO LOCAL
   * Edita keywords y respuesta para ampliar los temas disponibles sin añadir accesos de navegación al chat.
   */
  const ASSISTANT_KNOWLEDGE = {
    topics: [
      {
        keywords: ["como volver atras", "como vuelvo atras", "vuelvo atras", "volver atras", "boton atras", "gesto atras", "volver", "atras en movil", "salir de la pagina"],
        answer: "El botón o gesto Atrás del navegador recorre los pasos de la web. Si el asistente está abierto, Atrás lo cierra primero. Usa Home para volver al menú de secciones y el botón Inicio para ir a la portada."
      },
      {
        keywords: ["como navegar", "navegar por la web", "navego por la web", "como navego", "navegar por la pagina", "pagina web", "sitio web", "como funciona la web", "que hago aqui", "menu", "apartados", "secciones", "como usar", "home", "empezar"],
        answer: "Pulsa Empezar en la portada y usa las tarjetas del menú o el botón Apartados. Home abre el menú principal; Inicio vuelve a la portada. En móvil, Atrás recorre las secciones visitadas y cierra primero el asistente si está abierto."
      },
      {
        keywords: ["7 materiales", "siete materiales", "materiales", "puntos del hotel", "hotel de insectos", "como hacer un hotel", "hacer un hotel", "construir un hotel", "construccion del hotel", "refugio para insectos", "invertebrado", "invertebrados", "imagen real", "foto real", "ilustracion", "canas", "paja", "corteza", "hojas secas", "tejas", "piedras", "ladrillos"],
        answer: "Los siete materiales son cañas de bambú, paja, corteza y piñas, hojas secas, tejas, piedras y ladrillos. En Los 7 materiales del hotel puedes tocar cada punto para leer su explicación. La vista empieza con la ilustración; Ver foto real alterna a la fotografía y permite volver a la ilustración."
      },
      {
        keywords: ["ecoescuelas", "eco escuela", "proyecto ecoescuelas"],
        answer: "Ecoescuelas tiene un espacio preparado para añadir la presentación del proyecto, las acciones y el calendario, y sus recursos. El contenido provisional se edita en el objeto ECOESCUELAS de js/app.js."
      },
      {
        keywords: ["juego", "leaderboard", "puntuacion", "record", "apodo", "cronometro", "rescatar huespedes"],
        answer: "En Juego coloca los siete materiales en carriles y columnas, recoge Néctar y evita que cinco vidas se agoten. Pulsa Pausar, Reiniciar o cambia la velocidad entre 1× y 2×. El leaderboard local conserva diez récords con apodo, oleada y puntos."
      },
      {
        keywords: ["video de entrada", "intro", "saltar intro"],
        answer: "En la portada, pulsa Empezar para ver la transición del avión y el vídeo de entrada. Si quieres ir directamente al menú, usa Saltar intro."
      },
      {
        keywords: ["insectos", "huespedes", "abejas", "mariquitas", "crisopas", "polinizadores", "funcion ecologica"],
        answer: "El hotel ofrece cavidades y refugios a algunos invertebrados, como abejas solitarias y mariquitas. Sus espacios pueden apoyar la polinización y otras relaciones del ecosistema. Observa a los huéspedes sin tocar los nidos ni retirar materiales ocupados."
      },
      {
        keywords: ["canva", "presentacion", "diapositivas", "pantalla completa", "materiales en la presentacion", "canva y los materiales", "consultar los materiales", "menu interactivo"],
        answer: "Abre Info y elige Presentación de Canva. Allí puedes ampliar el visor sin salir de la página. El enlace se configura en CONFIG_CANVA_EMBED_URL, en js/app.js."
      },
      {
        keywords: ["podcast", "audio", "escuchar"],
        answer: "El pódcast está en Info, en su pestaña Pódcast. Para activarlo, guarda el audio en assets/podcast.mp3 y configura PODCAST_SRC en js/app.js. El título y la descripción se editan en index.html."
      },
      {
        keywords: ["video del proyecto", "video informativo", "video"],
        answer: "El vídeo del proyecto está en Info, en la pestaña Vídeo. Para activarlo, guarda el MP4 en assets/video-informativo.mp4 y configura VIDEO_INFORMATIVO_SRC en js/app.js."
      },
      {
        keywords: ["informacion desarrollada", "profundizar", "ecosistema", "microhabitat", "funcion ecologica"],
        answer: "En Info, Información desarrollada reúne los objetivos, quiénes son los insectos, su importancia, cómo se hizo el hotel, dónde está, sus beneficios y la motivación. El contenido se edita en INFORMACION_GENERAL, dentro de js/app.js."
      },
      {
        keywords: ["preguntas frecuentes", "faq", "dudas", "pregunta frecuente"],
        answer: "El apartado Preguntas frecuentes reúne respuestas sobre el hotel, cómo explorar sus puntos, el juego y el guardado de récords."
      },
      {
        keywords: ["sobre nosotros", "equipo", "quienes somos", "quien hizo la web"],
        answer: "Sobre nosotros está preparado para presentar al equipo, contar cómo nació la idea y explicar qué queréis compartir. Los textos se editan en SOBRE_NOSOTROS, dentro de js/app.js."
      }
    ],
    fallback: {
      answer: "No encuentro ese tema en mi guía local todavía. Prueba con materiales, Ecoescuelas, juego, Canva, pódcast o navegación. También puedes consultar Preguntas frecuentes."
    }
  };

  const toggle = document.querySelector("#assistantToggle");
  const widget = document.querySelector(".assistant-widget");
  const toggleLabel = document.querySelector("#assistantToggleLabel");
  const panel = document.querySelector("#assistantPanel");
  const closeButton = document.querySelector("#assistantClose");
  const messages = document.querySelector("#assistantMessages");
  const form = document.querySelector("#assistantForm");
  const input = document.querySelector("#assistantInput");
  const privacyNote = document.querySelector("#assistantPrivacy");
  let enabled = false;
  let available = isAssistantAvailable();
  let greetingShown = false;
  let requestEpoch = 0;
  const pendingRequests = new Set();

  function readPreference() {
    try { return localStorage.getItem(STORAGE_KEY) === "true"; }
    catch { return false; }
  }

  function savePreference(value) {
    try { localStorage.setItem(STORAGE_KEY, String(value)); }
    catch { /* El asistente sigue funcionando durante esta sesión si el almacenamiento no está disponible. */ }
  }

  function stripAssistantFlagFromCurrentState() {
    const current = window.history.state;
    if (!current || current.assistantOpen !== true) return;
    const clean = { ...current };
    delete clean.assistantOpen;
    window.history.replaceState(clean, "");
  }

  function addAssistantHistoryEntry() {
    const current = window.history.state;
    if (current?.assistantOpen === true) return;
    const base = current?.hotelApp
      ? current
      : { hotelApp: true, view: document.querySelector(".view.is-active")?.id || "bienvenida", modal: null };
    window.history.pushState({ ...base, assistantOpen: true }, "");
  }

  function updateToggle() {
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute("aria-label", enabled ? "Cerrar asistente Gemini" : "Abrir asistente Gemini");
    toggleLabel.textContent = enabled ? "Cerrar asistente" : "Preguntar a Gemini";
    widget.hidden = !available;
    panel.hidden = !enabled || !available;
    panel.inert = !enabled || !available;
    if (privacyNote) {
      privacyNote.textContent = isValidWorkerUrl()
        ? "Se intenta enviar tu pregunta al Worker del proyecto; si no está disponible, se usa la guía local. No incluyas datos personales."
        : "Las respuestas se generan localmente; tus preguntas no se envían ni se guardan. No incluyas datos personales.";
    }
  }

  function appendMessage(text, author) {
    const row = document.createElement("div");
    row.className = `assistant-message assistant-message-${author}`;
    row.setAttribute("role", author === "assistant" ? "status" : "listitem");
    if (author === "assistant" && text === "Pensando…") row.classList.add("is-pending");
    populateMessage(row, text);
    messages.append(row);
    return row;
  }

  function populateMessage(row, text) {
    row.classList.remove("is-pending");
    row.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    row.append(paragraph);
  }

  function normalize(text) {
    return text.toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Base local de respaldo cuando el Worker remoto no está disponible.
  function findBestTopic(question) {
    const normalized = normalize(question);
    let bestTopic = null;
    let bestScore = 0;
    ASSISTANT_KNOWLEDGE.topics.forEach((topic) => {
      const score = topic.keywords.reduce((total, keyword) => total + (normalized.includes(normalize(keyword)) ? 1 : 0), 0);
      if (score > bestScore) { bestTopic = topic; bestScore = score; }
    });
    return bestTopic;
  }

  function resolveAssistantMessage(question) {
    const normalized = normalize(question);
    if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches)$/.test(normalized)) {
      return { answer: "¡Hola! Pregúntame por el hotel, el juego o la navegación de la web." };
    }
    if (/^(gracias|muchas gracias|perfecto gracias)$/.test(normalized)) {
      return { answer: "¡De nada! Si te surge otra duda, aquí tienes la guía rápida." };
    }
    return findBestTopic(question) || ASSISTANT_KNOWLEDGE.fallback;
  }

  function isAssistantAvailable(view = document.querySelector(".view.is-active")?.id, tab = document.querySelector("[data-info-tab].is-selected")?.dataset.infoTab) {
    if (view === "intro") return false;
    return !(view === "info" && ["canva", "video", "podcast"].includes(tab || "desarrollada"));
  }

  function isValidWorkerUrl() {
    if (!ASSISTANT_CONFIG.useRemoteWorker) return false;
    try { return new URL(ASSISTANT_CONFIG.workerUrl).protocol === "https:"; }
    catch { return false; }
  }

  function warnWorkerFallback(reason, error) {
    if (!ASSISTANT_CONFIG.debugWorkerErrors) return;
    if (error) console.warn("[Asistente Worker] " + reason + ". Se utilizará la respuesta local.", error);
    else console.warn("[Asistente Worker] " + reason + ". Se utilizará la respuesta local.");
  }

  async function resolveWithWorker(question, controller) {
    try {
      const response = await fetch(ASSISTANT_CONFIG.workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: controller?.signal
      });
      if (response.status !== 200) {
        warnWorkerFallback("Respuesta HTTP " + response.status);
        return null;
      }
      const payload = await response.json();
      const remoteAnswer = payload && [payload.answer, payload.text, payload.reply, payload.response]
        .find((value) => typeof value === "string" && value.trim().length > 0);
      if (remoteAnswer === undefined) {
        warnWorkerFallback("Respuesta JSON vacía; se esperaba answer, text, reply o response");
        return null;
      }
      // La respuesta del Worker se conserva tal cual: sin límite de longitud ni texto genérico local.
      return remoteAnswer;
    } catch (error) {
      if (!controller?.userCancelled) {
        warnWorkerFallback("Error de red, CORS o JSON", error);
      }
      return null;
    }
  }

  async function getAssistantReply(question, controller) {
    try {
      if (!isValidWorkerUrl()) {
        await new Promise((resolve) => window.setTimeout(resolve, 120));
        return resolveAssistantMessage(question);
      }
      // El POST se inicia antes de evaluar el tema local. La base local es solo respaldo.
      const remoteAnswer = await resolveWithWorker(question, controller);
      if (remoteAnswer !== null) {
        return { answer: remoteAnswer };
      }
      return resolveAssistantMessage(question);
    } finally {
      if (controller) pendingRequests.delete(controller);
    }
  }

  function sendQuestion(question) {
    const cleanQuestion = question.trim().slice(0, 320);
    if (!cleanQuestion || !enabled) return;
    appendMessage(cleanQuestion, "user");
    input.value = "";
    const loadingMessage = appendMessage("Pensando…", "assistant");
    const requestEpochAtStart = requestEpoch;

    let controller = null;
    if (typeof AbortController === "function") {
      try { controller = new AbortController(); }
      catch { controller = null; }
    }
    if (controller) pendingRequests.add(controller);
    getAssistantReply(cleanQuestion, controller).then((reply) => {
      if (!enabled || requestEpochAtStart !== requestEpoch) return;
      populateMessage(loadingMessage, reply.answer);
    }).catch(() => {
      // Defensa final: los fallos no técnicos tampoco deben bloquear el chat.
      if (controller) pendingRequests.delete(controller);
      if (enabled && requestEpochAtStart === requestEpoch) {
        const fallback = resolveAssistantMessage(cleanQuestion);
        populateMessage(loadingMessage, fallback.answer);
      }
    });
  }

  function sameVisibleRoute(state) {
    if (!state?.hotelApp) return false;
    const activeView = document.querySelector(".view.is-active")?.id;
    if (state.view !== activeView) return false;

    const modal = document.querySelector(".modal:not([hidden])");
    const visibleModal = modal?.id === "modalMaterial" ? "material" : modal?.id === "modalGuia" ? "guia" : null;
    if ((state.modal || null) !== visibleModal) return false;
    if (state.view === "info") {
      const selectedTab = document.querySelector("[data-info-tab].is-selected")?.dataset.infoTab || "desarrollada";
      if ((state.infoTab || "desarrollada") !== selectedTab) return false;
    }
    if (state.modal === "material") {
      const visibleIndex = Number(document.querySelector("#modalNumber")?.textContent.match(/\d+/)?.[0] || 1) - 1;
      if ((state.materialIndex ?? 0) !== visibleIndex) return false;
    }
    return true;
  }

  function setEnabled(value, { historyMode = "none", persist = true, restoreFocus = false } = {}) {
    const wasEnabled = enabled;
    enabled = Boolean(value);
    if (persist) savePreference(enabled);

    if (enabled && !wasEnabled) {
      if (!greetingShown) {
        appendMessage(GREETING, "assistant");
        greetingShown = true;
      }
      if (historyMode === "push") addAssistantHistoryEntry();
    } else if (!enabled && wasEnabled) {
      requestEpoch++;
      pendingRequests.forEach((controller) => { controller.userCancelled = true; controller.abort(); });
      pendingRequests.clear();
      messages.replaceChildren();
      greetingShown = false;
      if (historyMode === "replace") stripAssistantFlagFromCurrentState();
    }

    updateToggle();
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  function handleBackNavigation(event) {
    const state = event.state;
    if (state?.assistantOpen === true) {
      // Forward navigation can restore the assistant only if the user still has it enabled.
      if (!enabled && readPreference()) setEnabled(true, { historyMode: "none", persist: false });
      return;
    }
    if (!enabled) return;

    const sameRoute = sameVisibleRoute(state);
    setEnabled(false, { historyMode: "none", persist: true, restoreFocus: true });
    // When only the assistant entry was popped, avoid re-rendering the same view and resetting scroll.
    if (sameRoute) event.stopImmediatePropagation();
  }

  toggle.addEventListener("click", () => {
    if (enabled) setEnabled(false, { historyMode: "replace" });
    else setEnabled(true, { historyMode: "push" });
  });
  closeButton.addEventListener("click", () => setEnabled(false, { historyMode: "replace", restoreFocus: true }));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendQuestion(input.value);
  });
  window.addEventListener("popstate", handleBackNavigation, true);
  window.addEventListener("hotel:viewchange", (event) => {
    available = isAssistantAvailable(event.detail?.view, event.detail?.infoTab);
    updateToggle();
  });

  // Por defecto queda apagado; si el usuario lo dejó activo, se restaura al cargar la página.
  setEnabled(readPreference(), { historyMode: readPreference() ? "push" : "none", persist: false });
})();
