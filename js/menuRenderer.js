import { sanitizeText, isValidUrl } from "./validators.js";

/**
 * Renderizado dinámico del menú de navegación y panel de administración.
 */

export function renderNavigationMenu({ items, container, onEventLog, onCloseMobile, customActions }) {
  container.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "menu-item";

    const safeName = sanitizeText(item.nombre);
    const safeIcon = sanitizeText(item.icono || "");
    const hasSubmenu =
      item.tipo === "submenu" && Array.isArray(item.submenu) && item.submenu.length > 0;

    if (hasSubmenu) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = `${safeIcon ? `<span>${safeIcon}</span>` : ""}<span>${safeName}</span> <span>▾</span>`;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = li.classList.contains("open");
        document.querySelectorAll(".menu-item.open").forEach((el) => {
          if (el !== li) el.classList.remove("open");
        });
        li.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
        onEventLog(`Submenú "${item.nombre}" ${!isOpen ? "abierto" : "cerrado"}.`);
      });

      const subUl = document.createElement("ul");
      subUl.className = "submenu";

      item.submenu.forEach((sub) => {
        const subLi = document.createElement("li");
        const subLink = document.createElement("a");
        subLink.className = "menu-link";
        subLink.href = isValidUrl(sub.enlace) ? sub.enlace : "#";

        if (sub.enlace && sub.enlace.startsWith("http")) {
          subLink.target = "_blank";
          subLink.rel = "noopener noreferrer";
        }

        subLink.innerHTML = `${sub.icono ? `<span>${sanitizeText(sub.icono)}</span>` : ""}<span>${sanitizeText(sub.nombre)}</span>`;
        subLink.addEventListener("click", () => {
          onEventLog(`Navegando a subopción "${sub.nombre}" (${sub.enlace}).`);
          onCloseMobile();
        });

        subLi.appendChild(subLink);
        subUl.appendChild(subLi);
      });

      li.appendChild(btn);
      li.appendChild(subUl);
    } else {
      const link = document.createElement("a");
      link.className = "menu-link";
      link.href = isValidUrl(item.enlace) ? item.enlace : "#";

      if (item.enlace && item.enlace.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      link.innerHTML = `${safeIcon ? `<span>${safeIcon}</span>` : ""}<span>${safeName}</span>`;

      link.addEventListener("click", (e) => {
        if (item.tipo === "accion" && item.accion && customActions[item.accion]) {
          e.preventDefault();
          customActions[item.accion](item);
        } else {
          onEventLog(`Evento en "${item.nombre}" -> enlace "${item.enlace}".`);
        }
        onCloseMobile();
      });

      li.appendChild(link);
    }

    container.appendChild(li);
  });
}

export function renderAdminItems({ items, container, onEdit, onDelete }) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `<p class="empty-msg">No hay opciones en el menú.</p>`;
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "item-row";

    const subCount = Array.isArray(item.submenu) ? ` • ${item.submenu.length} subopción(es)` : "";
    row.innerHTML = `
      <div class="item-meta">
        <strong>#${item.id} ${sanitizeText(item.icono || "")} ${sanitizeText(item.nombre)}</strong>
        <small>${sanitizeText(item.enlace)} (${sanitizeText(item.tipo)}${subCount})</small>
      </div>
      <div class="row-actions">
        <button type="button" class="btn-secondary" data-edit="${item.id}">Editar</button>
        <button type="button" class="btn-danger" data-delete="${item.id}">Eliminar</button>
      </div>
    `;

    row.querySelector("[data-edit]").addEventListener("click", () => onEdit(item.id));
    row.querySelector("[data-delete]").addEventListener("click", () => onDelete(item.id));
    container.appendChild(row);
  });
}
