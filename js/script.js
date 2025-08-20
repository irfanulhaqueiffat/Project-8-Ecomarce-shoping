// Fake API (simulating fetch)
const fakeApi = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {id:1, name:"Sneakers", price:59.99, image:"https://picsum.photos/200?random=1"},
        {id:2, name:"Backpack", price:39.99, image:"https://picsum.photos/200?random=2"},
        {id:3, name:"Smartwatch", price:99.99, image:"https://picsum.photos/200?random=3"},
        {id:4, name:"Headphones", price:49.99, image:"https://picsum.photos/200?random=4"},
        {id:5, name:"Hoodie", price:29.99, image:"https://picsum.photos/200?random=5"},
      ]);
    }, 600);
  });
};

// DOM Elements
const grid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

let products = [];
let cart = [];

// Load Products
fakeApi().then((data) => {
  products = data;
  renderProducts(products);
});

function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

// Add to Cart
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({...product, qty:1});
  }
  updateCart();
}

// Update Cart
function updateCart() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <p>${item.name} x${item.qty}</p>
        <p>${(item.price * item.qty).toFixed(2)}</p>
      </div>
    `;
    cartItemsEl.appendChild(el);
  });
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartTotal.textContent = total.toFixed(2);
}

// Toggle Cart
cartBtn.addEventListener("click", () => {
  cartDrawer.classList.add("active");
});
closeCart.addEventListener("click", () => {
  cartDrawer.classList.remove("active");
});

// Search
searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(q));
  renderProducts(filtered);
});

// Sort
sortSelect.addEventListener("change", (e) => {
  let sorted = [...products];
  if (e.target.value === "low") sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === "high") sorted.sort((a,b)=>b.price-a.price);
  renderProducts(sorted);
});
