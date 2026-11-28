/**
 * Utilidades de validación y sanitización de entradas
 * Previene inyecciones HTML/XSS y asegura integridad de IDs y enlaces.
 */

export function sanitizeText(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
    .trim();
}

export function isValidUrl(url) {
  const value = String(url ?? "").trim();
  if (!value) return false;

  if (value.startsWith("#") || value.startsWith("/")) {
    return !/javascript:/i.test(value);
  }

  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getAllIds(items, ignoreId = null) {
  const ids = new Set();
  for (const item of items) {
    if (Number(item.id) !== Number(ignoreId)) {
      ids.add(Number(item.id));
    }
    if (Array.isArray(item.submenu)) {
      for (const sub of item.submenu) {
        if (Number(sub.id) !== Number(ignoreId)) {
          ids.add(Number(sub.id));
        }
      }
    }
  }
  return ids;
}
