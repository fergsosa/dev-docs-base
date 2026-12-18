// Navegación jerárquica: acordeones del sidebar, enlace activo y apertura de ancestros.
const ACTIVE_CLASS = "is-active";
const OPEN_CLASS = "is-open";

const getPathSegments = () => location.pathname.split("/").filter(Boolean);

const matchesUrl = (url, pathSegments) => {
  const parts = url.split("/");

  return parts.every(
    (part, index) =>
      pathSegments[pathSegments.length - parts.length + index] === part,
  );
};

const setOpen = ($details, isOpen) => {
  $details.open = isOpen;
  $details.classList.toggle(OPEN_CLASS, isOpen);
};

const openAncestors = ($link) => {
  let $details = $link.closest("details");

  while ($details) {
    setOpen($details, true);
    $details = $details.parentElement?.closest("details") ?? null;
  }
};

const openActiveDetails = (pathSegments, $links) => {
  for (const $link of $links) {
    if (!matchesUrl($link.dataset.navUrl ?? "", pathSegments)) continue;
    openAncestors($link);
    return;
  }
};

function initNav() {
  const $nav = document.querySelector("[data-nav]");

  if (!$nav) {
    console.error("initNav: falta la navegación del sidebar.");
    return;
  }

  const $links = [...$nav.querySelectorAll("[data-nav-link]")];
  const $detailsList = [...$nav.querySelectorAll("details")];

  const setActiveLink = () => {
    const pathSegments = getPathSegments();

    for (const $details of $detailsList) setOpen($details, false);

    for (const $link of $links) {
      const isActive = matchesUrl($link.dataset.navUrl ?? "", pathSegments);
      const $item = $link.closest("li");

      $link.classList.toggle(ACTIVE_CLASS, isActive);

      if (isActive) $link.setAttribute("aria-current", "page");
      else $link.removeAttribute("aria-current");

      if ($item) $item.classList.toggle(ACTIVE_CLASS, isActive);
    }

    openActiveDetails(pathSegments, $links);
  };

  const onToggle = (event) => {
    const $summary = event.target.closest("[data-nav-toggle]");
    if (!$summary) return;

    const $details = $summary.closest("details");
    if (!$details) return;

    setOpen($details, $details.open);
  };

  $nav.addEventListener("click", onToggle);
  setActiveLink();
}

// Cierra todos los acordeones y vuelve a abrir los ancestros del enlace activo.
const cerrarAcordeonesYAbrirActivo = () => {
  const $nav = document.querySelector("[data-nav]");
  if (!$nav) return;

  const pathSegments = getPathSegments();
  const $detailsList = [...$nav.querySelectorAll("details")];
  const $links = [...$nav.querySelectorAll("[data-nav-link]")];

  for (const $details of $detailsList) setOpen($details, false);
  openActiveDetails(pathSegments, $links);
};

export { cerrarAcordeonesYAbrirActivo };
export default initNav;
