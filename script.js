const products = [
  {
    id: 1,
    name: "Canvas Shoes",
    price: 2000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "Breathable and lightweight shoes perfect for daily use."
  },
  {
    id: 2,
    name: "Minimal Watch",
    price: 1700,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    description: "Clean design with a modern leather strap."
  },
  {
    id: 3,
    name: "Ceramic Mug",
    price: 550,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    description: "A simple mug for coffee, tea or cocoa."
  },
  {
    id: 4,
    name: "Wireless Headphones",
    price: 4500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description: "Comfortable headphones with clear sound."
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 1200,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description: "Warm lighting for your workspace or bedside."
  },
  {
    id: 6,
    name: "Indoor Plant",
    price: 800,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
    description: "A fresh green plant to brighten your room."
  }
];

const page = document.body.dataset.page;
let toastTimer;

function getCart() {
  const cart = localStorage.getItem("cartItems");
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem("cartItems", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

function showToast(message) {
  let toast = document.getElementById("toastMessage");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastMessage";
    toast.className = "toast-message";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function createProductCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-details">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">
          <span class="product-price">₹${product.price.toFixed(2)}</span>
          <button class="button add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(containerId, items) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = items.map(createProductCard).join("");
}

function addToCart(productId) {
  const cart = getCart();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return;
  }

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`${product.name} added to cart.`);
}

function setupAddToCartButtons() {
  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("add-to-cart")) {
      const productId = Number(event.target.dataset.id);
      addToCart(productId);
    }

    if (event.target.classList.contains("remove-button")) {
      const productId = Number(event.target.dataset.id);
      removeFromCart(productId);
    }
  });
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCartPage();
  renderCheckoutSummary();
}

function renderCartPage() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const totalItems = document.getElementById("totalItems");

  if (!cartItemsContainer || !cartTotal || !totalItems) {
    return;
  }

  const cart = getCart();

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add products from the products page to see them here.</p>
      </div>
    `;
    cartTotal.textContent = "₹0.00";
    totalItems.textContent = "0";
    return;
  }

  cartItemsContainer.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price.toFixed(2)}</p>
        <p>Quantity: ${item.quantity}</p>
      </div>
      <button class="remove-button" data-id="${item.id}">Remove</button>
    </article>
  `).join("");

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  totalItems.textContent = itemCount;
  cartTotal.textContent = `₹${totalPrice.toFixed(2)}`;
}

function renderCheckoutSummary() {
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");

  if (!checkoutItems || !checkoutTotal) {
    return;
  }

  const cart = getCart();

  if (cart.length === 0) {
    checkoutItems.innerHTML = `
      <div class="empty-state">
        <p>Your cart is empty. Add some products before checkout.</p>
      </div>
    `;
    checkoutTotal.textContent = "₹0.00";
    return;
  }

  checkoutItems.innerHTML = cart.map((item) => `
    <div class="checkout-item">
      <span>${item.name} x ${item.quantity}</span>
      <strong>₹${(item.price * item.quantity).toFixed(2)}</strong>
    </div>
  `).join("");

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  checkoutTotal.textContent = `₹${totalPrice.toFixed(2)}`;
}

function setupCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  const message = document.getElementById("formMessage");

  if (!form || !message) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
      message.textContent = "Your cart is empty. Please add products first.";
      return;
    }

    saveCart([]);
    updateCartCount();
    renderCheckoutSummary();
    form.reset();
    message.textContent = "Order placed successfully. Thank you for shopping.";
  });
}

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

function initializePage() {
  updateCartCount();
  setupAddToCartButtons();
  setupCheckoutForm();
  setupMobileMenu();

  if (page === "home") {
    renderProducts("featuredProducts", products.slice(0, 3));
  }

  if (page === "products") {
    renderProducts("allProducts", products);
  }

  if (page === "cart") {
    renderCartPage();
  }

  if (page === "checkout") {
    renderCheckoutSummary();
  }
}

initializePage();
