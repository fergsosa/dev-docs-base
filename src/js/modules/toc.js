// Marca en el índice la sección visible del contenido.
const ACTIVE_CLASS = "is-active";
// const ACTIVE_VIEWPORT_RATIO = 0.15;
const ACTIVE_VIEWPORT_RATIO = 0.35;

function initToc(
  tocSelector = ".site-toc",
  contentSelector = ".page-content",
  headerSelector = ".site-header",
) {
  const $toc = document.querySelector(tocSelector);
  const $content = document.querySelector(contentSelector);
  const $header = document.querySelector(headerSelector);

  if (!$toc || !$content || !$header) {
    console.error("initToc: falta el índice, el contenido o el header.");
    return;
  }

  const $links = [...$toc.querySelectorAll("[data-toc-link]")];
  const $headings = [...$content.querySelectorAll("h2[id]")];

  if ($headings.length === 0) return;

  const getOffset = () =>
    Math.max($header.offsetHeight, window.innerHeight * ACTIVE_VIEWPORT_RATIO);

  const setActiveLink = () => {
    const offset = getOffset();
    let activeId = $headings[0].id;

    for (const $heading of $headings) {
      if ($heading.getBoundingClientRect().top <= offset)
        activeId = $heading.id;
    }

    for (const $link of $links) {
      const isActive = $link.hash === `#${activeId}`;
      const $item = $link.closest("li");

      $item.classList.toggle(ACTIVE_CLASS, isActive);

      if (isActive) {
        $link.setAttribute("aria-current", "location");
      } else {
        $link.removeAttribute("aria-current");
      }
    }
  };

  let frame = 0;

  const onScroll = () => {
    if (frame) return;

    frame = requestAnimationFrame(() => {
      frame = 0;
      setActiveLink();
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  setActiveLink();
}

export default initToc;
