/**
 * Capa de acceso a datos para el menú dinámico.
 * Carga la estructura desde data/menu.json con respaldo local.
 */

export const DEFAULT_MENU_DATA = {
  menu: [
    { id: 1, nombre: "Inicio", enlace: "#inicio", icono: "🏠", tipo: "enlace" },
    {
      id: 2,
      nombre: "Destinos",
      enlace: "#destinos",
      icono: "🌴",
      tipo: "submenu",
      submenu: [
        { id: 21, nombre: "Playas y Costas", enlace: "#playas", icono: "🏖️", tipo: "enlace" },
        { id: 22, nombre: "Montañas y Ecoturismo", enlace: "#montanas", icono: "⛰️", tipo: "enlace" }
      ]
    },
    { id: 3, nombre: "Reservas", enlace: "#reservas", icono: "📅", tipo: "accion", accion: "abrirAlertaReserva" },
    { id: 4, nombre: "Contacto", enlace: "#contacto", icono: "✉️", tipo: "enlace" }
  ]
};

export async function fetchMenuData(url = "./data/menu.json") {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (data && Array.isArray(data.menu)) {
      return data.menu;
    }
    return structuredClone(DEFAULT_MENU_DATA.menu);
  } catch {
    // Respaldo automático si se abre index.html sin servidor HTTP local
    return structuredClone(DEFAULT_MENU_DATA.menu);
  }
}
