const Products = (() => {

  let products = [];
  let ingredientes = [];

  let currentProduct = null;
  let qty = 1;

  let selectedIngredientes = new Set();
  let selectedExtras = new Set();

  async function loadProducts() {

    const grid =
      document.getElementById('productsGrid');

    if (!grid) return;

    grid.innerHTML =
      `
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Cargando menú...</p>
      </div>
      `;

    try {

      const data =
        await apiRequest('/products?disponible=true');

      products =
        data.productos || [];

      const ingData =
        await apiRequest('/products/ingredientes');

      ingredientes =
        ingData.ingredientes || [];

      filterAndRender('all');

    } catch (error) {

      console.error(error);

      grid.innerHTML =
        `
        <div class="loading-state" style="color: var(--red);">
          <p>No se pudo cargar el menú</p>
          <small>${error.message}</small>
        </div>
        `;

    }

  }

  function filterAndRender(cat = 'all') {

    const grid =
      document.getElementById('productsGrid');

    if (!grid) return;

    let lista = products;

    if (cat && cat !== 'all') {
      lista =
        products.filter(
          producto =>
            String(producto.categoria_id) === String(cat)
        );
    }

    if (lista.length === 0) {
      grid.innerHTML =
        `
        <div class="loading-state">
          <p>No hay productos disponibles</p>
        </div>
        `;
      return;
    }

    grid.innerHTML =
      lista.map(producto => {

        const emoji =
          getCategoryEmoji(producto.categoria_id);

        return `
          <article class="product-card">

            <div class="product-img">
              <span style="font-size:72px;">
                ${emoji}
              </span>

              ${
                producto.destacado
                  ? '<span class="product-badge">⭐ Destacado</span>'
                  : ''
              }
            </div>

            <div class="product-info">

              <div class="product-category">
                ${producto.categoria?.icono || emoji}
                ${producto.categoria?.nombre || ''}
              </div>

              <h3 class="product-name">
                ${producto.nombre}
              </h3>

              <p class="product-desc">
                ${producto.descripcion || ''}
              </p>

              <div class="product-footer">

                <strong class="product-price">
                  ${formatMXN(producto.precio)}
                </strong>

                <button
                  class="product-add-btn"
                  type="button"
                  onclick="Products.openCustomize('${producto.id}')"
                >
                  +
                </button>

              </div>

            </div>

          </article>
        `;

      }).join('');

  }

  function openCustomize(id) {

    currentProduct =
      products.find(producto => producto.id === id);

    if (!currentProduct) return;

    qty = 1;
    selectedIngredientes = new Set();
    selectedExtras = new Set();

    document.getElementById('modalProductName').textContent =
      currentProduct.nombre;

    document.getElementById('modalEmoji').textContent =
      getCategoryEmoji(currentProduct.categoria_id);

    document.getElementById('modalPrice').textContent =
      formatMXN(currentProduct.precio);

    document.getElementById('qtyValue').textContent =
      qty;

    const notas =
      document.getElementById('itemNotas');

    if (notas) notas.value = '';

    renderIngredientes();

    document.getElementById('customizeOverlay').style.display =
      'flex';

    document.body.style.overflow =
      'hidden';

  }

  function renderIngredientes() {

    const section =
      document.getElementById('ingredientesSection');

    if (!section || !currentProduct) return;

    const categoria =
      Number(currentProduct.categoria_id);

    const tipo =
      categoria === 1
        ? 'hamburguesa'
        : categoria === 2
          ? 'hotdog'
          : null;

    if (!tipo) {
      section.innerHTML = '';
      return;
    }

    const propios =
      ingredientes.filter(ing => ing.tipo === tipo);

    const globales =
      ingredientes.filter(ing => ing.tipo === 'global');

    const crearChip =
      (ing, grupo) => `
        <label class="ingrediente-chip">
          <input
            type="checkbox"
            onchange="Products.toggleIngrediente('${ing.id}', '${grupo}', this.checked, this.closest('.ingrediente-chip'))"
          >
          <span>${ing.nombre}</span>
        </label>
      `;

    section.innerHTML =
      `
      <label class="form-label">
        Ingredientes
      </label>

      <div class="ingredientes-grid">
        ${propios.map(ing => crearChip(ing, 'ingrediente')).join('')}
      </div>

      <label class="form-label" style="margin-top: 15px;">
        Extras
      </label>

      <div class="ingredientes-grid">
        ${globales.map(ing => crearChip(ing, 'extra')).join('')}
      </div>
      `;

  }

  function toggleIngrediente(id, grupo, checked, element) {

    if (grupo === 'ingrediente') {

      if (checked) {
        selectedIngredientes.add(String(id));
      } else {
        selectedIngredientes.delete(String(id));
      }

    } else {

      if (checked) {
        selectedExtras.add(String(id));
      } else {
        selectedExtras.delete(String(id));
      }

    }

    if (element) {
      element.classList.toggle('selected', checked);
    }

  }

  function addFromModal() {

    if (!currentProduct) return;

    const listaIngredientes =
      ingredientes
        .filter(ing => selectedIngredientes.has(String(ing.id)))
        .map(ing => ing.nombre);

    const listaExtras =
      ingredientes
        .filter(ing => selectedExtras.has(String(ing.id)))
        .map(ing => ing.nombre);

    const personalizacion = {};

    if (listaIngredientes.length > 0) {
      personalizacion.ingredientes = listaIngredientes;
    }

    if (listaExtras.length > 0) {
      personalizacion.extras = listaExtras;
    }

    const notas =
      document.getElementById('itemNotas')?.value.trim() || '';

    Cart.addItem(
      currentProduct,
      qty,
      personalizacion,
      notas
    );

    closeCustomize();

  }

  function closeCustomize() {

    const modal =
      document.getElementById('customizeOverlay');

    if (modal) {
      modal.style.display = 'none';
    }

    document.body.style.overflow =
      '';

  }

  async function loadPromos() {

    const grid =
      document.getElementById('promosGrid');

    if (!grid) return;

    grid.innerHTML =
      `
      <div class="loading-state">
        <div class="spinner"></div>
      </div>
      `;

    try {

      const data =
        await apiRequest('/promotions');

      const promos =
        data.promociones || [];

      if (promos.length === 0) {
        grid.innerHTML =
          `
          <div class="loading-state">
            <p>No hay promociones activas</p>
          </div>
          `;
        return;
      }

      grid.innerHTML =
        promos.map(promo => {

          const label =
            promo.tipo === 'porcentaje'
              ? `${promo.valor}%`
              : promo.tipo;

          return `
            <article class="promo-card">

              <span class="promo-type-badge">
                ${label}
              </span>

              <h3>
                ${promo.nombre}
              </h3>

              <p>
                ${promo.descripcion || ''}
              </p>

            </article>
          `;

        }).join('');

    } catch (error) {

      console.error(error);

      grid.innerHTML =
        `
        <div class="loading-state" style="color: var(--red);">
          No se pudieron cargar las promociones
        </div>
        `;

    }

  }

  function init() {

    const catTabs =
      document.getElementById('catTabs');

    if (catTabs) {

      catTabs.addEventListener('click', (e) => {

        const tab =
          e.target.closest('.cat-tab');

        if (!tab) return;

        document
          .querySelectorAll('.cat-tab')
          .forEach(btn => btn.classList.remove('active'));

        tab.classList.add('active');

        filterAndRender(tab.dataset.cat);

      });

    }

    document
      .getElementById('modalClose')
      ?.addEventListener('click', closeCustomize);

    document
      .getElementById('customizeOverlay')
      ?.addEventListener('click', (e) => {

        if (e.target === e.currentTarget) {
          closeCustomize();
        }

      });

    document
      .getElementById('qtyMinus')
      ?.addEventListener('click', () => {

        qty =
          Math.max(1, qty - 1);

        document.getElementById('qtyValue').textContent =
          qty;

      });

    document
      .getElementById('qtyPlus')
      ?.addEventListener('click', () => {

        qty++;

        document.getElementById('qtyValue').textContent =
          qty;

      });

    document
      .getElementById('addToCartBtn')
      ?.addEventListener('click', addFromModal);

    loadProducts();
    loadPromos();

  }

  return {
    init,
    loadProducts,
    loadPromos,
    filterAndRender,
    openCustomize,
    toggleIngrediente,
    addFromModal,
    closeCustomize
  };

})();

document.addEventListener('DOMContentLoaded', () => {
  Products.init();
});