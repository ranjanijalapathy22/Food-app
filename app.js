// App State
let selectedCategory = 'All';
let activeFilters = { veg: false, nonveg: false, toprated: false };
let currentDetailItem = menuItems[0];
let currentDetailSize = { name: 'Regular', addPrice: 0 };
let currentDetailQty = 1;
let cart = [
  { ...menuItems[0], size: 'Regular', unitPrice: 249, qty: 1 },
  { ...menuItems[1], size: 'Regular', unitPrice: 149, qty: 1 }
];

// Navigation
function navigate(screenId) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (screenId === 'cart') renderCart();
  if (screenId === 'search') renderSearchResults();
  lucide.createIcons();
}

// Toast Notification
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').innerText = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 2500);
}

// Render Home Page
function renderHome() {
  const catContainer = document.getElementById('home-categories');
  catContainer.innerHTML = categories.slice(1).map(cat => `
    <button onclick="selectedCategory='${cat.id}'; navigate('restaurants'); renderCategoryPills(); renderRestaurantsList();" class="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 hover:border-cravio-orange flex flex-col items-center gap-2 transition">
      <img src="${cat.img}" alt="${cat.name}" class="w-12 h-12 rounded-full object-cover">
      <span class="text-xs font-bold text-gray-800">${cat.name}</span>
    </button>
  `).join('');

  const restContainer = document.getElementById('home-restaurants');
  restContainer.innerHTML = menuItems.slice(0, 3).map(item => createFoodCard(item)).join('');
}

// Reusable Food Card Component
function createFoodCard(item) {
  return `
    <div onclick="openFoodDetails(${item.id})" class="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-200 cursor-pointer transition group">
      <div class="relative h-44 overflow-hidden">
        <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
        <span class="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 shadow">
          <span class="w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}"></span>
          ${item.isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      </div>
      <div class="p-4">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-bold text-gray-900 text-base">${item.restaurant}</h3>
            <p class="text-xs text-gray-500">${item.name}</p>
          </div>
          <span class="font-extrabold text-cravio-orange text-sm">₹${item.price}</span>
        </div>
        <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-50 text-xs text-gray-500 font-medium">
          <span class="flex items-center gap-1 text-gray-800 font-bold">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> ${item.rating} (${item.reviews})
          </span>
          <span>${item.time}</span>
        </div>
      </div>
    </div>
  `;
}

// Restaurants Filtering
function renderCategoryPills() {
  const container = document.getElementById('restaurant-category-pills');
  container.innerHTML = categories.map(cat => `
    <button onclick="selectedCategory='${cat.id}'; renderCategoryPills(); renderRestaurantsList();" class="px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${selectedCategory === cat.id ? 'bg-cravio-orange text-white shadow' : 'bg-white text-gray-700 border border-gray-200 hover:border-cravio-orange'}">
      ${cat.name}
    </button>
  `).join('');
}

function renderRestaurantsList() {
  const query = (document.getElementById('restaurant-search-input')?.value || '').toLowerCase();
  const filtered = menuItems.filter(item => {
    const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchQuery = item.restaurant.toLowerCase().includes(query) || item.name.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });
  document.getElementById('restaurants-grid').innerHTML =
    filtered.map(createFoodCard).join('') ||
    `<p class="text-gray-500 col-span-full text-center py-8">No restaurants found.</p>`;
  lucide.createIcons();
}

// Food Details Logic
function openFoodDetails(id) {
  currentDetailItem = menuItems.find(i => i.id === id);
  currentDetailSize = { name: 'Regular', addPrice: 0 };
  currentDetailQty = 1;

  document.getElementById('detail-img').src = currentDetailItem.img;
  document.getElementById('detail-name').innerText = currentDetailItem.name;
  document.getElementById('detail-rating').innerText = currentDetailItem.rating;
  document.getElementById('detail-reviews').innerText = `(${currentDetailItem.reviews} reviews)`;
  document.getElementById('detail-desc').innerText = currentDetailItem.desc;
  document.getElementById('detail-qty').innerText = 1;

  selectSize('Regular', 0);
  navigate('food-details');
}

function selectSize(name, addPrice) {
  currentDetailSize = { name, addPrice };
  document.querySelectorAll('.size-btn').forEach(btn => {
    if (btn.dataset.size === name) {
      btn.classList.add('border-cravio-orange', 'bg-cravio-orange', 'text-white');
      btn.classList.remove('border-gray-200', 'text-gray-700');
    } else {
      btn.classList.remove('border-cravio-orange', 'bg-cravio-orange', 'text-white');
      btn.classList.add('border-gray-200', 'text-gray-700');
    }
  });
  updateDetailPriceDisplay();
}

function updateDetailQty(delta) {
  currentDetailQty = Math.max(1, currentDetailQty + delta);
  document.getElementById('detail-qty').innerText = currentDetailQty;
  updateDetailPriceDisplay();
}

function updateDetailPriceDisplay() {
  const total = (currentDetailItem.price + currentDetailSize.addPrice) * currentDetailQty;
  document.getElementById('detail-price').innerText = total;
}

function addCurrentItemToCart() {
  const unitPrice = currentDetailItem.price + currentDetailSize.addPrice;
  const existing = cart.find(c => c.id === currentDetailItem.id && c.size === currentDetailSize.name);
  if (existing) {
    existing.qty += currentDetailQty;
  } else {
    cart.push({ ...currentDetailItem, size: currentDetailSize.name, unitPrice, qty: currentDetailQty });
  }
  updateCartBadges();
  showToast(`${currentDetailItem.name} added to cart!`);
  navigate('cart');
}

function toggleFavorite(btn) {
  const icon = btn.querySelector('svg');
  icon.classList.toggle('fill-red-500');
  icon.classList.toggle('text-red-500');
}

