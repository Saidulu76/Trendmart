const PRODUCTS = [
  {
    id: 'nova-x1',
    name: 'Nova X1',
    category: 'electronics',
    price: 699,
    originalPrice: 899,
    rating: 4.8,
    reviews: 246,
    badge: 'Best seller',
    description: 'A premium smartphone with a vivid AMOLED screen, fast performance, and impressive camera clarity.',
    image: 'images/phone.png'
  },
  {
    id: 'aerobook-pro',
    name: 'AeroBook Pro',
    category: 'electronics',
    price: 1299,
    originalPrice: 1599,
    rating: 4.9,
    reviews: 183,
    badge: 'Pro pick',
    description: 'Ultra-light laptop for productivity, gaming, and creative work with all-day battery life.',
    image: 'images/laptop.png'
  },
  {
    id: 'echo-air',
    name: 'Echo Air',
    category: 'electronics',
    price: 199,
    originalPrice: 249,
    rating: 4.7,
    reviews: 142,
    badge: 'Hot deal',
    description: 'Immersive wireless headphones with deep bass, crystal-clear calls, and long battery life.',
    image: 'images/watch.png'
  },
  {
    id: 'sprint-runner',
    name: 'Sprint Runner',
    category: 'shoes',
    price: 120,
    originalPrice: 160,
    rating: 4.6,
    reviews: 109,
    badge: 'Trending',
    description: 'Performance sneakers built for comfort, speed, and everyday movement.',
    image: 'images/tshirt.png'
  },
  {
    id: 'harbor-wind',
    name: 'Harbor Wind',
    category: 'fashion',
    price: 180,
    originalPrice: 220,
    rating: 4.8,
    reviews: 86,
    badge: 'New season',
    description: 'Stylish layered jacket with a tailored fit and weather-ready comfort.',
    image: 'images/jacket.png'
  },
  {
    id: 'velora-max',
    name: 'Velora Max',
    category: 'fashion',
    price: 90,
    originalPrice: 120,
    rating: 4.5,
    reviews: 95,
    badge: 'Editor pick',
    description: 'Soft and flattering everyday dress made for clean, confident styling.',
    image: 'images/tshirt.png'
  },
  {
    id: 'luna-bloom',
    name: 'Luna Bloom',
    category: 'beauty',
    price: 65,
    originalPrice: 85,
    rating: 4.7,
    reviews: 134,
    badge: 'Fresh scent',
    description: 'A vibrant floral fragrance designed to feel bright, polished, and personal.',
    image: 'images/phone.png'
  },
  {
    id: 'pureblend-mini',
    name: 'PureBlend Mini',
    category: 'home',
    price: 79,
    originalPrice: 99,
    rating: 4.4,
    reviews: 71,
    badge: 'Kitchen hero',
    description: 'Compact blender for smoothies, dressings, and quick everyday prep.',
    image: 'images/laptop.png'
  },
  {
    id: 'altitude-pro',
    name: 'Altitude Pro',
    category: 'sports',
    price: 145,
    originalPrice: 175,
    rating: 4.6,
    reviews: 88,
    badge: 'Training fit',
    description: 'Precision sports racket built for power, control, and a smooth feel.',
    image: 'images/watch.png'
  },
  {
    id: 'pulse-s',
    name: 'Pulse S',
    category: 'accessories',
    price: 260,
    originalPrice: 320,
    rating: 4.9,
    reviews: 201,
    badge: 'Top rated',
    description: 'A sleek smartwatch with real-time fitness data, notifications, and essential tracking.',
    image: 'images/watch.png'
  },
  {
    id: 'flexseat',
    name: 'FlexSeat',
    category: 'home',
    price: 220,
    originalPrice: 280,
    rating: 4.5,
    reviews: 63,
    badge: 'Workspace',
    description: 'Ergonomic comfort chair for focused workdays and long study sessions.',
    image: 'images/laptop.png'
  },
  {
    id: 'glow-nest',
    name: 'GlowNest',
    category: 'home',
    price: 45,
    originalPrice: 65,
    rating: 4.3,
    reviews: 52,
    badge: 'Cozy glow',
    description: 'Soft ambient lighting for bedrooms, reading corners, and calming evenings.',
    image: 'images/phone.png'
  }
];

const CART_KEY = 'trendmart-cart';
const WISHLIST_KEY = 'trendmart-wishlist';
const THEME_KEY = 'trendmart-theme';
const USER_KEY = 'trendmart-user';
const REVIEWS_KEY = 'trendmart-reviews';
const RECENT_KEY = 'trendmart-recent';
const ORDERS_KEY = 'trendmart-orders';

