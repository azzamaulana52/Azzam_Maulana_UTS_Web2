// Orders module

function initOrdersPage() {
  if (!Utils.requireAuth()) return;
  renderNavbar();
  Utils.updateCartBadge();
  if (typeof Wishlist !== 'undefined') Wishlist.updateBadge();
  renderOrders();
}

function getOrders() {
  const user = Utils.getCurrentUser();
  return JSON.parse(localStorage.getItem(`orders_${user.email}`) || '[]');
}

function renderOrders() {
  const orders = getOrders();
  const container = document.getElementById('orders-list');

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="text-center py-20 text-gray-400 dark:text-gray-500">
        <div class="text-6xl mb-4">📦</div>
        <p class="text-xl font-medium">Belum ada pesanan</p>
        <a href="products.html" class="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors">
          Mulai Belanja
        </a>
      </div>`;
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow overflow-hidden">
      <div class="flex flex-wrap items-center justify-between gap-3 p-5 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div>
          <p class="text-xs text-gray-500 dark:text-gray-400">ID Transaksi</p>
          <p class="font-mono font-bold text-gray-800 dark:text-gray-100 text-sm">${order.id}</p>
        </div>
        <div>
          <p class="text-xs text-gray-500 dark:text-gray-400">Tanggal</p>
          <p class="text-sm text-gray-700 dark:text-gray-300">${Utils.formatDate(order.createdAt)}</p>
        </div>
        <div>
          <p class="text-xs text-gray-500 dark:text-gray-400">Status</p>
          <span class="inline-block bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
            ✓ ${order.status}
          </span>
        </div>
        <div class="text-right">
          <p class="text-xs text-gray-500 dark:text-gray-400">Total</p>
          <p class="font-bold text-green-600 dark:text-green-400">${Utils.formatPrice(order.total)}</p>
        </div>
      </div>
      <div class="p-5">
        <div class="space-y-3">
          ${order.items.map(item => `
            <div class="flex gap-3 items-center">
              <img src="${item.image}" class="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                onerror="this.src='https://via.placeholder.com/48x48?text=?'">
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">${item.name}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">${Utils.formatPrice(item.price)} × ${item.qty}</p>
              </div>
              <p class="text-sm font-semibold text-gray-700 dark:text-gray-300 flex-shrink-0">${Utils.formatPrice(item.price * item.qty)}</p>
            </div>`).join('')}
        </div>
        <div class="mt-4 pt-4 border-t dark:border-gray-700 grid sm:grid-cols-2 gap-3 text-sm text-gray-600 dark:text-gray-400">
          <div>
            <p class="font-semibold text-gray-700 dark:text-gray-300 mb-1">📍 Pengiriman</p>
            <p>${order.shipping.name}</p>
            <p>${order.shipping.address}</p>
            <p>${order.shipping.phone}</p>
          </div>
          <div>
            <p class="font-semibold text-gray-700 dark:text-gray-300 mb-1">💳 Pembayaran</p>
            <p>${order.payment}</p>
          </div>
        </div>
      </div>
    </div>`).join('');
}
