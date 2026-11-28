import { sanitizeText, isValidUrl, getAllIds } from "./validators.js";
import { fetchMenuData, DEFAULT_MENU_DATA } from "./menuService.js";
import { renderNavigationMenu, renderAdminItems } from "./menuRenderer.js";

const state = {
  items: [],
  editingId: null
};

const elements = {
  dynamicMenu: document.getElementById("dynamicMenu"),
  adminItemsList: document.getElementById("adminItemsList"),
  jsonRawEditor: document.getElementById("jsonRawEditor"),
  menuForm: document.getElementById("menuForm"),
  formTitle: document.getElementById("formTitle"),
  submitBtn: document.getElementById("submitBtn"),
  cancelEditBtn: document.getElementById("cancelEditBtn"),
  optId: document.getElementById("optId"),
  optIcono: document.getElementById("optIcono"),
  optNombre: document.getElementById("optNombre"),
  optTipo: document.getElementById("optTipo"),
  optEnlace: document.getElementById("optEnlace"),
  optSubmenu: document.getElementById("optSubmenu"),
  submenuGroup: document.getElementById("submenuGroup"),
  feedbackMsg: document.getElementById("feedbackMsg"),
  eventLog: document.getElementById("eventLog"),
  applyJsonBtn: document.getElementById("applyJsonBtn"),
  resetJsonBtn: document.getElementById("resetJsonBtn"),
  hamburgerBtn: document.getElementById("hamburgerBtn"),
  mainNav: document.getElementById("mainNav")
};

function showFeedback(message, type = "success") {
  elements.feedbackMsg.textContent = message;
  elements.feedbackMsg.className = `feedback ${type}`;
}

function logEvent(text) {
  elements.eventLog.innerHTML = `<strong>Estado / Eventos:</strong> ${sanitizeText(text)}`;
}

function closeMobileNav() {
  elements.mainNav.classList.remove("active");
  elements.hamburgerBtn.setAttribute("aria-expanded", "false");
}

const customActions = {
  abrirAlertaReserva: (item) => {
    logEvent(`Función ejecutada: Abriendo asistente de reservas desde "${item.nombre}".`);
    alert(`🌴 Asistente de Reservas — Explora RD\nHas activado la opción "${item.nombre}".`);
  }
};

function syncJsonEditor() {
  elements.jsonRawEditor.value = JSON.stringify({ menu: state.items }, null, 2);
}

function refreshUI() {
  renderNavigationMenu({
    items: state.items,
    container: elements.dynamicMenu,
    onEventLog: logEvent,
    onCloseMobile: closeMobileNav,
    customActions
  });

  renderAdminItems({
    items: state.items,
    container: elements.adminItemsList,
    onEdit: startEdit,
    onDelete: deleteItem
  });

  syncJsonEditor();
}

function toggleSubmenuField() {
  const isSub = elements.optTipo.value === "submenu";
  elements.submenuGroup.style.display = isSub ? "flex" : "none";
}

function resetForm() {
  state.editingId = null;
  elements.formTitle.textContent = "Agregar opción al menú";
  elements.submitBtn.textContent = "Guardar opción";
  elements.cancelEditBtn.style.display = "none";
  elements.optId.disabled = false;
  elements.menuForm.reset();
  toggleSubmenuField();
}

function startEdit(id) {
  const item = state.items.find((x) => Number(x.id) === Number(id));
  if (!item) return;

  state.editingId = item.id;
  elements.formTitle.textContent = `Editando opción #${item.id}`;
  elements.submitBtn.textContent = "Actualizar opción";
  elements.cancelEditBtn.style.display = "inline-block";

  elements.optId.value = item.id;
  elements.optId.disabled = true;
  elements.optNombre.value = item.nombre;
  elements.optIcono.value = item.icono || "";
  elements.optEnlace.value = item.enlace;
  elements.optTipo.value = item.tipo || "enlace";

  toggleSubmenuField();
  if (Array.isArray(item.submenu)) {
    elements.optSubmenu.value = item.submenu.map((s) => `${s.nombre}|${s.enlace}`).join("\n");
  } else {
    elements.optSubmenu.value = "";
  }
}

function deleteItem(id) {
  state.items = state.items.filter((x) => Number(x.id) !== Number(id));
  if (Number(state.editingId) === Number(id)) {
    resetForm();
  }
  refreshUI();
  showFeedback(`Opción #${id} eliminada dinámicamente.`, "success");
  logEvent(`Se eliminó la opción con ID ${id}.`);
}

