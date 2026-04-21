// Products module

let allProducts = [];
let filteredProducts = [];
const PAGE_SIZE = 8;
let currentPage = 1;

async function loadProducts() {
  const res = await fetch('data/products.json');
  allProducts = await res.json();
  return allProducts;
}

function renderProductCard(product) {
  const inWishlist = typeof Wishlist !== 'undefined' && Wishlist.has(product.id);
  const avgRating = typeof Rating !== 'undefined'
    ? Rating.getAverage(product.id, product.rating)
    : product.rating;

  return `
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-all overflow-hidden group relative">
      <!-- Wishlist btn -->
      <button onclick="toggleWishlistCard(${product.id}, this)"
        class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-700/80 backdrop-blur flex items-center justify-center shadow hover:scale-110 transition-transform"
        title="${inWishlist ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}">
        <span class="${inWishlist ? 'text-red-500' : 'text-gray-400'}">${inWishlist ? '❤️' : '🤍'}</span>
      </button>
      <a href="product-detail.html?id=${product.id}">
        <div class="overflow-hidden h-48">
          <img src="${product.image}" alt="${product.name}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
        </div>
      </a>
      <div class="p-4">
        <span class="text-xs bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 px-2 py-1 rounded-full font-medium">${product.category}</span>
        <a href="product-detail.html?id=${product.id}">
          <h3 class="mt-2 font-semibold text-gray-800 dark:text-gray-100 hover:text-green-600 dark:hover:text-green-400 transition-colors line-clamp-2 text-sm">${product.name}</h3>
        </a>
        <div class="mt-1 text-sm">${Utils.renderStars(avgRating)}</div>
        <div class="mt-2 flex items-center justify-between">
          <span class="text-green-600 dark:text-green-400 font-bold">${Utils.formatPrice(product.price)}</span>
          <span class="text-xs text-gray-400 dark:text-gray-500">Stok: ${product.stock}</span>
        </div>
        <button onclick="addToCartFromList(${product.id})"
          class="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl text-sm font-medium transition-colors">
          + Keranjang
        </button>
      </div>
    </div>`;
}

function toggleWishlistCard(productId, btn) {
  if (!Utils.requireAuth()) return;
  const isNowInWishlist = Wishlist.toggle(productId);
  const span = btn.querySelector('span');
  span.textContent = isNowInWishlist ? '❤️' : '🤍';
  span.className = isNowInWishlist ? 'text-red-500' : 'text-gray-400';
}

function addToCartFromList(productId) {
  if (!Utils.requireAuth()) return;
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const cart = Utils.getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    if (existing.qty >= product.stock) {
      Utils.showToast('Stok tidak mencukupi!', 'warning');
      return;
    }
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }
  Utils.saveCart(cart);
  Utils.showToast(`"${product.name}" ditambahkan ke keranjang!`);
}

function renderPagination(total, page) {
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const el = document.getElementById('pagination');
  if (!el) return;
  if (totalPages <= 1) { el.innerHTML = ''; return; }

  let pages = '';
  for (let i = 1; i <= totalPages; i++) {
    pages += `<button onclick="goToPage(${i})"
      class="w-9 h-9 rounded-xl text-sm font-medium transition-colors
        ${i === page
          ? 'bg-green-600 text-white'
          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 border dark:border-gray-700'}">${i}</button>`;
  }

  el.innerHTML = `
    <div class="flex items-center justify-center gap-2 mt-8 flex-wrap">
      <button onclick="goToPage(${page - 1})" ${page === 1 ? 'disabled' : ''}
        class="px-3 h-9 rounded-xl text-sm border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300
          hover:bg-green-50 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">← Prev</button>
      ${pages}
      <button onclick="goToPage(${page + 1})" ${page === totalPages ? 'disabled' : ''}
        class="px-3 h-9 rounded-xl text-sm border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300
          hover:bg-green-50 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next →</button>
    </div>`;
}

function goToPage(page) {
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  const start = (page - 1) * PAGE_SIZE;
  const slice = filteredProducts.slice(start, start + PAGE_SIZE);
  const grid = document.getElementById('product-grid');
  grid.innerHTML = slice.map(renderProductCard).join('');
  renderPagination(filteredProducts.length, currentPage);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function initProductsPage() {
  if (!Utils.requireAuth()) return;

  await loadProducts();
  renderNavbar();
  Utils.updateCartBadge();
  Wishlist.updateBadge();

  const grid = document.getElementById('product-grid');
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const priceFilter = document.getElementById('price-filter');
  const sortFilter = document.getElementById('sort-filter');
  const resultCount = document.getElementById('result-count');

  // Populate categories
  const categories = ['Semua', ...new Set(allProducts.map(p => p.category))];
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat === 'Semua' ? '' : cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });

  function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const price = priceFilter.value;
    const sort = sortFilter.value;

    filteredProducts = allProducts.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search);
      const matchCat = !category || p.category === category;
      let matchPrice = true;
      if (price === 'under200') matchPrice = p.price < 200000;
      else if (price === '200-500') matchPrice = p.price >= 200000 && p.price <= 500000;
      else if (price === '500-1000') matchPrice = p.price > 500000 && p.price <= 1000000;
      else if (price === 'over1000') matchPrice = p.price > 1000000;
      return matchSearch && matchCat && matchPrice;
    });

    if (sort === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') filteredProducts.sort((a, b) => b.rating - a.rating);
    else if (sort === 'name') filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

    resultCount.textContent = `${filteredProducts.length} produk ditemukan`;
    currentPage = 1;

    if (filteredProducts.length === 0) {
      grid.innerHTML = `<div class="col-span-full text-center py-16 text-gray-400 dark:text-gray-500">
        <div class="text-5xl mb-3">🔍</div><p class="text-lg">Produk tidak ditemukan</p></div>`;
      document.getElementById('pagination').innerHTML = '';
      return;
    }

    goToPage(1);
  }

  searchInput.addEventListener('input', applyFilters);
  categoryFilter.addEventListener('change', applyFilters);
  priceFilter.addEventListener('change', applyFilters);
  sortFilter.addEventListener('change', applyFilters);

  applyFilters();
}