// Search & Filter Logic
function toggleFilterChip(type) {
  activeFilters[type] = !activeFilters[type];
  const chip = document.getElementById(`chip-${type}`);
  if (activeFilters[type]) {
    chip.classList.add('border-cravio-orange', 'bg-cravio-soft', 'text-cravio-orange');
  } else {
    chip.classList.remove('border-cravio-orange', 'bg-cravio-soft', 'text-cravio-orange');
  }
  renderSearchResults();
}

function clearSearchFilters() {
  activeFilters = { veg: false, nonveg: false, toprated: false };
  document.getElementById('global-search-input').value = '';
  ['veg', 'nonveg', 'toprated'].forEach(t => {
    document.getElementById(`chip-${t}`).classList.remove('border-cravio-orange', 'bg-cravio-soft', 'text-cravio-orange');
  });
  renderSearchResults();
}

function renderSearchResults() {
  const q = (document.getElementById('global-search-input')?.value || '').toLowerCase();
  const filtered = menuItems.filter(item => {
    const matchQ = item.name.toLowerCase().includes(q) || item.restaurant.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    const matchVeg = !activeFilters.veg || item.isVeg;
    const matchNonVeg = !activeFilters.nonveg || !item.isVeg;
    const matchTop = !activeFilters.toprated || item.rating >= 4.5;
    return matchQ && matchVeg && matchNonVeg && matchTop;
  });
  document.getElementById('search-results-list').innerHTML =
    filtered.map(createFoodCard).join('') ||
    `<p class="text-gray-500 col-span-full text-center py-8">No matching dishes found.</p>`;
  lucide.createIcons();
}

// Shopping Cart Logic
function updateCartBadges() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  ['header-cart-badge', 'mobile-cart-badge'].forEach(id => {
    const el = document.getElementById(id);
    el.innerText = totalItems;
    if (totalItems > 0) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  document.getElementById('cart-count-title').innerText = cart.reduce((s, i) => s + i.qty, 0);

  if (cart.length === 0) {
    container.innerHTML = `<div class="bg-white rounded-3xl p-10 text-center text-gray-500 border border-gray-100">Your cart is empty. <br><button onclick="navigate('restaurants')" class="mt-4 text-cravio-orange font-bold hover:underline">Explore Restaurants →</button></div>`;
    document.getElementById('cart-summary-card').classList.add('hidden');
    return;
  }

  document.getElementById('cart-summary-card').classList.remove('hidden');
  container.innerHTML = cart.map((item, idx) => `
    <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
      <img src="${item.img}" alt="${item.name}" class="w-20 h-20 rounded-xl object-cover flex-shrink-0">
      <div class="flex-1">
        <div class="flex items-start justify-between">
          <div>
            <h4 class="font-bold text-sm text-gray-900">${item.name}</h4>
            <p class="text-xs text-gray-500">${item.size} • ₹${item.unitPrice}</p>
          </div>
          <button onclick="removeFromCart(${idx})" class="text-gray-400 hover:text-red-500">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="flex items-center justify-between mt-3">
          <div class="flex items-center gap-3 bg-gray-100 rounded-full px-2.5 py-1">
            <button onclick="changeCartQty(${idx}, -1)" class="w-6 h-6 rounded-full bg-white shadow text-xs font-bold">-</button>
            <span class="text-xs font-bold">${item.qty}</span>
            <button onclick="changeCartQty(${idx}, 1)" class="w-6 h-6 rounded-full bg-white shadow text-xs font-bold">+</button>
          </div>
          <span class="font-extrabold text-sm text-gray-900">₹${item.unitPrice * item.qty}</span>
        </div>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const delivery = 40;
  document.getElementById('cart-subtotal').innerText = subtotal;
  document.getElementById('cart-delivery').innerText = delivery;
  document.getElementById('cart-total').innerText = subtotal + delivery;
  document.getElementById('checkout-total').innerText = subtotal + delivery;
  lucide.createIcons();
}

function changeCartQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartBadges();
  renderCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCartBadges();
  renderCart();
}

function clearCart() {
  cart = [];
  updateCartBadges();
  renderCart();
}

function proceedToCheckout() {
  if (cart.length === 0) return;
  navigate('checkout');
}

function placeOrder() {
  const orderId = '#CRV' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('confirm-order-id').innerText = orderId;
  cart = [];
  updateCartBadges();
  navigate('confirmation');
}

// Auth Tab Switching
function switchAuthTab(mode) {
  const isLogin = mode === 'login';
  document.getElementById('tab-login').className = isLogin
    ? 'flex-1 py-2 text-sm font-bold rounded-lg bg-white shadow text-cravio-orange transition'
    : 'flex-1 py-2 text-sm font-bold rounded-lg text-gray-500 transition';
  document.getElementById('tab-register').className = !isLogin
    ? 'flex-1 py-2 text-sm font-bold rounded-lg bg-white shadow text-cravio-orange transition'
    : 'flex-1 py-2 text-sm font-bold rounded-lg text-gray-500 transition';
  document.getElementById('auth-title').innerText = isLogin ? 'Welcome Back!' : 'Create Account';
  document.getElementById('auth-subtitle').innerText = isLogin ? 'Login to continue your food journey' : 'Sign up to start ordering delicious food';
  document.getElementById('auth-submit-btn').innerText = isLogin ? 'Login →' : 'Register →';
  document.getElementById('register-name-field').classList.toggle('hidden', isLogin);
}

function handleAuthSubmit(e) {
  e.preventDefault();
  showToast('Successfully signed in!');
  navigate('home');
}

// Initialize App
renderHome();
renderCategoryPills();
renderRestaurantsList();
updateCartBadges();
lucide.createIcons();
