// Buscador del sidebar: filtra la navegación por nombre (título) usando el índice generado.
const SEARCH_DELAY = 120;
const OPEN_CLASS = "is-open";

const normalizeText = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase();

const isPage = (value) => typeof value?.title === "string"
  && typeof value?.url === "string";

const getTerms = (query) => normalizeText(query).split(/\s+/).filter(Boolean);

function initSearch() {
  const $search = document.querySelector("[data-search]");

  if (!$search) {
    console.error("initSearch: falta el buscador del sidebar.");
    return;
  }

  const $form = $search.querySelector("[data-search-form]");
  const $input = $search.querySelector("[data-search-input]");
  const $status = $search.querySelector("[data-search-status]");
  const $nav = $search.querySelector("[data-nav]");
  const searchIndexUrl = $form?.dataset.searchIndex;

  if (!$form || !$input || !$status || !$nav || !searchIndexUrl) {
    console.error("initSearch: faltan nodos del buscador.");
    return;
  }

  const $links = [...$nav.querySelectorAll("[data-nav-link]")].map(($link) => ({
    $item: $link.closest("li"),
    url: $link.dataset.navUrl ?? "",
  }));
  const $categories = [...$nav.querySelectorAll(".nav-category")];

  let pages = new Map();
  let indexPromise = null;
  let isIndexLoaded = false;
  let searchId = 0;
  let timer = 0;
  let isFiltering = false;
  let openState = new Map();

  const loadIndex = async () => {
    if (isIndexLoaded) return pages;
    if (indexPromise) return indexPromise;

    indexPromise = fetch(searchIndexUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`No se pudo cargar el índice (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        pages = new Map(
          (Array.isArray(data) ? data : [])
            .filter(isPage)
            .map((page) => [page.url, normalizeText(page.title)]),
        );
        isIndexLoaded = true;
        indexPromise = null;
        return pages;
      })
      .catch((error) => {
        indexPromise = null;
        throw error;
      });

    return indexPromise;
  };

  const setCategoryOpen = ($category, isOpen) => {
    $category.open = isOpen;
    $category.classList.toggle(OPEN_CLASS, isOpen);
  };

  const resetNav = () => {
    for (const { $item } of $links) $item.hidden = false;

    for (const $category of $categories) {
      $category.hidden = false;
      if (isFiltering)
        setCategoryOpen($category, openState.get($category) ?? false);
    }

    isFiltering = false;
    openState = new Map();
    $status.hidden = true;
    $status.textContent = "";
  };

  const startFiltering = () => {
    if (isFiltering) return;
    openState = new Map($categories.map(($category) => [$category, $category.open]));
    isFiltering = true;
  };

  const filterNav = (terms) => {
    startFiltering();

    let matches = 0;

    for (const { $item, url } of $links) {
      const haystack = pages.get(url) ?? "";
      const isMatch = haystack !== "" && terms.every((term) => haystack.includes(term));

      $item.hidden = !isMatch;
      if (isMatch) matches += 1;
    }

    for (const $category of $categories) {
      const hasMatch = [...$category.querySelectorAll("[data-nav-link]")]
        .some(($link) => !$link.closest("li").hidden);

      $category.hidden = !hasMatch;
      setCategoryOpen($category, hasMatch);
    }

    $status.hidden = false;
    $status.textContent = matches === 0
      ? "Sin resultados."
      : `${matches} resultado${matches === 1 ? "" : "s"}`;
  };

  const runSearch = async () => {
    const query = $input.value.trim();
    const currentId = ++searchId;

    if (!query) {
      resetNav();
      return;
    }

    $status.hidden = false;
    $status.textContent = "Filtrando…";

    try {
      await loadIndex();
      if (currentId !== searchId) return;
      filterNav(getTerms(query));
    } catch (error) {
      if (currentId !== searchId) return;
      console.error("initSearch:", error);
      resetNav();
      $status.hidden = false;
      $status.textContent = "No se pudo cargar el buscador.";
    }
  };

  const onInput = () => {
    clearTimeout(timer);
    timer = setTimeout(runSearch, SEARCH_DELAY);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    clearTimeout(timer);
    runSearch();
  };

  $input.addEventListener("input", onInput);
  $form.addEventListener("submit", onSubmit);
}

export default initSearch;