async function initProductDetailPage() {
  if (!Utils.requireAuth()) return;

  await loadProducts();
  renderNavbar();
  Utils.updateCartBadge();
  Wishlist.updateBadge();

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = allProducts.find(p => p.id === id);

  if (!product) {
    document.getElementById('product-detail').innerHTML = `<p class="text-center text-gray-500 py-20">Produk tidak ditemukan.</p>`;
    return;
  }

  const inWishlist = Wishlist.has(product.id);
  const avgRating = Rating.getAverage(product.id, product.rating);

  document.title = product.name + ' - Kedai Keren';
  document.getElementById('product-detail').innerHTML = `
    <div class="grid md:grid-cols-2 gap-10">
      <div class="rounded-2xl overflow-hidden shadow">
        <img src="${product.image}" alt="${product.name}" class="w-full h-80 object-cover"
          onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
      </div>
      <div>
        <span class="text-sm bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 px-3 py-1 rounded-full">${product.category}</span>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-3">${product.name}</h1>
        <div class="mt-2 flex items-center gap-3">
          ${Utils.renderStars(avgRating)}
          <button id="wishlist-detail-btn" onclick="toggleWishlistDetail(${product.id})"
            class="ml-2 flex items-center gap-1 text-sm px-3 py-1 rounded-full border transition-colors
              ${inWishlist
                ? 'border-red-300 text-red-500 bg-red-50 dark:bg-red-900/20'
                : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-red-300 hover:text-red-500'}">
            ${inWishlist ? '❤️ Tersimpan' : '🤍 Wishlist'}
          </button>
        </div>
        <p class="text-3xl font-bold text-green-600 dark:text-green-400 mt-4">${Utils.formatPrice(product.price)}</p>
        <p class="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">${product.description}</p>
        <p class="mt-3 text-sm text-gray-500 dark:text-gray-400">Stok tersedia: <span class="font-semibold text-gray-700 dark:text-gray-200">${product.stock}</span></p>
        <div class="flex items-center gap-3 mt-6">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Jumlah:</label>
          <div class="flex items-center border dark:border-gray-600 rounded-xl overflow-hidden">
            <button onclick="changeQty(-1)" class="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 font-bold text-lg dark:text-gray-200">−</button>
            <input id="qty-input" type="number" value="1" min="1" max="${product.stock}"
              class="w-14 text-center py-2 border-x dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-800 dark:text-gray-100">
            <button onclick="changeQty(1)" class="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 font-bold text-lg dark:text-gray-200">+</button>
          </div>
        </div>
        <div class="flex gap-3 mt-6">
          <button onclick="addToCartDetail(${product.id})"
            class="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors">
            🛒 Tambah ke Keranjang
          </button>
          <a href="products.html" class="px-5 py-3 border dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            ← Kembali
          </a>
        </div>
        ${Rating.renderInteractive(product.id, product.rating)}
      </div>
    </div>`;

  window._detailProduct = product;
}

function toggleWishlistDetail(productId) {
  const isNow = Wishlist.toggle(productId);
  const btn = document.getElementById('wishlist-detail-btn');
  if (btn) {
    btn.innerHTML = isNow ? '❤️ Tersimpan' : '🤍 Wishlist';
    btn.className = `ml-2 flex items-center gap-1 text-sm px-3 py-1 rounded-full border transition-colors
      ${isNow
        ? 'border-red-300 text-red-500 bg-red-50 dark:bg-red-900/20'
        : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-red-300 hover:text-red-500'}`;
  }
}

function changeQty(delta) {
  const input = document.getElementById('qty-input');
  const max = parseInt(input.max);
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  if (val > max) val = max;
  input.value = val;
}

function addToCartDetail(productId) {
  const product = window._detailProduct;
  const qty = parseInt(document.getElementById('qty-input').value);
  const cart = Utils.getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    const newQty = existing.qty + qty;
    if (newQty > product.stock) {
      Utils.showToast('Stok tidak mencukupi!', 'warning');
      return;
    }
    existing.qty = newQty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
  }
  Utils.saveCart(cart);
  Utils.showToast(`${qty}x "${product.name}" ditambahkan ke keranjang!`);
}

// Wishlist page
async function initWishlistPage() {
  if (!Utils.requireAuth()) return;
  await loadProducts();
  renderNavbar();
  Utils.updateCartBadge();
  Wishlist.updateBadge();
  renderWishlistPage();
}

function renderWishlistPage() {
  const ids = Wishlist.get();
  const container = document.getElementById('wishlist-grid');
  if (ids.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20 text-gray-400 dark:text-gray-500">
        <div class="text-6xl mb-4">🤍</div>
        <p class="text-xl font-medium">Wishlist kamu kosong</p>
        <a href="products.html" class="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors">
          Jelajahi Produk
        </a>
      </div>`;
    return;
  }
  const products = allProducts.filter(p => ids.includes(p.id));
  container.innerHTML = products.map(renderProductCard).join('');
}
