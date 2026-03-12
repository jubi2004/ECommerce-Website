// ===========================
//  LUXE E-COMMERCE — app.js
// ===========================

// ── AUTH ──
function signup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPass').value;
  const err = document.getElementById('signupError');

  if (!name || !email || !pass) return err.textContent = 'All fields are required.';
  if (pass.length < 6) return err.textContent = 'Password must be at least 6 characters.';

  const users = JSON.parse(localStorage.getItem('luxe_users') || '[]');
  if (users.find(u => u.email === email)) return err.textContent = 'Email already registered.';

  users.push({ name, email, pass });
  localStorage.setItem('luxe_users', JSON.stringify(users));
  localStorage.setItem('luxe_session', JSON.stringify({ name, email }));
  err.textContent = '';
  updateAuthUI();
  showPage('home');
  showToast(`Welcome to LUXE, ${name}! 🎉`);
}

function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');

  if (!email || !pass) return err.textContent = 'Please enter email and password.';

  const users = JSON.parse(localStorage.getItem('luxe_users') || '[]');
  const user = users.find(u => u.email === email && u.pass === pass);
  if (!user) return err.textContent = 'Invalid email or password.';

  localStorage.setItem('luxe_session', JSON.stringify({ name: user.name, email }));
  err.textContent = '';
  updateAuthUI();
  showPage('home');
  showToast(`Welcome back, ${user.name}! 👋`);
}

function logout() {
  localStorage.removeItem('luxe_session');
  updateAuthUI();
  showPage('home');
  showToast('Logged out successfully.');
}

function updateAuthUI() {
  const session = JSON.parse(localStorage.getItem('luxe_session') || 'null');
  const btn = document.getElementById('authNavBtn');
  const greeting = document.getElementById('userGreeting');
  const greetName = document.getElementById('greetName');
  if (session) {
    btn.style.display = 'none';
    greeting.style.display = 'flex';
    greetName.textContent = `Hi, ${session.name.split(' ')[0]}`;
  } else {
    btn.style.display = 'block';
    greeting.style.display = 'none';
  }
}

// ── PRODUCT DATA ──
const products = [
  {
    id: 1, name: "Minimalist Chronograph", category: "watches",
    price: 289, oldPrice: 420, rating: 4.9, reviews: 142, sale: true,
    img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80",
    desc: "Precision Swiss movement with a sapphire crystal glass face. Brushed stainless steel case, water resistant to 50m. The perfect companion for both boardroom and adventure."
  },
  {
    id: 2, name: "Leather Tote Bag", category: "bags",
    price: 179, oldPrice: null, rating: 4.7, reviews: 89, sale: false,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
    desc: "Full-grain Italian leather, hand-stitched in Florence. Features two internal compartments and a zip pocket. Develops a beautiful patina with time."
  },
  {
    id: 3, name: "Canvas Runner", category: "shoes",
    price: 95, oldPrice: 130, rating: 4.6, reviews: 215, sale: true,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    desc: "Vulcanized canvas upper with a natural rubber sole. Lightly cushioned insole for all-day wear. Available in multiple colorways."
  },
  {
    id: 4, name: "Sterling Silver Ring", category: "accessories",
    price: 68, oldPrice: null, rating: 4.8, reviews: 312, sale: false,
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
    desc: "Handcrafted 925 sterling silver with a brushed finish. Adjustable sizing band. Comes in a premium gift box."
  },
  {
    id: 5, name: "Pilot Aviator Watch", category: "watches",
    price: 345, oldPrice: null, rating: 4.9, reviews: 77, sale: false,
    img: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80",
    desc: "Inspired by classic pilot watches from the 1940s. Anti-reflective sapphire crystal. Automatic movement with 42-hour power reserve."
  },
  {
    id: 6, name: "Structured Crossbody", category: "bags",
    price: 129, oldPrice: 185, rating: 4.5, reviews: 63, sale: true,
    img: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=500&q=80",
    desc: "Structured vegan leather crossbody with a gold-tone hardware clasp. Adjustable strap and magnetic closure. Fits a 10\" tablet."
  },
  {
    id: 7, name: "Leather Derby Shoes", category: "shoes",
    price: 215, oldPrice: null, rating: 4.7, reviews: 49, sale: false,
    img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80",
    desc: "Genuine calfskin leather upper, cemented Goodyear welt. Antique-finish leather sole. Resoleable for extended wear life."
  },
  {
    id: 8, name: "Gold Chain Bracelet", category: "accessories",
    price: 92, oldPrice: 120, rating: 4.6, reviews: 184, sale: true,
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80",
    desc: "14K gold-filled chain bracelet with a spring-ring clasp. Lightweight and comfortable. Pairs beautifully with watches and rings."
  },
  {
    id: 9, name: "Slim Mesh Watch", category: "watches",
    price: 199, oldPrice: null, rating: 4.8, reviews: 101, sale: false,
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&q=80",
    desc: "Ultra-thin case (6.5mm) with a stainless steel mesh bracelet. Japanese quartz movement. Minimalist dial with hour markers only."
  },
  {
    id: 10, name: "Woven Straw Bag", category: "bags",
    price: 85, oldPrice: null, rating: 4.4, reviews: 56, sale: false,
    img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80",
    desc: "Hand-woven natural straw with leather handles and lining. Magnetic snap closure. Perfect for summer days and beach trips."
  },
  {
    id: 11, name: "Suede Chelsea Boot", category: "shoes",
    price: 175, oldPrice: 230, rating: 4.7, reviews: 128, sale: true,
    img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80",
    desc: "Premium suede upper with elastic side gussets for easy on/off. Block heel for stability. Crepe rubber sole."
  },
  {
    id: 12, name: "Sunglasses Wayframe", category: "accessories",
    price: 145, oldPrice: null, rating: 4.9, reviews: 299, sale: false,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
    desc: "Acetate frame with polarized UV400 lenses. Lightweight and durable with spring hinges. Includes a hard case and microfiber cloth."
  }
];