function handleFormSubmit(e) {
  e.preventDefault();

  const id = Number(elements.optId.value);
  const nombre = sanitizeText(elements.optNombre.value);
  const icono = sanitizeText(elements.optIcono.value);
  const enlace = elements.optEnlace.value.trim();
  const tipo = elements.optTipo.value;

  if (!Number.isInteger(id) || id <= 0) {
    return showFeedback("El ID debe ser un número entero positivo.", "error");
  }
  if (!nombre) {
    return showFeedback("El nombre de la opción es obligatorio.", "error");
  }
  if (!isValidUrl(enlace)) {
    return showFeedback("Ingresa un enlace válido (#seccion, /ruta o https://...).", "error");
  }

  const existingIds = getAllIds(state.items, state.editingId);
  if (existingIds.has(id)) {
    return showFeedback(`Ya existe una opción con el ID ${id}. Debe ser único.`, "error");
  }

  const newEntry = { id, nombre, enlace, icono, tipo };

  if (tipo === "accion") {
    newEntry.accion = "abrirAlertaReserva";
  }

  if (tipo === "submenu") {
    const rawLines = elements.optSubmenu.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const submenu = [];
    for (let i = 0; i < rawLines.length; i++) {
      const [subNombreRaw, subEnlaceRaw] = rawLines[i].split("|");
      const subNombre = sanitizeText(subNombreRaw);
      const subEnlace = (subEnlaceRaw || "").trim();

      if (!subNombre || !isValidUrl(subEnlace)) {
        return showFeedback(
          `Subopción inválida en línea ${i + 1}. Usa el formato: Nombre|#enlace`,
          "error"
        );
      }

      submenu.push({
        id: id * 10 + (i + 1),
        nombre: subNombre,
        enlace: subEnlace,
        icono: "▸",
        tipo: "enlace"
      });
    }
    newEntry.submenu = submenu;
  }

  if (state.editingId !== null) {
    state.items = state.items.map((item) =>
      Number(item.id) === Number(state.editingId) ? newEntry : item
    );
    showFeedback(`Opción "${nombre}" actualizada sin recargar la página.`, "success");
    logEvent(`Opción #${id} ("${nombre}") actualizada.`);
  } else {
    state.items.push(newEntry);
    showFeedback(`Opción "${nombre}" agregada al menú.`, "success");
    logEvent(`Nueva opción #${id} ("${nombre}") agregada.`);
  }

  resetForm();
  refreshUI();
}

function handleApplyRawJson() {
  try {
    const parsed = JSON.parse(elements.jsonRawEditor.value);
    if (!parsed || !Array.isArray(parsed.menu)) {
      return showFeedback('El JSON debe tener la propiedad raíz "menu" como un arreglo.', "error");
    }

    const seenIds = new Set();
    for (const item of parsed.menu) {
      if (!item.id || !item.nombre || !isValidUrl(item.enlace)) {
        return showFeedback("Cada opción del JSON debe tener id, nombre y un enlace válido.", "error");
      }
      if (seenIds.has(Number(item.id))) {
        return showFeedback(`ID duplicado encontrado en el JSON: ${item.id}.`, "error");
      }
      seenIds.add(Number(item.id));
    }

    state.items = parsed.menu;
    refreshUI();
    showFeedback("Estructura JSON aplicada dinámicamente.", "success");
    logEvent("Menú actualizado directamente desde el editor JSON.");
  } catch {
    showFeedback("JSON inválido: revisa las comas, llaves o comillas.", "error");
  }
}

function handleResetJson() {
  state.items = structuredClone(DEFAULT_MENU_DATA.menu);
  resetForm();
  refreshUI();
  showFeedback("Menú restaurado a los valores iniciales.", "success");
  logEvent("Menú restaurado a configuración inicial.");
}

function bindEvents() {
  elements.optTipo.addEventListener("change", toggleSubmenuField);
  elements.cancelEditBtn.addEventListener("click", resetForm);
  elements.menuForm.addEventListener("submit", handleFormSubmit);
  elements.applyJsonBtn.addEventListener("click", handleApplyRawJson);
  elements.resetJsonBtn.addEventListener("click", handleResetJson);

  elements.hamburgerBtn.addEventListener("click", () => {
    const isActive = elements.mainNav.classList.toggle("active");
    elements.hamburgerBtn.setAttribute("aria-expanded", String(isActive));
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".menu-item.open").forEach((el) => el.classList.remove("open"));
  });
}

async function init() {
  bindEvents();
  state.items = await fetchMenuData("./data/menu.json");
  refreshUI();
}

init();
