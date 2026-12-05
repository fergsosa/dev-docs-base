// Copia al portapapeles los bloques de código marcados con "copy" en el Markdown.
const COPIED_CLASS = "is-copied";
const LABEL_DEFAULT = "Copiar";
const LABEL_COPIED = "Copiado";
const RESET_DELAY = 2000;

const timers = new WeakMap();

function initCopyCode(contentSelector = ".page-content") {
  const $content = document.querySelector(contentSelector);

  if (!$content) {
    console.error("initCopyCode: falta el contenido de la página.");
    return;
  }

  if (!navigator.clipboard) {
    console.error("initCopyCode: el navegador no expone el portapapeles.");
    return;
  }

  $content.addEventListener("click", (event) => {
    const $button = event.target.closest("[data-copy-code]");
    if (!$button) return;

    const $code = $button.closest(".code-block")?.querySelector("code");
    if (!$code) return;

    copyText($code.textContent.trimEnd(), $button);
  });
}

const copyText = async (text, $button) => {
  $button.disabled = true;

  try {
    await navigator.clipboard.writeText(text);
    setCopiedState($button, true);
  } catch (error) {
    console.error("initCopyCode:", error);
  } finally {
    $button.disabled = false;
  }
};

const setCopiedState = ($button, isCopied) => {
  const $label = $button.querySelector(".code-block-label");

  $button.classList.toggle(COPIED_CLASS, isCopied);
  $button.setAttribute("aria-label", isCopied ? "Código copiado" : "Copiar código");

  if ($label) $label.textContent = isCopied ? LABEL_COPIED : LABEL_DEFAULT;

  clearTimeout(timers.get($button));

  if (isCopied) {
    timers.set($button, setTimeout(() => setCopiedState($button, false), RESET_DELAY));
  }
};

export default initCopyCode;
