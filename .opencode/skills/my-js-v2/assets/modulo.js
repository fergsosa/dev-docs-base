// [EJ-modulo-1] js/feature.js: constantes → function principal → helpers en flecha → export al final
const API_URL = "./data/data.json";

function initFeature(buttonId, contentId) {
  const $button = document.getElementById(buttonId);
  const $content = document.getElementById(contentId);

  if (!$button || !$content) {
    console.error("initFeature: falta un elemento en el DOM.");
    return;
  }

  const loadData = async () => {
    try {
      // desactiva el control, carga los datos y los renderiza
    } catch (error) {
      console.error("initFeature:", error);
      // avisa del error en la interfaz
    } finally {
      // reactiva el control
    }
  };

  $button.addEventListener("click", loadData);
}

const loadItems = async (url) => {
  // fetch, si !response.ok lanza Error con el status, devuelve response.json()
};

const createItem = (item) => {
  // crea el nodo de un item; el texto va con textContent
};

const renderItems = (items, $list) => {
  // sin items → mensaje de vacío; si hay, DocumentFragment + replaceChildren
};

export default initFeature;