const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function loadStored(key, fallback) {
  return safeParse(localStorage.getItem(key), fallback);
}

function saveStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
  return loadStored(CART_KEY, []);
}

function setCart(cart) {
  saveStored(CART_KEY, cart);
}

function getWishlist() {
  return loadStored(WISHLIST_KEY, []);
}

function setWishlist(items) {
  saveStored(WISHLIST_KEY, items);
}

function getReviews() {
  return loadStored(REVIEWS_KEY, []);
}

function setReviews(items) {
  saveStored(REVIEWS_KEY, items);
}

function getRecent() {
  return loadStored(RECENT_KEY, []);
}

function setRecent(items) {
  saveStored(RECENT_KEY, items);
}

function showToast(message) {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 250);
  }, 2000);
}

function addToCart(productId, quantity = 1) {
  const products = getCart();
  const index = products.findIndex((item) => item.id === productId);

  if (index >= 0) {
    products[index].quantity += quantity;
  } else {
    products.push({ id: productId, quantity });
  }

  setCart(products);
  renderCartDrawer();
  updateHeaderCount();
  showToast('Added to cart');
}

function updateHeaderCount() {
  const cartCount = document.getElementById('cart-count');
  const wishlistCount = document.getElementById('wishlist-count');

  if (cartCount) {
    const totalCartItems = getCart().reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCartItems;
  }

  if (wishlistCount) {
    wishlistCount.textContent = getWishlist().length;
  }
}

function findProduct(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

function renderFeaturedProducts() {
  const section = document.getElementById('featured-products');
  if (!section) return;

  const featured = PRODUCTS.slice(0, 4);
  section.innerHTML = featured.map((product) => buildProductCard(product, true)).join('');
}

function buildProductCard(product, featured = false) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const isWishlisted = getWishlist().includes(product.id);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image-wrap">
        <span class="product-badge">${product.badge}</span>
        <button type="button" class="wishlist-toggle ${isWishlisted ? 'active' : ''}" data-wishlist="${product.id}" aria-label="Toggle wishlist">
          ${isWishlisted ? '♥' : '♡'}
        </button>
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="product-info">
        <div class="meta-row">
          <span class="category-label">${product.category}</span>
          <span class="rating-label">★ ${product.rating}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="price-row">
          <strong>${formatCurrency(product.price)}</strong>
          <span>${formatCurrency(product.originalPrice)}</span>
          <em>-${discount}%</em>
        </div>
        <div class="product-actions">
          <button type="button" class="secondary-button" data-view="${product.id}">View details</button>
          <button type="button" class="primary-button" data-add-cart="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}

function getCurrentFilters() {
  const selectedCategory = document.querySelector('.category-card.active')?.dataset.category || 'all';
  const searchText = (document.getElementById('shop-search')?.value || '').toLowerCase().trim();
  const selectedRating = Number(document.querySelector('.rating-button.active')?.dataset.rating || 0);
  const maxPrice = Number(document.getElementById('price-filter')?.value || 1500);
  const sortMode = document.getElementById('sort-select')?.value || 'featured';

  return { selectedCategory, searchText, selectedRating, maxPrice, sortMode };
}

function renderProducts() {
  const productGrid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');

  if (!productGrid) return;

  const { selectedCategory, searchText, selectedRating, maxPrice, sortMode } = getCurrentFilters();

  let filtered = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = !searchText || product.name.toLowerCase().includes(searchText) || product.category.toLowerCase().includes(searchText);
    const matchesRating = product.rating >= selectedRating;
    const matchesPrice = product.price <= maxPrice;
    return matchesCategory && matchesSearch && matchesRating && matchesPrice;
  });

  if (sortMode === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortMode === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortMode === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  productGrid.innerHTML = filtered.map((product) => buildProductCard(product)).join('');
  emptyState.classList.toggle('hidden', filtered.length > 0);
}

