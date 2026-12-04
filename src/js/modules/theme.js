// Tema claro/oscuro: alterna data-theme en <html> y recuerda la elección.
const STORAGE_KEY = "theme";
const LABELS = {
  light: "Cambiar a tema oscuro",
  dark: "Cambiar a tema claro",
};

import { cerrarAcordeonesYAbrirActivo } from "./nav.js";

function initTheme() {
  const $toggle = document.querySelector("[data-theme-toggle]");

  if (!$toggle) {
    console.error("initTheme: falta el botón de tema.");
    return;
  }

  const getTheme = () =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light";

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    $toggle.setAttribute("aria-label", LABELS[theme]);
    $toggle.setAttribute("aria-pressed", String(theme === "dark"));
  };

  const onToggle = () => {
    const theme = getTheme() === "dark" ? "light" : "dark";

    applyTheme(theme);
    localStorage.setItem(STORAGE_KEY, theme);
    cerrarAcordeonesYAbrirActivo();
  };

  applyTheme(getTheme());
  $toggle.addEventListener("click", onToggle);
}

export default initTheme;