// ── STATE ──
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');
let currentFilter = 'all';
let currentSort = 'default';

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderShopGrid(products);
  updateCartUI();
  updateAuthUI();
});

// ── RENDER ──
function renderFeatured() {
  const featured = products.filter(p => p.sale || p.rating >= 4.8).slice(0, 4);
  document.getElementById('featuredGrid').innerHTML = featured.map(productCard).join('');
}

function renderShopGrid(list) {
  const grid = document.getElementById('shopGrid');
  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--muted);padding:2rem 0">No products found.</p>';
    return;
  }
  grid.innerHTML = list.map(productCard).join('');
}

function productCard(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const oldPrice = p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : '';
  const saleBadge = p.sale ? '<span class="badge-sale">SALE</span>' : '';
  return `
    <div class="product-card" onclick="openModal(${p.id})">
      ${saleBadge}
      <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">${stars} <span style="color:var(--muted);font-size:.78rem">(${p.reviews})</span></div>
        <div class="product-bottom">
          <div class="product-price">${oldPrice}$${p.price}</div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">Add</button>
        </div>
      </div>
    </div>
  `;
}

// ── FILTERS & SORT ──
function filterByCategory(cat, btn) {
  currentFilter = cat;
  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyFiltersAndSort();
  if (cat !== 'all') showPage('shop');
}

function filterProducts() {
  applyFiltersAndSort();
}

function sortProducts(val) {
  currentSort = val;
  applyFiltersAndSort();
}

function applyFiltersAndSort() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  let list = products.filter(p => {
    const matchCat = currentFilter === 'all' || p.category === currentFilter;
    const matchQuery = !query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (currentSort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
  else if (currentSort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

  renderShopGrid(list);
  if (query) showPage('shop');
}

// ── MODAL ──
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const stars = '★'.repeat(Math.floor(p.rating));
  const oldPrice = p.oldPrice ? `<span class="old">$${p.oldPrice}</span>` : '';
  document.getElementById('modalBody').innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.name}"/>
    <div class="modal-info">
      <div class="modal-cat">${p.category}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-rating">${stars} <span style="color:var(--muted);font-size:.85rem">${p.rating} · ${p.reviews} reviews</span></div>
      <div class="modal-desc">${p.desc}</div>
      <div class="modal-price">${oldPrice}$${p.price}</div>
      <button class="btn-primary w-full" onclick="addToCart(${p.id}); closeModal()">Add to Cart →</button>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── CART ──
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  saveCart();
  updateCartUI();
  showToast(`"${p.name}" added to cart ✓`);
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartBadge').textContent = count;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (!cart.length) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty 🛒</div>';
    footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">$${(c.price * c.qty).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${c.id}, -1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})" title="Remove">✕</button>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
  footerEl.style.display = 'block';
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const open = drawer.classList.toggle('open');
  overlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function checkout() {
  showToast('🎉 Order placed! Thank you for shopping with LUXE.');
  clearCart();
  toggleCart();
}

// ── PAGE NAV ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  // update nav active link
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const link = [...document.querySelectorAll('.nav-links a')].find(a => a.getAttribute('onclick')?.includes(id));
  if (link) link.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ── KEYBOARD ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    const drawer = document.getElementById('cartDrawer');
    if (drawer.classList.contains('open')) toggleCart();
  }
});
