/**
 * LAS PIZZAS DE ELY - Catálogo rápido (dark)
 * Vanilla JS: catálogo, filtros, carrito, checkout WhatsApp + PDF.
 */

const WHATSAPP_NUMBER = '5493535698900';
const WHATSAPP_DISPLAY_NUMBER = '353 569-8900';
const CART_STORAGE_KEY = 'laspizzasdeely_cart';
const CUSTOMER_STORAGE_KEY = 'laspizzasdeely_customer';

/* ==========================================
   ALOJAMIENTO TEMPORAL DEL PDF (100% front-end)
   El comprobante se sube a un buzón público temporal
   (sin cuenta ni clave) y se envía su link por WhatsApp.
   Si falla, se usa el flujo local (compartir / descargar).
   ========================================== */
const PDF_UPLOAD_TIMEOUT_MS = 8000;

const MENU = [
  {
    id: 'pizzas',
    name: 'Pizzas',
    items: [
      { id: 'pizza-muzza', name: 'Pizza Muzzarella', description: 'Salsa de tomate, muzzarella abundante y aceitunas.', price: 8500, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=700&auto=format&fit=crop', imageAlt: 'Pizza muzzarella' },
      { id: 'pizza-especial', name: 'Pizza Especial', description: 'Muzzarella, jamón, morrones y aceitunas.', price: 10500, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=700&auto=format&fit=crop', imageAlt: 'Pizza especial' },
      { id: 'pizza-napo', name: 'Pizza Napolitana', description: 'Muzzarella, tomate fresco, ajo y orégano.', price: 10000, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=700&auto=format&fit=crop', imageAlt: 'Pizza napolitana' },
      { id: 'pizza-fugazza', name: 'Pizza Fugazzeta', description: 'Cebolla, muzzarella y orégano. Bien rellena.', price: 10000, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=700&auto=format&fit=crop', imageAlt: 'Pizza fugazzeta' },
      { id: 'pizza-calabresa', name: 'Pizza Calabresa', description: 'Muzzarella y longaniza calabresa.', price: 11000, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=700&auto=format&fit=crop', imageAlt: 'Pizza calabresa' }
    ]
  },
  {
    id: 'lomos',
    name: 'Lomos',
    items: [
      { id: 'lomo-comun', name: 'Lomo Común', description: 'Bife de lomo, lechuga, tomate y mayonesa.', price: 9500, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=700&auto=format&fit=crop', imageAlt: 'Lomo común' },
      { id: 'lomo-completo', name: 'Lomo Completo', description: 'Jamón, queso, huevo, lechuga, tomate y papas.', price: 11500, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=700&auto=format&fit=crop', imageAlt: 'Lomo completo' },
      { id: 'lomo-especial', name: 'Lomo Especial', description: 'Jamón, queso, huevo, panceta, lechuga y tomate.', price: 13000, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=700&auto=format&fit=crop', imageAlt: 'Lomo especial' }
    ]
  },
  {
    id: 'milanesas',
    name: 'Milanesas',
    items: [
      { id: 'mila-comun', name: 'Milanesa Común', description: 'Milanesa de carne, lechuga, tomate y mayonesa.', price: 8500, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=700&auto=format&fit=crop', imageAlt: 'Milanesa común' },
      { id: 'mila-completa', name: 'Milanesa Completa', description: 'Jamón, queso, huevo, lechuga y tomate.', price: 10500, image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=700&auto=format&fit=crop', imageAlt: 'Milanesa completa' },
      { id: 'mila-napo', name: 'Milanesa Napolitana', description: 'Salsa de tomate, jamón y muzzarella gratinada.', price: 11000, image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=700&auto=format&fit=crop', imageAlt: 'Milanesa napolitana' }
    ]
  },
  {
    id: 'hamburguesas',
    name: 'Hamburguesas',
    items: [
      { id: 'burger-clasica', name: 'Hamburguesa Clásica', description: 'Medallón, lechuga, tomate, queso y mayonesa.', price: 8000, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=700&auto=format&fit=crop', imageAlt: 'Hamburguesa clásica' },
      { id: 'burger-completa', name: 'Hamburguesa Completa', description: 'Doble carne, jamón, queso, huevo y vegetales.', price: 10000, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=700&auto=format&fit=crop', imageAlt: 'Hamburguesa completa' },
      { id: 'burger-cheddar', name: 'Hamburguesa Cheddar', description: 'Cheddar fundido, panceta crocante y cebolla.', price: 10500, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=700&auto=format&fit=crop', imageAlt: 'Hamburguesa cheddar' }
    ]
  },
  {
    id: 'empanadas',
    name: 'Empanadas',
    items: [
      {
        id: 'emp-carne',
        name: 'Empanadas de Carne',
        description: 'Carne cortada a cuchillo, cebolla y condimentos.',
        image: 'https://images.unsplash.com/photo-1609525313344-a56b96f20718?q=80&w=700&auto=format&fit=crop',
        imageAlt: 'Empanadas de carne',
        options: [
          { id: 'unidad', label: 'Unidad', price: 1000 },
          { id: 'media-docena', label: '1/2 docena (6)', price: 5500 },
          { id: 'docena', label: 'Docena (12)', price: 9000 }
        ]
      },
      {
        id: 'emp-jyq',
        name: 'Empanadas de Jamón y Queso',
        description: 'Jamón cocido y muzzarella.',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=700&auto=format&fit=crop',
        imageAlt: 'Empanadas de jamón y queso',
        options: [
          { id: 'unidad', label: 'Unidad', price: 1000 },
          { id: 'media-docena', label: '1/2 docena (6)', price: 5500 },
          { id: 'docena', label: 'Docena (12)', price: 9000 }
        ]
      },
      {
        id: 'emp-pollo',
        name: 'Empanadas de Pollo',
        description: 'Pollo desmenuzado, morrón y condimentos.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=700&auto=format&fit=crop',
        imageAlt: 'Empanadas de pollo',
        options: [
          { id: 'unidad', label: 'Unidad', price: 1000 },
          { id: 'media-docena', label: '1/2 docena (6)', price: 5500 },
          { id: 'docena', label: 'Docena (12)', price: 9000 }
        ]
      }
    ]
  },
  {
    id: 'papas',
    name: 'Papas Fritas',
    items: [
      { id: 'papas-clasicas', name: 'Papas Clásicas', description: 'Porción generosa, doradas y crocantes.', price: 4500, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=700&auto=format&fit=crop', imageAlt: 'Papas fritas' },
      { id: 'papas-cheddar', name: 'Papas con Cheddar', description: 'Cheddar fundido y panceta crocante.', price: 6500, image: 'https://images.unsplash.com/photo-1630431341973-02e1b662ec35?q=80&w=700&auto=format&fit=crop', imageAlt: 'Papas con cheddar' },
      { id: 'papas-huevo', name: 'Papas con Huevo', description: 'Papas fritas con huevos revueltos.', price: 5800, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?q=80&w=700&auto=format&fit=crop', imageAlt: 'Papas con huevo' }
    ]
  }
];

/* ==========================================
   ESTADO
   ========================================== */
let cart = loadCart();
let activeFilter = 'all';
let lastFocusedBeforeCart = null;

/* ==========================================
   UTILIDADES
   ========================================== */
function formatPrice(value) {
  const n = Number(value) || 0;
  return '$' + n.toLocaleString('es-AR');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function findProduct(productId) {
  for (const cat of MENU) {
    const found = cat.items.find(item => item.id === productId);
    if (found) return { product: found, category: cat };
  }
  return null;
}

function showToast(message, type, duration) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const ms = duration || 2800;
  el.className = 'toast' + (type === 'success' ? ' toast-success' : type === 'error' ? ' toast-error' : '');
  el.style.animation = 'toastIn 200ms ease, toastOut 200ms ease ' + ((ms - 200) / 1000).toFixed(2) + 's forwards';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => { el.remove(); }, ms);
}

/* ==========================================
   STORAGE
   ========================================== */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(item =>
      item && typeof item.id === 'string' && typeof item.name === 'string' &&
      typeof item.categoryName === 'string' && typeof item.price === 'number' &&
      typeof item.quantity === 'number' && item.quantity > 0
    ).map(item => ({
      id: item.id,
      name: item.name,
      categoryName: item.categoryName,
      price: item.price,
      quantity: Math.min(99, Math.max(1, Math.floor(item.quantity))),
      image: typeof item.image === 'string' ? item.image : ''
    }));
  } catch (e) { return []; }
}

function saveCart() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
}

function loadCustomer() {
  try {
    const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (!raw) return { name: '', phone: '', deliveryMethod: 'delivery', address: '', notes: '' };
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return { name: '', phone: '', deliveryMethod: 'delivery', address: '', notes: '' };
    return {
      name: typeof p.name === 'string' ? p.name : '',
      phone: typeof p.phone === 'string' ? p.phone : '',
      deliveryMethod: p.deliveryMethod === 'pickup' ? 'pickup' : 'delivery',
      address: typeof p.address === 'string' ? p.address : '',
      notes: typeof p.notes === 'string' ? p.notes : ''
    };
  } catch (e) {
    return { name: '', phone: '', deliveryMethod: 'delivery', address: '', notes: '' };
  }
}

function saveCustomer(data) {
  try { localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
}

/* ==========================================
   RENDER CATÁLOGO
   ========================================== */
function renderFilters() {
  const container = document.getElementById('filters');
  const chips = ['<button class="filter-chip ' + (activeFilter === 'all' ? 'is-active' : '') + '" data-filter="all">Todo</button>'];
  MENU.forEach(cat => {
    const active = activeFilter === cat.id ? ' is-active' : '';
    chips.push('<button class="filter-chip' + active + '" data-filter="' + escapeHtml(cat.id) + '">' + escapeHtml(cat.name) + '</button>');
    if (cat.id === 'milanesas') {
      chips.push('<span class="filter-row-break" aria-hidden="true"></span>');
    }
  });
  container.innerHTML = chips.join('');

  container.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderCatalog();
      const catalog = document.getElementById('catalogo');
      if (catalog) {
        const top = catalog.getBoundingClientRect().top;
        if (top < 70 || top > window.innerHeight) {
          catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

function renderCatalog() {
  const root = document.getElementById('catalog-list');
  const categories = activeFilter === 'all' ? MENU : MENU.filter(c => c.id === activeFilter);

  root.innerHTML = categories.map(cat => {
    const cards = cat.items.map(item => renderProductCard(cat, item)).join('');
    return `
      <section class="category-group" id="cat-${escapeHtml(cat.id)}">
        <div class="category-group-header">
          <h3 class="category-group-title">${escapeHtml(cat.name)}</h3>
          <span class="category-group-count">${cat.items.length}</span>
          <span class="category-group-line" aria-hidden="true"></span>
        </div>
        <div class="product-grid">
          ${cards}
        </div>
      </section>
    `;
  }).join('');

  root.querySelectorAll('.qty-minus').forEach(btn => btn.addEventListener('click', () => changeCardQty(btn.dataset.control, -1)));
  root.querySelectorAll('.qty-plus').forEach(btn => btn.addEventListener('click', () => changeCardQty(btn.dataset.control, 1)));
  root.querySelectorAll('.add-btn').forEach(btn => btn.addEventListener('click', () => handleAddToCart(btn.dataset.productId, btn)));
  root.querySelectorAll('.variant-select').forEach(sel => { sel.addEventListener('change', () => updateCardPrice(sel.dataset.control)); });
}

function renderProductCard(category, item) {
  const hasOptions = Array.isArray(item.options) && item.options.length > 0;
  const controlId = escapeHtml(item.id);

  const priceBlock = hasOptions
    ? '<span class="product-price" data-price-for="' + controlId + '">' + formatPrice(item.options[0].price) + '</span>'
    : '<span class="product-price" data-price-for="' + controlId + '">' + formatPrice(item.price) + '</span>';

  const optionsSelect = hasOptions
    ? '<div class="product-options"><label class="options-label" for="opt-' + controlId + '">Presentación</label><select class="variant-select" id="opt-' + controlId + '" data-control="' + controlId + '">' + item.options.map(opt => '<option value="' + escapeHtml(opt.id) + '">' + escapeHtml(opt.label) + ' - ' + formatPrice(opt.price) + '</option>').join('') + '</select></div>'
    : '';

  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy">
      </div>
      <div class="product-body">
        <p class="product-category">${escapeHtml(category.name)}</p>
        <h4 class="product-name">${escapeHtml(item.name)}</h4>
        <p class="product-desc">${escapeHtml(item.description)}</p>
        ${optionsSelect}
        <div class="product-bottom">
          ${priceBlock}
          <div class="product-actions">
            <div class="card-qty" aria-label="Cantidad">
              <button type="button" class="qty-minus" data-control="${controlId}" aria-label="Disminuir cantidad">−</button>
              <span class="card-qty-value" id="qty-${controlId}">1</span>
              <button type="button" class="qty-plus" data-control="${controlId}" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="add-btn" data-product-id="${escapeHtml(item.id)}" aria-label="Agregar ${escapeHtml(item.name)} al pedido">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function changeCardQty(controlId, delta) {
  const el = document.getElementById('qty-' + controlId);
  if (!el) return;
  let value = parseInt(el.textContent, 10) || 1;
  value += delta;
  if (value < 1) value = 1;
  if (value > 20) value = 20;
  el.textContent = String(value);
}

function getCardQty(controlId) {
  const el = document.getElementById('qty-' + controlId);
  if (!el) return 1;
  const value = parseInt(el.textContent, 10);
  return Number.isFinite(value) && value > 0 ? Math.min(20, value) : 1;
}

function getSelectedOption(product) {
  if (!Array.isArray(product.options) || product.options.length === 0) return null;
  const select = document.getElementById('opt-' + product.id);
  const optionId = select ? select.value : product.options[0].id;
  return product.options.find(opt => opt.id === optionId) || product.options[0];
}

function updateCardPrice(controlId) {
  const found = findProduct(controlId);
  if (!found) return;
  const { product } = found;
  const option = getSelectedOption(product);
  const priceEl = document.querySelector('[data-price-for="' + CSS.escape(controlId) + '"]');
  if (priceEl && option) {
    priceEl.textContent = formatPrice(option.price);
  }
}

/* ==========================================
   CARRITO
   ========================================== */
function handleAddToCart(productId, btnEl) {
  const found = findProduct(productId);
  if (!found) return;
  const { product, category } = found;
  const option = getSelectedOption(product);
  const quantity = getCardQty(product.id);

  const name = option ? product.name + ' · ' + option.label : product.name;
  const price = option ? option.price : product.price;

  addToCart({
    id: option ? product.id + ':' + option.id : product.id,
    name: name,
    categoryName: category.name,
    price: price,
    image: product.image,
    quantity: quantity
  });

  if (btnEl) {
    btnEl.classList.add('is-added');
    const original = btnEl.innerHTML;
    btnEl.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Agregado</span>';
    setTimeout(() => {
      btnEl.classList.remove('is-added');
      btnEl.innerHTML = original;
    }, 800);
  }
}

function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = Math.min(99, existing.quantity + item.quantity);
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      categoryName: item.categoryName,
      price: item.price,
      image: item.image,
      quantity: Math.min(99, item.quantity)
    });
  }
  saveCart();
  renderCart();
  bumpCartBadge();
}

function clearCustomerData() {
  const ids = ['customer-name', 'customer-phone', 'customer-address', 'customer-notes'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  const deliveryRadio = document.querySelector('input[name="delivery-method"][value="delivery"]');
  if (deliveryRadio) deliveryRadio.checked = true;
  updateDeliveryUI();

  try { localStorage.removeItem(CUSTOMER_STORAGE_KEY); } catch (e) {}
}

function updateCartQuantity(itemId, delta) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== itemId);
  } else if (item.quantity > 99) {
    item.quantity = 99;
  }
  saveCart();
  renderCart();
}

function removeFromCart(itemId) {
  cart = cart.filter(i => i.id !== itemId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  showToast('Se vació el carrito y los datos del cliente.');
}

function bumpCartBadge() {
  const badge = document.getElementById('cart-badge');
  badge.classList.remove('pulse');
  void badge.offsetWidth;
  badge.classList.add('pulse');
}

function renderCart() {
  const body = document.getElementById('cart-body');
  const totalEl = document.getElementById('cart-total');
  const subtitle = document.getElementById('cart-subtitle');
  const badge = document.getElementById('cart-badge');
  const checkoutBtn = document.getElementById('checkout-btn');
  const mobileBar = document.getElementById('mobile-cart-bar');
  const mobileCount = document.getElementById('mobile-cart-count');
  const mobileTotal = document.getElementById('mobile-cart-total');

  const count = cartItemCount();
  const total = cartTotal();

  if (count === 0) {
    clearCustomerData();
  }

  badge.textContent = String(count);
  subtitle.textContent = count === 0 ? '0 productos' : count === 1 ? '1 producto' : count + ' productos';
  totalEl.textContent = formatPrice(total);
  checkoutBtn.disabled = count === 0;

  if (mobileCount) mobileCount.textContent = String(count);
  if (mobileTotal) mobileTotal.textContent = formatPrice(total);
  if (mobileBar) {
    const drawerOpen = document.getElementById('cart-drawer').classList.contains('is-open');
    mobileBar.classList.toggle('is-visible', count > 0 && !drawerOpen);
  }

  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon" aria-hidden="true">🛒</div><p class="cart-empty-title">Tu pedido está vacío</p><p class="cart-empty-text">Sumá algo rico del menú para empezar.</p></div>';
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">
      <div class="cart-item-info">
        <p class="cart-item-name">${escapeHtml(item.name)}</p>
        <p class="cart-item-meta">${escapeHtml(item.categoryName)} · ${formatPrice(item.price)}</p>
        <div class="cart-item-controls">
          <div class="cart-qty" aria-label="Cantidad de ${escapeHtml(item.name)}">
            <button type="button" class="cart-qty-btn cart-qty-decrease" data-id="${escapeHtml(item.id)}" aria-label="Disminuir ${escapeHtml(item.name)}">−</button>
            <span class="cart-qty-value">${item.quantity}</span>
            <button type="button" class="cart-qty-btn cart-qty-increase" data-id="${escapeHtml(item.id)}" aria-label="Aumentar ${escapeHtml(item.name)}">+</button>
          </div>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-subtotal">${formatPrice(item.price * item.quantity)}</span>
        <button type="button" class="cart-remove" data-id="${escapeHtml(item.id)}" aria-label="Quitar ${escapeHtml(item.name)}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 7l1 12h12l1-12M9 7V5h6v2M4 7h16"/></svg>
        </button>
      </div>
    </div>
  `).join('');

  body.querySelectorAll('.cart-qty-decrease').forEach(btn => {
    btn.addEventListener('click', () => updateCartQuantity(btn.dataset.id, -1));
  });
  body.querySelectorAll('.cart-qty-increase').forEach(btn => {
    btn.addEventListener('click', () => updateCartQuantity(btn.dataset.id, 1));
  });
  body.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

/* ==========================================
   CARRITO: ABRIR / CERRAR
   ========================================== */
function openCart() {
  lastFocusedBeforeCart = document.activeElement;
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  syncMobileBar();
  requestAnimationFrame(() => {
    const closeBtn = document.getElementById('cart-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  syncMobileBar();
  if (lastFocusedBeforeCart && typeof lastFocusedBeforeCart.focus === 'function') {
    lastFocusedBeforeCart.focus({ preventScroll: true });
  }
}

function syncMobileBar() {
  const mobileBar = document.getElementById('mobile-cart-bar');
  if (!mobileBar) return;
  const drawerOpen = document.getElementById('cart-drawer').classList.contains('is-open');
  mobileBar.classList.toggle('is-visible', cartItemCount() > 0 && !drawerOpen);
}

/* ==========================================
   FORMULARIO CLIENTE
   ========================================== */
function getDeliveryMethod() {
  const checked = document.querySelector('input[name="delivery-method"]:checked');
  return checked ? checked.value : 'delivery';
}

function updateDeliveryUI() {
  const method = getDeliveryMethod();
  const addressField = document.getElementById('address-field');
  const addressInput = document.getElementById('customer-address');
  const isDelivery = method === 'delivery';
  addressField.style.display = isDelivery ? '' : 'none';
  addressInput.required = isDelivery;
  if (!isDelivery) {
    addressInput.value = addressInput.value; // keep value but not required
  }
}

function getCustomerData() {
  return {
    name: document.getElementById('customer-name').value.trim(),
    phone: document.getElementById('customer-phone').value.trim(),
    deliveryMethod: getDeliveryMethod(),
    address: document.getElementById('customer-address').value.trim(),
    notes: document.getElementById('customer-notes').value.trim()
  };
}

function prefillCustomerForm() {
  const data = loadCustomer();
  document.getElementById('customer-name').value = data.name || '';
  document.getElementById('customer-phone').value = data.phone || '';
  document.getElementById('customer-address').value = data.address || '';
  document.getElementById('customer-notes').value = data.notes || '';
  const radio = document.querySelector('input[name="delivery-method"][value="' + data.deliveryMethod + '"]');
  if (radio) radio.checked = true;
  updateDeliveryUI();
}

function validateCustomerData(data) {
  if (!data.name) {
    showToast('Escribí tu nombre para confirmar el pedido.', 'error');
    document.getElementById('customer-name').focus();
    return false;
  }
  if (data.name.length < 2) {
    showToast('El nombre es muy corto.', 'error');
    document.getElementById('customer-name').focus();
    return false;
  }
  if (!data.phone) {
    showToast('Escribí tu teléfono de contacto.', 'error');
    document.getElementById('customer-phone').focus();
    return false;
  }
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 6) {
    showToast('El teléfono no parece válido.', 'error');
    document.getElementById('customer-phone').focus();
    return false;
  }
  if (data.deliveryMethod === 'delivery' && !data.address) {
    showToast('Escribí tu dirección para el envío.', 'error');
    document.getElementById('customer-address').focus();
    return false;
  }
  return true;
}

/* ==========================================
   PDF (comprobante) - sin librerías
   ========================================== */
function pad2(n) { return String(n).padStart(2, '0'); }

function formatDateTime(date) {
  const d = date instanceof Date ? date : new Date();
  return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

function toWinAnsiBytes(str) {
  const replacements = {
    '€':0x80,'‚':0x82,'ƒ':0x83,'„':0x84,'…':0x85,'†':0x86,'‡':0x87,'ˆ':0x88,'‰':0x89,'Š':0x8A,'‹':0x8B,'Œ':0x8C,'Ž':0x8E,
    '‘':0x91,'’':0x92,'“':0x93,'”':0x94,'•':0x95,'–':0x96,'—':0x97,'˜':0x98,'™':0x99,'š':0x9A,'›':0x9B,'œ':0x9C,'ž':0x9E,'Ÿ':0x9F
  };
  const map = { 'Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U','á':'a','é':'e','í':'i','ó':'o','ú':'u','Ñ':'N','ñ':'n','Ü':'U','ü':'u','¿':'?','¡':'!' };
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const code = str.charCodeAt(i);
    if (code === 10 || code === 13) { bytes.push(code); continue; }
    if (code >= 32 && code <= 126) { bytes.push(code); }
    else if (code >= 160 && code <= 255) { bytes.push(code); }
    else if (replacements[ch] !== undefined) { bytes.push(replacements[ch]); }
    else if (map[ch]) { bytes.push(map[ch].charCodeAt(0)); }
    else { bytes.push(63); }
  }
  return bytes;
}

function escapePdfText(str) {
  let out = '';
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\') out += '\\\\';
    else if (ch === '(') out += '\\(';
    else if (ch === ')') out += '\\)';
    else if (ch === '\r') continue;
    else if (ch === '\n') out += ' ';
    else out += ch;
  }
  return out;
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  words.forEach(word => {
    if (!current) { current = word; return; }
    if ((current + ' ' + word).length <= maxChars) { current += ' ' + word; }
    else { lines.push(current); current = word; }
  });
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function buildOrderPdfBlob(customer) {
  const now = new Date();
  const dateStr = formatDateTime(now);
  const total = cartTotal();
  const items = cart.map(item => ({
    name: item.name,
    category: item.categoryName,
    quantity: item.quantity,
    price: item.price,
    subtotal: item.price * item.quantity
  }));

  const pageW = 595;
  const pageH = 842;
  const margin = 50;
  let y = 790;
  const lines = [];

  function addText(text, x, yPos, font, size) {
    const safe = escapePdfText(String(text));
    lines.push('BT');
    lines.push('/' + font + ' ' + size + ' Tf');
    lines.push('1 0 0 1 ' + x.toFixed(2) + ' ' + yPos.toFixed(2) + ' Tm');
    lines.push('(' + safe + ') Tj');
    lines.push('ET');
  }
  function addLine(x1, y1, x2, y2, width) {
    lines.push((width || 0.8) + ' w');
    lines.push(x1.toFixed(2) + ' ' + y1.toFixed(2) + ' m ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' l S');
  }
  function ensureSpace(minY) {
    if (y < minY) { y = minY; return false; }
    return true;
  }

  // Header
  addText('Las Pizzas de Ely', margin, y, 'F2', 22); y -= 22;
  addText('Rotiseria artesanal - Villa Maria / Villa Nueva, Cordoba', margin, y, 'F1', 10); y -= 24;
  addLine(margin, y, pageW - margin, y, 1); y -= 22;

  addText('Comprobante de pedido', margin, y, 'F2', 14); y -= 18;
  addText('Fecha: ' + dateStr, margin, y, 'F1', 10); y -= 16;
  addText('Pedido generado desde la web', margin, y, 'F1', 10); y -= 18;
  addLine(margin, y, pageW - margin, y, 0.6); y -= 20;

  // Datos del cliente
  addText('Datos del cliente', margin, y, 'F2', 11); y -= 16;
  addText('Nombre: ' + (customer.name || '-'), margin, y, 'F1', 10); y -= 14;
  addText('Telefono: ' + (customer.phone || '-'), margin, y, 'F1', 10); y -= 14;
  const entregaLabel = customer.deliveryMethod === 'pickup' ? 'Retiro en el local' : 'Envio por cadete';
  addText('Entrega: ' + entregaLabel, margin, y, 'F1', 10); y -= 14;
  if (customer.deliveryMethod === 'delivery') {
    const addrLines = wrapText('Direccion: ' + (customer.address || '-'), 75);
    addrLines.forEach(l => { addText(l, margin, y, 'F1', 10); y -= 14; });
  }
  if (customer.notes) {
    const noteLines = wrapText('Nota: ' + customer.notes, 75);
    noteLines.forEach(l => { addText(l, margin, y, 'F1', 10); y -= 14; });
  }

  y -= 6;
  addLine(margin, y, pageW - margin, y, 0.6); y -= 20;

  // Tabla
  const colItem = margin;
  const colQty = 340;
  const colUnit = 395;
  const colSub = 480;
  addText('Producto', colItem, y, 'F2', 10);
  addText('Cant.', colQty, y, 'F2', 10);
  addText('Unitario', colUnit, y, 'F2', 10);
  addText('Subtotal', colSub, y, 'F2', 10);
  y -= 10;
  addLine(margin, y, pageW - margin, y, 0.6);
  y -= 16;

  items.forEach((item) => {
    const nameLines = wrapText(item.name + ' (' + item.category + ')', 40);
    if (y < 110) {
      addText('... (lista continua)', colItem, y, 'F1', 9);
      y -= 14;
      return;
    }
    addText(nameLines[0], colItem, y, 'F1', 10);
    addText(String(item.quantity), colQty, y, 'F1', 10);
    addText(formatPrice(item.price), colUnit, y, 'F1', 10);
    addText(formatPrice(item.subtotal), colSub, y, 'F1', 10);
    y -= 14;
    for (let i = 1; i < nameLines.length; i++) {
      if (y < 110) break;
      addText(nameLines[i], colItem, y, 'F1', 10);
      y -= 14;
    }
    y -= 4;
  });

  y -= 6;
  addLine(margin, y, pageW - margin, y, 0.8);
  y -= 24;
  addText('TOTAL:', colUnit, y, 'F2', 13);
  addText(formatPrice(total), colSub - 10, y, 'F2', 13);
  y -= 30;
  addLine(margin, y, pageW - margin, y, 0.6);
  y -= 20;

  addText('Gracias por tu pedido!', margin, y, 'F2', 11); y -= 16;
  addText('Las Pizzas de Ely - WhatsApp: ' + WHATSAPP_DISPLAY_NUMBER, margin, y, 'F1', 9);

  const contentStream = lines.join('\n');
  const encoderParts = [];
  let offset = 0;
  const xref = [];

  function pushString(s) {
    const bytes = toWinAnsiBytes(s);
    encoderParts.push(bytes);
    offset += bytes.length;
  }
  function addObject(id, body) {
    xref[id] = offset;
    pushString(id + ' 0 obj\n' + body + '\nendobj\n');
  }

  pushString('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  addObject(1, '<< /Type /Catalog /Pages 2 0 R >>');
  addObject(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObject(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>');
  addObject(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  addObject(5, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

  const contentBytes = toWinAnsiBytes(contentStream);
  xref[6] = offset;
  pushString('6 0 obj\n<< /Length ' + contentBytes.length + ' >>\nstream\n');
  encoderParts.push(contentBytes);
  offset += contentBytes.length;
  pushString('\nendstream\nendobj\n');

  const xrefOffset = offset;
  const objCount = 7;
  pushString('xref\n');
  pushString('0 ' + objCount + '\n');
  pushString('0000000000 65535 f \n');
  for (let i = 1; i < objCount; i++) {
    const pos = String(xref[i] || 0).padStart(10, '0');
    pushString(pos + ' 00000 n \n');
  }
  pushString('trailer\n<< /Size ' + objCount + ' /Root 1 0 R >>\n');
  pushString('startxref\n' + xrefOffset + '\n%%EOF\n');

  const totalLen = encoderParts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(totalLen);
  let p = 0;
  for (const part of encoderParts) { out.set(part, p); p += part.length; }
  return new Blob([out], { type: 'application/pdf' });
}

/* ==========================================
   CHECKOUT: PDF + WhatsApp
   ========================================== */
function buildPdfFileName() {
  const d = new Date();
  const stamp = d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
  return 'pedido-las-pizzas-de-ely-' + stamp + '.pdf';
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function pdfUploadToken() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 16);
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PDF_UPLOAD_TIMEOUT_MS);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

async function uploadPdfToLitterbox(pdfBlob, filename) {
  const form = new FormData();
  form.append('reqtype', 'fileupload');
  form.append('time', '24h');
  form.append('fileToUpload', pdfBlob, filename);
  const resp = await fetchWithTimeout('https://litterbox.catbox.moe/resources/internals/api.php', {
    method: 'POST',
    body: form
  });
  if (!resp.ok) throw new Error('litterbox respondió ' + resp.status);
  const url = (await resp.text()).trim();
  return /^https:\/\//.test(url) ? url : null;
}

async function uploadPdfToFilebin(pdfBlob, filename) {
  const bin = 'ely-' + pdfUploadToken().toLowerCase();
  const objectName = pdfUploadToken() + '-' + filename;
  const url = 'https://filebin.net/' + bin + '/' + objectName;
  const resp = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/pdf' },
    body: pdfBlob
  });
  if (!resp.ok) throw new Error('filebin respondió ' + resp.status);
  return url;
}

async function uploadPdfToTmpFiles(pdfBlob, filename) {
  const form = new FormData();
  form.append('file', pdfBlob, filename);
  form.append('expire', '86400');
  const resp = await fetchWithTimeout('https://tmpfiles.org/api/v1/upload', {
    method: 'POST',
    body: form
  });
  if (!resp.ok) throw new Error('tmpfiles respondió ' + resp.status);
  const data = await resp.json();
  const url = data && data.data && data.data.url;
  return typeof url === 'string' && /^https:\/\//.test(url) ? url : null;
}

async function uploadPdfForLink(pdfBlob, filename) {
  const providers = [uploadPdfToLitterbox, uploadPdfToFilebin, uploadPdfToTmpFiles];
  for (const upload of providers) {
    try {
      const link = await upload(pdfBlob, filename);
      if (link) return link;
    } catch (err) {
      console.warn('No se pudo alojar el PDF:', err);
    }
  }
  return null;
}

function openWhatsAppWithText(message) {
  const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  const win = window.open(url, '_blank', 'noopener');
  if (!win) {
    window.location.href = url;
  }
}

function buildWhatsAppMessage(customer) {
  const lines = [];
  lines.push('Hola! Quiero hacer un pedido en *Las Pizzas de Ely*:');
  lines.push('');
  lines.push('*Detalle del pedido:*');
  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    lines.push('- ' + item.quantity + ' x ' + item.name + ' (' + item.categoryName + ') - ' + formatPrice(subtotal));
  });
  lines.push('');
  lines.push('*TOTAL: ' + formatPrice(cartTotal()) + '*');
  lines.push('');
  lines.push('*Datos del cliente:*');
  lines.push('Nombre: ' + customer.name);
  lines.push('Teléfono: ' + customer.phone);
  if (customer.deliveryMethod === 'pickup') {
    lines.push('Entrega: Retiro en el local');
  } else {
    lines.push('Entrega: Envío por cadete');
    lines.push('Dirección: ' + customer.address);
  }
  if (customer.notes) {
    lines.push('Nota: ' + customer.notes);
  }
  lines.push('');
  lines.push('Gracias!');
  return lines.join('\n');
}

async function checkoutWhatsApp() {
  if (cart.length === 0) {
    showToast('Agregá productos al carrito antes de confirmar.', 'error');
    return;
  }

  const customer = getCustomerData();
  if (!validateCustomerData(customer)) return;
  saveCustomer(customer);

  const btn = document.getElementById('checkout-btn');
  const originalHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span>Preparando pedido...</span>';
  }

  try {
    const message = buildWhatsAppMessage(customer);
    const pdfBlob = buildOrderPdfBlob(customer);
    const fileName = buildPdfFileName();
    let pdfFile = null;
    try {
      if (typeof File === 'function') {
        pdfFile = new File([pdfBlob], fileName, { type: 'application/pdf' });
      }
    } catch (e) {}

    let pdfLink = null;
    try {
      pdfLink = await uploadPdfForLink(pdfBlob, fileName);
    } catch (uploadErr) {
      console.warn('No se pudo alojar el PDF, se usa el flujo local:', uploadErr);
    }

    if (pdfLink) {
      if (!WHATSAPP_NUMBER || /X/.test(WHATSAPP_NUMBER)) {
        showToast('Se generó el link del PDF. Configurá el número de WhatsApp en app.js.', 'error');
        return;
      }
      showToast('Pedido listo: se abrió el chat del local (' + WHATSAPP_DISPLAY_NUMBER + ') con el link al comprobante PDF.', 'success', 5500);
      openWhatsAppWithText(message + '\n\nComprobante PDF: ' + pdfLink);
      return;
    }

    const canShareFiles = pdfFile
      && typeof navigator !== 'undefined'
      && navigator.canShare
      && navigator.canShare({ files: [pdfFile] });

    if (canShareFiles) {
      try {
        await navigator.share({
          files: [pdfFile],
          text: message
        });
        showToast('Compartiste el pedido con el PDF. Si elegiste WhatsApp, enviá el pedido al chat del local (' + WHATSAPP_DISPLAY_NUMBER + ').', 'success', 5500);
        return;
      } catch (shareErr) {
        if (shareErr && shareErr.name === 'AbortError') {
          showToast('Se canceló el envío. Podés intentarlo de nuevo.');
          return;
        }
        console.warn('Share falló, usando fallback:', shareErr);
      }
    }

    downloadBlob(pdfBlob, fileName);

    if (!WHATSAPP_NUMBER || /X/.test(WHATSAPP_NUMBER)) {
      showToast('Se descargó el PDF. Configurá el número de WhatsApp en app.js.', 'error');
      return;
    }

    showToast('Se descargó el PDF. En el chat de WhatsApp del local (' + WHATSAPP_DISPLAY_NUMBER + '), adjuntá el archivo y enviá el pedido.', 'success', 5500);
    openWhatsAppWithText(message + '\n\n(Adjunto el comprobante del pedido en PDF).');

  } catch (err) {
    console.error('Error al generar el pedido:', err);
    showToast('No se pudo generar el comprobante. Intentá de nuevo.', 'error');
  } finally {
    if (btn) {
      btn.disabled = cart.length === 0;
      btn.innerHTML = originalHtml;
    }
  }
}

/* ==========================================
   SETUP UI
   ========================================== */
function setupCartDrawer() {
  document.getElementById('cart-trigger').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-backdrop').addEventListener('click', closeCart);
  document.getElementById('checkout-btn').addEventListener('click', checkoutWhatsApp);
  document.getElementById('clear-cart-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const ok = window.confirm('¿Querés vaciar el carrito?');
    if (ok) clearCart();
  });

  const mobileBarBtn = document.getElementById('mobile-cart-bar-btn');
  if (mobileBarBtn) mobileBarBtn.addEventListener('click', openCart);

  document.querySelectorAll('input[name="delivery-method"]').forEach(radio => {
    radio.addEventListener('change', () => {
      updateDeliveryUI();
      saveCustomer(getCustomerData());
    });
  });

  ['customer-name', 'customer-phone', 'customer-address', 'customer-notes'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      saveCustomer(getCustomerData());
    });
  });
}

function setupKeyboard() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const cartOpen = document.getElementById('cart-drawer').classList.contains('is-open');
      if (cartOpen) closeCart();
    }
  });
}

function setupFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ==========================================
   INIT
   ========================================== */
function init() {
  setupCartDrawer();
  setupKeyboard();
  setupFooterYear();
  renderFilters();
  renderCatalog();
  prefillCustomerForm();
  renderCart();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