function renderCartDrawer() {
  const cartItems = document.getElementById('drawer-cart-items');
  const subtotalEl = document.getElementById('drawer-subtotal');
  const cart = getCart();

  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-message">Your cart is empty. Start shopping to add essentials.</p>';
    if (subtotalEl) subtotalEl.textContent = formatCurrency(0);
    return;
  }

  let subtotal = 0;
  cartItems.innerHTML = cart.map((entry) => {
    const product = findProduct(entry.id);
    if (!product) return '';
    subtotal += product.price * entry.quantity;
    return `
      <div class="drawer-item">
        <div>
          <strong>${product.name}</strong>
          <p>${formatCurrency(product.price)} each</p>
        </div>
        <div class="item-controls">
          <button type="button" data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
          <span>${entry.quantity}</span>
          <button type="button" data-increase="${product.id}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove-item" data-remove="${product.id}">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
}

function renderWishlistDrawer() {
  const list = document.getElementById('drawer-wishlist-items');
  if (!list) return;

  const ids = getWishlist();
  if (!ids.length) {
    list.innerHTML = '<p class="empty-message">Your wishlist is empty. Save products you love.</p>';
    return;
  }

  list.innerHTML = ids.map((id) => {
    const product = findProduct(id);
    if (!product) return '';
    return `
      <div class="drawer-item wishlist-item">
        <div>
          <strong>${product.name}</strong>
          <p>${formatCurrency(product.price)}</p>
        </div>
        <button type="button" class="remove-item" data-wishlist-remove="${product.id}">Remove</button>
      </div>
    `;
  }).join('');
}

function getUser() {
  return loadStored(USER_KEY, null);
}

function setUser(user) {
  saveStored(USER_KEY, user);
}

function renderAuthState() {
  const authButton = document.getElementById('auth-button');
  if (!authButton) return;

  const user = getUser();
  if (user) {
    authButton.textContent = `Hi, ${user.name.split(' ')[0]}`;
  } else {
    authButton.textContent = 'Login';
  }
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

function toggleTheme() {
  const root = document.body;
  const current = root.dataset.theme || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  localStorage.setItem(THEME_KEY, next);

  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.textContent = next === 'dark' ? '🌙' : '☀️';
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  document.body.dataset.theme = savedTheme;
  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
  }
}

function applyCoupon() {
  const code = document.getElementById('coupon-code')?.value.trim().toUpperCase();
  const subtotal = getCart().reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (!code) {
    showToast('Enter a coupon code to apply.');
    return;
  }

  if (code === 'TREND10') {
    const total = subtotal * 0.9;
    document.getElementById('drawer-subtotal').textContent = formatCurrency(total);
    showToast('Coupon applied successfully.');
    return;
  }

  showToast('Coupon not valid.');
}

function getRecentProducts() {
  const ids = getRecent();
  return ids.map((id) => findProduct(id)).filter(Boolean);
}

function updateRecent(productId) {
  const current = getRecent();
  const next = [productId, ...current.filter((id) => id !== productId)].slice(0, 4);
  setRecent(next);
}

function openProductModal(productId) {
  const product = findProduct(productId);
  if (!product) return;

  updateRecent(productId);
  const modalContent = document.getElementById('product-modal-content');
  if (!modalContent) return;

  modalContent.innerHTML = `
    <div class="product-modal-layout">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <span class="category-label">${product.category}</span>
        <h3 id="product-modal-title">${product.name}</h3>
        <div class="price-row">
          <strong>${formatCurrency(product.price)}</strong>
          <span>${formatCurrency(product.originalPrice)}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-actions modal-actions">
          <button type="button" class="primary-button" data-add-cart="${product.id}">Add to cart</button>
          <button type="button" class="secondary-button" data-wishlist="${product.id}">Save for later</button>
        </div>
      </div>
    </div>
  `;

  showModal('product-modal');
}

function toggleWishlist(productId) {
  const products = getWishlist();
  const next = products.includes(productId) ? products.filter((id) => id !== productId) : [...products, productId];
  setWishlist(next);
  updateHeaderCount();
  renderWishlistDrawer();
  renderFeaturedProducts();
  renderProducts();
  showToast(next.includes(productId) ? 'Saved to wishlist' : 'Removed from wishlist');
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const nameField = form.querySelector('[name="name"]') || document.getElementById('reviewer-name');
  const productField = form.querySelector('[name="product"]') || document.getElementById('product-select');
  const ratingField = form.querySelector('[name="rating"]') || document.getElementById('review-rating');
  const commentField = form.querySelector('[name="comment"]') || document.getElementById('review-comment');

  const name = (nameField?.value || '').trim();
  const productId = (productField?.value || '').trim();
  const rating = Number(ratingField?.value || 0);
  const comment = (commentField?.value || '').trim();

  if (!name || !productId || !rating || !comment) return;

  const reviews = getReviews();
  reviews.unshift({ name, productId, rating, comment, createdAt: new Date().toISOString() });
  setReviews(reviews);

  form.reset();
  renderReviewList();
  showToast('Thanks for your review!');
}

function renderReviewList() {
  const miniReviewList = document.getElementById('mini-review-list');
  if (miniReviewList) {
    const reviews = getReviews().slice(0, 3);
    miniReviewList.innerHTML = reviews.map((entry) => {
      const product = findProduct(entry.productId);
      return `
        <li>
          <div class="review-header">
            <strong>${entry.name}</strong>
            <span>${'★'.repeat(entry.rating)}${'☆'.repeat(5 - entry.rating)}</span>
          </div>
          <p>${product ? product.name : 'Product'} • ${entry.comment}</p>
        </li>
      `;
    }).join('');

    if (!reviews.length) {
      miniReviewList.innerHTML = '<li><p>Be the first to leave a review.</p></li>';
    }
  }

  const reviewFeed = document.getElementById('review-list');
  if (reviewFeed) {
    const reviews = getReviews();
    reviewFeed.innerHTML = `
      <ul class="review-feed-list">
        ${reviews.map((entry) => {
          const product = findProduct(entry.productId);
          return `
            <li>
              <div class="review-user">
                <strong>${entry.name}</strong>
                <span class="review-product-name">${product ? product.name : 'Product'}</span>
              </div>
              <div class="review-stars" aria-label="${entry.rating} stars">${'★'.repeat(entry.rating)}${'☆'.repeat(5 - entry.rating)}</div>
              <p>${entry.comment}</p>
            </li>
          `;
        }).join('') || '<li><p>There are no reviews yet. Be the first to share your thoughts.</p></li>'}
      </ul>
    `;
  }

  const reviewProductList = document.getElementById('review-product-list');
  if (reviewProductList) {
    reviewProductList.innerHTML = PRODUCTS.slice(0, 5).map((product) => `
      <div class="review-product">
        <span>${product.name}</span>
        <small>${getReviews().filter((entry) => entry.productId === product.id).length} reviews</small>
      </div>
    `).join('');
  }
}

function populateReviewProducts() {
  const select = document.getElementById('review-product-select');
  if (select) {
    select.innerHTML = PRODUCTS.map((product) => `<option value="${product.id}">${product.name}</option>`).join('');
  }

  const productSelect = document.getElementById('product-select');
  if (productSelect) {
    productSelect.innerHTML = PRODUCTS.map((product) => `<option value="${product.id}">${product.name}</option>`).join('');
  }
}

function handleAuthLogin(event) {
  event.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();

  if (!email || !password) {
    showToast('Please enter your credentials.');
    return;
  }

  const user = { name: email.split('@')[0].replace(/\./g, ' ') || 'Guest', email };
  setUser(user);
  renderAuthState();
  hideModal('auth-modal');
  showToast(`Welcome back, ${user.name}!`);
  document.getElementById('login-form').reset();
}

function handleAuthRegister(event) {
  event.preventDefault();
  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value.trim();

  if (!name || !email || !password) {
    showToast('Please complete the registration form.');
    return;
  }

  const user = { name, email };
  setUser(user);
  renderAuthState();
  hideModal('auth-modal');
  showToast(`Welcome, ${name}!`);
  document.getElementById('register-form').reset();
}

function checkoutCart() {
  const cart = getCart();
  if (!cart.length) {
    showToast('Your cart is empty.');
    return;
  }

  const user = getUser();
  if (!user) {
    showModal('auth-modal');
    showToast('Please log in to continue checkout.');
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const orders = loadStored(ORDERS_KEY, []);
  orders.unshift({
    id: `ORD-${Date.now()}`,
    customer: user.name,
    items: cart,
    total: subtotal,
    date: new Date().toISOString()
  });
  saveStored(ORDERS_KEY, orders);
  setCart([]);
  renderCartDrawer();
  updateHeaderCount();
  showToast('Order placed successfully!');
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const addCartButton = event.target.closest('[data-add-cart]');
    if (addCartButton) {
      addToCart(addCartButton.dataset.addCart);
      return;
    }

    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      openProductModal(viewButton.dataset.view);
      return;
    }

    const wishlistButton = event.target.closest('[data-wishlist]');
    if (wishlistButton) {
      toggleWishlist(wishlistButton.dataset.wishlist);
      return;
    }

    const cartTrigger = event.target.closest('#cart-button');
    if (cartTrigger) {
      const cartDrawer = document.getElementById('cart-drawer');
      cartDrawer?.classList.toggle('open');
      return;
    }

    const wishlistTrigger = event.target.closest('#wishlist-button');
    if (wishlistTrigger) {
      const wishlistDrawer = document.getElementById('wishlist-drawer');
      wishlistDrawer?.classList.toggle('open');
      return;
    }

    const closeDrawer = event.target.closest('[data-close]');
    if (closeDrawer) {
      document.getElementById(closeDrawer.dataset.close)?.classList.remove('open');
      hideModal(closeDrawer.dataset.close);
      return;
    }

    const closeModal = event.target.closest('.close-modal');
    if (closeModal) {
      hideModal(closeModal.parentElement.parentElement.id);
      return;
    }

    const increaseButton = event.target.closest('[data-increase]');
    if (increaseButton) {
      const cart = getCart();
      const item = cart.find((entry) => entry.id === increaseButton.dataset.increase);
      if (item) item.quantity += 1;
      setCart(cart);
      renderCartDrawer();
      updateHeaderCount();
      return;
    }

    const decreaseButton = event.target.closest('[data-decrease]');
    if (decreaseButton) {
      const cart = getCart();
      const item = cart.find((entry) => entry.id === decreaseButton.dataset.decrease);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          const next = cart.filter((entry) => entry.id !== decreaseButton.dataset.decrease);
          setCart(next);
        } else {
          setCart(cart);
        }
      }
      renderCartDrawer();
      updateHeaderCount();
      return;
    }

    const removeButton = event.target.closest('[data-remove]');
    if (removeButton) {
      const next = getCart().filter((entry) => entry.id !== removeButton.dataset.remove);
      setCart(next);
      renderCartDrawer();
      updateHeaderCount();
      return;
    }

    const wishlistRemove = event.target.closest('[data-wishlist-remove]');
    if (wishlistRemove) {
      toggleWishlist(wishlistRemove.dataset.wishlistRemove);
      return;
    }

    const authTab = event.target.closest('.auth-tab');
    if (authTab) {
      document.querySelectorAll('.auth-tab').forEach((tab) => tab.classList.toggle('active', tab === authTab));
      const mode = authTab.dataset.authMode;
      document.getElementById('login-form').classList.toggle('active', mode === 'login');
      document.getElementById('register-form').classList.toggle('active', mode === 'register');
      return;
    }
  });

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('apply-coupon')?.addEventListener('click', applyCoupon);
  document.getElementById('checkout-button')?.addEventListener('click', checkoutCart);
  document.getElementById('auth-button')?.addEventListener('click', () => showModal('auth-modal'));
  document.getElementById('login-form')?.addEventListener('submit', handleAuthLogin);
  document.getElementById('register-form')?.addEventListener('submit', handleAuthRegister);
  document.getElementById('customer-review-form')?.addEventListener('submit', handleReviewSubmit);
  document.getElementById('review-form')?.addEventListener('submit', handleReviewSubmit);

  document.querySelectorAll('.category-card').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.category-card').forEach((item) => item.classList.toggle('active', item === button));
      renderProducts();
    });
  });

  document.getElementById('shop-search')?.addEventListener('input', renderProducts);
  document.getElementById('sort-select')?.addEventListener('change', renderProducts);
  document.getElementById('price-filter')?.addEventListener('input', (event) => {
    const priceOutput = document.getElementById('price-output');
    if (priceOutput) priceOutput.textContent = formatCurrency(event.target.value);
    renderProducts();
  });

  document.querySelectorAll('.rating-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.rating-button').forEach((item) => item.classList.toggle('active', item === button));
      renderProducts();
    });
  });

  document.getElementById('global-search')?.addEventListener('input', (event) => {
    const term = event.target.value.trim().toLowerCase();
    const shopSearch = document.getElementById('shop-search');
    if (shopSearch) shopSearch.value = term;
    renderProducts();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.drawer.open').forEach((drawer) => drawer.classList.remove('open'));
      document.querySelectorAll('.modal:not(.hidden)').forEach((modal) => modal.classList.add('hidden'));
    }
  });
}

function initHomePage() {
  populateReviewProducts();
  renderFeaturedProducts();
  renderProducts();
  renderCartDrawer();
  renderWishlistDrawer();
  renderReviewList();
  renderAuthState();
  updateHeaderCount();
  initTheme();
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  initHomePage();
});
