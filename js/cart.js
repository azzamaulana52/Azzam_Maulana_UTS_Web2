// Cart module

function initCartPage() {
  if (!Utils.requireAuth()) return;
  renderNavbar();
  renderCart();
}

function renderCart() {
  const cart = Utils.getCart();
  const container = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  Utils.updateCartBadge();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-20 text-gray-400 dark:text-gray-500">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-xl font-medium">Keranjang kamu kosong</p>
        <a href="products.html" class="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors">
          Mulai Belanja
        </a>
      </div>`;
    summaryEl.innerHTML = '';
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  container.innerHTML = cart.map(item => `
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow p-3 sm:p-4">
      <div class="flex gap-3">
        <img src="${item.image}" alt="${item.name}"
          class="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl flex-shrink-0"
          onerror="this.src='https://via.placeholder.com/80x80?text=?'">
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-semibold text-gray-800 dark:text-gray-100 text-sm sm:text-base leading-snug line-clamp-2">${item.name}</h3>
            <button onclick="removeFromCart(${item.id})"
              class="flex-shrink-0 p-1 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>
            </button>
          </div>
          <p class="text-green-600 dark:text-green-400 font-bold text-sm mt-1">${Utils.formatPrice(item.price)}</p>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center gap-1.5">
              <button onclick="updateQty(${item.id}, ${item.qty - 1})"
                class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 font-bold flex items-center justify-center text-gray-700 dark:text-gray-200 transition-colors">−</button>
              <span class="w-8 text-center font-semibold text-sm dark:text-gray-100">${item.qty}</span>
              <button onclick="updateQty(${item.id}, ${item.qty + 1})"
                class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 font-bold flex items-center justify-center text-gray-700 dark:text-gray-200 transition-colors">+</button>
            </div>
            <p class="font-bold text-gray-800 dark:text-gray-100 text-sm">${Utils.formatPrice(item.price * item.qty)}</p>
          </div>
        </div>
      </div>
    </div>`).join('');

  summaryEl.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 sticky top-24">
      <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">Ringkasan Pesanan</h2>
      <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        <div class="flex justify-between"><span>Total Item</span><span>${totalItems} item</span></div>
        <div class="flex justify-between"><span>Subtotal</span><span>${Utils.formatPrice(total)}</span></div>
        <div class="flex justify-between"><span>Ongkir</span><span class="text-green-500">Gratis</span></div>
        <hr class="my-3 dark:border-gray-700">
        <div class="flex justify-between text-base font-bold text-gray-800 dark:text-gray-100">
          <span>Total</span><span class="text-green-600 dark:text-green-400">${Utils.formatPrice(total)}</span>
        </div>
      </div>
      <a href="checkout.html"
        class="mt-5 block w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-xl font-semibold transition-colors">
        Checkout Sekarang →
      </a>
      <a href="products.html"
        class="mt-3 block w-full text-center text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 text-sm transition-colors">
        ← Lanjut Belanja
      </a>
    </div>`;
}

function updateQty(productId, newQty) {
  const cart = Utils.getCart();
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }
  const item = cart.find(i => i.id === productId);
  if (item) item.qty = newQty;
  Utils.saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  let cart = Utils.getCart();
  const item = cart.find(i => i.id === productId);
  cart = cart.filter(i => i.id !== productId);
  Utils.saveCart(cart);
  Utils.showToast(`"${item?.name}" dihapus dari keranjang.`, 'info');
  renderCart();
}
