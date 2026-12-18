/* Sidebar móvil: abre/cierra el menú de navegación en pantallas pequeñas. */
const OPEN_CLASS = "is-open";
const MOBILE_QUERY = "(max-width: 1022px)";

function initSidebar() {
  const $sidebar = document.querySelector("[data-sidebar]");
  const $openButton = document.querySelector("[data-sidebar-open]");
  const $overlay = document.querySelector("[data-sidebar-overlay]");
  const $nav = $sidebar?.querySelector("[data-nav]");

  if (!$sidebar || !$openButton || !$overlay || !$nav) {
    console.error("initSidebar: faltan nodos de la sidebar móvil.");
    return;
  }

  const $mobileQuery = matchMedia(MOBILE_QUERY);

  const setOpen = (isOpen) => {
    const isMobile = $mobileQuery.matches;
    const visible = isOpen && isMobile;

    $sidebar.classList.toggle(OPEN_CLASS, visible);
    $overlay.classList.toggle(OPEN_CLASS, visible);
    $overlay.hidden = !visible;
    $openButton.setAttribute("aria-expanded", String(visible));
    $openButton.setAttribute("aria-label", visible ? "Cerrar menú" : "Abrir menú");
    $sidebar.setAttribute("aria-hidden", String(isMobile && !visible));
  };

  const closeSidebar = () => setOpen(false);

  const onToggle = () => setOpen(!$sidebar.classList.contains(OPEN_CLASS));

  const onOverlay = () => closeSidebar();

  const onKeydown = (event) => {
    if (event.key === "Escape") closeSidebar();
  };

  const onNavClick = (event) => {
    const $link = event.target.closest("a");
    if ($link) closeSidebar();
  };

  const onSidebarClick = (event) => {
    const $interactive = event.target.closest("a, button, input, summary, label");
    if (!$interactive) closeSidebar();
  };

  const onBreakpointChange = () => {
    if (!$mobileQuery.matches) {
      closeSidebar();
      $sidebar.removeAttribute("aria-hidden");
      return;
    }

    setOpen(false);
  };

  $openButton.addEventListener("click", onToggle);
  $overlay.addEventListener("click", onOverlay);
  document.addEventListener("keydown", onKeydown);
  $nav.addEventListener("click", onNavClick);
  $sidebar.addEventListener("click", onSidebarClick);
  $mobileQuery.addEventListener("change", onBreakpointChange);

  onBreakpointChange();
}

export default initSidebar;
