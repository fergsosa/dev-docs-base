// Navegación jerárquica: acordeones del sidebar, enlace activo y apertura automática.
const ACTIVE_CLASS = "is-active";
const OPEN_CLASS = "is-open";

const initNav = () => {
  const $nav = document.querySelector("[data-nav]");

  if (!$nav) {
    console.error("initNav: falta la navegación del sidebar.");
    return;
  }

  const $links = [...$nav.querySelectorAll("[data-nav-link]")];
  const $summaries = [...$nav.querySelectorAll("[data-nav-toggle]")];

  const currentPath = location.pathname
    .split("/")
    .filter(Boolean)
    .pop();

  const setActiveLink = () => {
    let $detalleActivo = null;

    for (const $link of $links) {
      const href = new URL($link.href, location.origin).pathname
        .split("/")
        .filter(Boolean)
        .pop();
      const isActive = href === currentPath;
      const $item = $link.closest("li");

      $link.classList.toggle(ACTIVE_CLASS, isActive);

      if (isActive) {
        $link.setAttribute("aria-current", "page");
      } else {
        $link.removeAttribute("aria-current");
      }

      if ($item) {
        $item.classList.toggle(ACTIVE_CLASS, isActive);
      }

      if (isActive) {
        $detalleActivo = $link.closest("details");
      }
    }

    // Cerrar todos los acordeones y abrir solo el que contiene el enlace activo.
    // Se hace después del bucle para que un enlace no-activo de la misma
    // categoría no cierre el acordeón del activo.
    for (const $details of $nav.querySelectorAll("details")) {
      const isOpen = $details === $detalleActivo;
      $details.open = isOpen;
      $details.classList.toggle(OPEN_CLASS, isOpen);
    }
  };

  const onToggle = (event) => {
    const $summary = event.target.closest("[data-nav-toggle]");
    if (!$summary) return;

    const $details = $summary.closest("details");
    if (!$details) return;

    $details.classList.toggle(OPEN_CLASS, $details.open);
  };

  for (const $summary of $summaries) {
    $summary.addEventListener("click", onToggle);
  }

  setActiveLink();
};

// Cierra todos los acordeones del sidebar y vuelve a abrir el que contiene
// el enlace activo, si existe. Se usa al cambiar de tema para dejar el
// sidebar coherente con el documento actual.
const cerrarAcordeonesYAbrirActivo = () => {
  const $nav = document.querySelector("[data-nav]");
  if (!$nav) return;

  const currentPath = location.pathname
    .split("/")
    .filter(Boolean)
    .pop();

  for (const $details of $nav.querySelectorAll("details")) {
    $details.open = false;
    $details.classList.remove(OPEN_CLASS);
  }

  for (const $link of $nav.querySelectorAll("[data-nav-link]")) {
    const href = new URL($link.href, location.origin).pathname
      .split("/")
      .filter(Boolean)
      .pop();
    if (href === currentPath) {
      const $details = $link.closest("details");
      if ($details) {
        $details.open = true;
        $details.classList.add(OPEN_CLASS);
      }
      break;
    }
  }
};

export { cerrarAcordeonesYAbrirActivo };
export default initNav;
