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
    for (const $link of $links) {
      const href = new URL($link.href, location.origin).pathname
        .split("/")
        .filter(Boolean)
        .pop();
      const isActive = href === currentPath;
      const $item = $link.closest("li");

      $link.classList.toggle(ACTIVE_CLASS, isActive);
      $link.setAttribute("aria-current", isActive ? "page" : undefined);

      if ($item) {
        $item.classList.toggle(ACTIVE_CLASS, isActive);
      }

      // Abrir el acordeón que contiene el enlace activo.
      const $details = $link.closest("details");
      if ($details) {
        $details.open = isActive;
        $details.classList.toggle(OPEN_CLASS, isActive);
      }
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

export default initNav;
