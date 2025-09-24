// Add to Cart using localStorage
const cartCount = document.getElementById("cart-count");

function loadCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  let cart = loadCart();
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
}

document.querySelectorAll(".buy-btn").forEach(button => {
  button.addEventListener("click", () => {
    let name = button.getAttribute("data-name");
    let price = parseFloat(button.getAttribute("data-price"));

    let cart = loadCart();
    let existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    saveCart(cart);
    updateCartCount();
  });
});

// On page load
updateCartCount();



document.addEventListener("DOMContentLoaded", () => {
  const reviewSections = document.querySelectorAll(".review-section");

  reviewSections.forEach(section => {
    const productId = section.getAttribute("data-product-id") || "default-product";
    const form = section.querySelector(".review-form");
    const reviewList = section.querySelector(".review-list");

    
    function renderStars(rating) {
      const maxStars = 5;
      let stars = "";
      for (let i = 1; i <= maxStars; i++) {
        stars += i <= rating ? "⭐" : "☆";
      }
      return stars;
    }


    function loadReviews() {
      const reviews = JSON.parse(localStorage.getItem("reviews-" + productId)) || [];
      reviewList.innerHTML = reviews.map(r => `
        <div class="review">
          <strong>${r.name}</strong> (${renderStars(r.rating)})<br>
          <p>${r.comment}</p>
        </div>
      `).join("");
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector(".reviewer-name").value;
      const rating = form.querySelector(".review-rating").value;
      const comment = form.querySelector(".review-comment").value;

      const reviews = JSON.parse(localStorage.getItem("reviews-" + productId)) || [];
      reviews.push({ name, rating, comment });
      localStorage.setItem("reviews-" + productId, JSON.stringify(reviews));

      form.reset();
      loadReviews();
    });

    loadReviews();
  });
});



// Review system for reviews.html
document.addEventListener("DOMContentLoaded", () => {
  const productSelect = document.getElementById("product-select");
  const form = document.getElementById("review-form");
  const reviewList = document.getElementById("review-list");

  function renderStars(rating) {
    const maxStars = 5;
    let stars = "";
    for (let i = 1; i <= maxStars; i++) {
      stars += i <= rating ? "⭐" : "☆";
    }
    return stars;
  }

  function loadReviews(productId) {
    const reviews = JSON.parse(localStorage.getItem("reviews-" + productId)) || [];
    reviewList.innerHTML = reviews.map(r => `
      <div class="review">
        <strong>${r.name}</strong> (${renderStars(r.rating)})<br>
        <p>${r.comment}</p>
      </div>
    `).join("");
  }

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("reviewer-name").value;
      const rating = document.getElementById("review-rating").value;
      const comment = document.getElementById("review-comment").value;
      const productId = productSelect.value;

      const reviews = JSON.parse(localStorage.getItem("reviews-" + productId)) || [];
      reviews.push({ name, rating, comment });
      localStorage.setItem("reviews-" + productId, JSON.stringify(reviews));

      form.reset();
      loadReviews(productId);
    });
  }

  if (productSelect) {
    productSelect.addEventListener("change", () => {
      loadReviews(productSelect.value);
    });
    loadReviews(productSelect.value);
  }
});
