const CART_KEY = 'trendmart-cart';
const USER_KEY = 'trendmart-user';
const ORDERS_KEY = 'trendmart-orders';

const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function getCart() {
  return safeParse(localStorage.getItem(CART_KEY), []);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getUser() {
  return safeParse(localStorage.getItem(USER_KEY), null);
}

function findProduct(productId) {
  const products = [
    { id: 'nova-x1', name: 'Nova X1', price: 699, image: 'images/phone.png' },
    { id: 'aerobook-pro', name: 'AeroBook Pro', price: 1299, image: 'images/laptop.png' },
    { id: 'echo-air', name: 'Echo Air', price: 199, image: 'images/watch.png' },
    { id: 'sprint-runner', name: 'Sprint Runner', price: 120, image: 'images/tshirt.png' },
    { id: 'harbor-wind', name: 'Harbor Wind', price: 180, image: 'images/jacket.png' },
    { id: 'velora-max', name: 'Velora Max', price: 90, image: 'images/tshirt.png' },
    { id: 'luna-bloom', name: 'Luna Bloom', price: 65, image: 'images/phone.png' },
    { id: 'pureblend-mini', name: 'PureBlend Mini', price: 79, image: 'images/laptop.png' },
    { id: 'altitude-pro', name: 'Altitude Pro', price: 145, image: 'images/watch.png' },
    { id: 'pulse-s', name: 'Pulse S', price: 260, image: 'images/watch.png' },
    { id: 'flexseat', name: 'FlexSeat', price: 220, image: 'images/laptop.png' },
    { id: 'glow-nest', name: 'GlowNest', price: 45, image: 'images/phone.png' }
  ];

  return products.find((product) => product.id === productId) || null;
}

function renderCart() {
  const cart = getCart();
  const cartItems = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');

  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-state">Your cart is empty. <a href="index.html#shop">Browse products</a>.</div>';
    if (subtotalEl) subtotalEl.textContent = formatCurrency(0);
    if (totalEl) totalEl.textContent = formatCurrency(0);
    return;
  }

  let subtotal = 0;

  cartItems.innerHTML = cart.map((entry) => {
    const product = findProduct(entry.id);
    if (!product) return '';
    subtotal += product.price * entry.quantity;
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}" />
        <div class="cart-item-details">
          <h3>${product.name}</h3>
          <p>${formatCurrency(product.price)} each</p>
          <div class="cart-controls">
            <button type="button" data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${entry.quantity}</span>
            <button type="button" data-increase="${product.id}" aria-label="Increase quantity">+</button>
            <button type="button" class="remove-btn" data-remove="${product.id}">Remove</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (totalEl) totalEl.textContent = formatCurrency(subtotal);
}

function adjustCartQuantity(productId, change) {
  const cart = getCart();
  const entry = cart.find((item) => item.id === productId);

  if (!entry) return;

  entry.quantity += change;
  if (entry.quantity <= 0) {
    const nextCart = cart.filter((item) => item.id !== productId);
    saveCart(nextCart);
  } else {
    saveCart(cart);
  }

  renderCart();
}

function applyCoupon() {
  const code = document.getElementById('coupon-code')?.value.trim().toUpperCase();
  const totalElement = document.getElementById('cart-total');
  const subtotalElement = document.getElementById('cart-subtotal');
  const subtotal = getCart().reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (!code) {
    totalElement.textContent = formatCurrency(subtotal);
    return;
  }

  if (code === 'TREND10') {
    const discounted = subtotal * 0.9;
    totalElement.textContent = formatCurrency(discounted);
    subtotalElement.textContent = formatCurrency(subtotal);
    return;
  }

  totalElement.textContent = formatCurrency(subtotal);
}

function checkoutCart() {
  const cart = getCart();
  if (!cart.length) {
    alert('Your cart is empty.');
    return;
  }

  const user = getUser();
  if (!user) {
    alert('Please log in to complete checkout.');
    window.location.href = 'index.html';
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const orders = safeParse(localStorage.getItem(ORDERS_KEY), []);
  orders.unshift({
    id: `ORD-${Date.now()}`,
    customer: user.name,
    items: cart,
    total: subtotal,
    date: new Date().toISOString()
  });
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  saveCart([]);
  renderCart();
  alert(`Thanks ${user.name}! Your order has been placed. Total: ${formatCurrency(subtotal)}`);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  document.getElementById('checkout-btn')?.addEventListener('click', checkoutCart);
  document.getElementById('apply-coupon')?.addEventListener('click', applyCoupon);
  document.getElementById('auth-button')?.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  document.addEventListener('click', (event) => {
    const increase = event.target.closest('[data-increase]');
    if (increase) {
      adjustCartQuantity(increase.dataset.increase, 1);
      return;
    }

    const decrease = event.target.closest('[data-decrease]');
    if (decrease) {
      adjustCartQuantity(decrease.dataset.decrease, -1);
      return;
    }

    const remove = event.target.closest('[data-remove]');
    if (remove) {
      const nextCart = getCart().filter((item) => item.id !== remove.dataset.remove);
      saveCart(nextCart);
      renderCart();
    }
  });
});
