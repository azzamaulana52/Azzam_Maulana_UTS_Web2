// Checkout module

function initCheckoutPage() {
  if (!Utils.requireAuth()) return;
  renderNavbar();
  Utils.updateCartBadge();

  const cart = Utils.getCart();
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  renderOrderSummary(cart);

  document.getElementById('checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();
    processCheckout(cart);
  });
}

function renderOrderSummary(cart) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const el = document.getElementById('order-summary');
  el.innerHTML = `
    <div class="space-y-3">
      ${cart.map(item => `
        <div class="flex gap-3 items-center">
          <img src="${item.image}" class="w-14 h-14 object-cover rounded-lg flex-shrink-0"
            onerror="this.src='https://via.placeholder.com/56x56?text=?'">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-800 truncate">${item.name}</p>
            <p class="text-xs text-gray-500">${Utils.formatPrice(item.price)} × ${item.qty}</p>
          </div>
          <p class="text-sm font-bold text-green-600 flex-shrink-0">${Utils.formatPrice(item.price * item.qty)}</p>
        </div>`).join('')}
      <hr>
      <div class="flex justify-between font-bold text-gray-800">
        <span>Total Pembayaran</span>
        <span class="text-green-600 text-lg">${Utils.formatPrice(total)}</span>
      </div>
    </div>`;
}

function processCheckout(cart) {
  const user = Utils.getCurrentUser();
  const name = document.getElementById('recipient-name').value.trim();
  const address = document.getElementById('address').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const payment = document.getElementById('payment').value;

  if (!name || !address || !phone) {
    Utils.showToast('Lengkapi semua data pengiriman!', 'error');
    return;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = {
    id: Utils.generateId(),
    userId: user.id,
    userEmail: user.email,
    items: cart,
    total,
    shipping: { name, address, phone },
    payment,
    status: 'Berhasil',
    createdAt: new Date().toISOString()
  };

  // Save order
  const orders = JSON.parse(localStorage.getItem(`orders_${user.email}`) || '[]');
  orders.unshift(order);
  localStorage.setItem(`orders_${user.email}`, JSON.stringify(orders));

  // Clear cart
  Utils.saveCart([]);

  // Show success
  showSuccessModal(order);
}

function showSuccessModal(order) {
  document.getElementById('checkout-form-section').classList.add('hidden');
  const modal = document.getElementById('success-modal');
  modal.classList.remove('hidden');
  document.getElementById('order-id').textContent = order.id;
  document.getElementById('order-total').textContent = Utils.formatPrice(order.total);
  document.getElementById('order-date').textContent = Utils.formatDate(order.createdAt);
}
