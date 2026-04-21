// Utility functions

const Utils = {
  formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  },

  generateId() {
    return 'TRX-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
  },

  formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  },

  showToast(message, type = 'success') {
    // Remove old toast of same type
    document.querySelectorAll('.toast-item').forEach(t => {
      if (t.dataset.type === type) t.remove();
    });

    const icons = {
      success: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`,
      error: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>`,
      info: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>`,
      warning: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>`
    };
    const colors = {
      success: 'bg-green-500 dark:bg-green-600',
      error: 'bg-red-500 dark:bg-red-600',
      info: 'bg-blue-500 dark:bg-blue-600',
      warning: 'bg-yellow-500 dark:bg-yellow-600'
    };

    // Ensure container
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 items-end';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item flex items-center gap-3 px-4 py-3 rounded-xl text-white font-medium shadow-xl
      text-sm max-w-xs opacity-0 translate-y-2 transition-all duration-300 ${colors[type] || colors.success}`;
    toast.dataset.type = type;
    toast.innerHTML = `<span class="flex-shrink-0">${icons[type] || icons.success}</span><span class="flex-1">${message}</span>
      <button onclick="this.parentElement.remove()" class="ml-2 opacity-70 hover:opacity-100 flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
      </button>`;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  },

  requireAuth() {
    if (!this.getCurrentUser()) {
      window.location.href = 'index.html';
      return false;
    }
    return true;
  },

  getCart() {
    const user = this.getCurrentUser();
    if (!user) return [];
    return JSON.parse(localStorage.getItem(`cart_${user.email}`) || '[]');
  },

  saveCart(cart) {
    const user = this.getCurrentUser();
    if (!user) return;
    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
    this.updateCartBadge();
  },

  updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    const cart = this.getCart();
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = total;
    badge.classList.toggle('hidden', total === 0);
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= full) html += `<span class="text-yellow-400">★</span>`;
      else if (i === full + 1 && half) html += `<span class="text-yellow-300">★</span>`;
      else html += `<span class="text-gray-300">★</span>`;
    }
    return `<span class="inline-flex">${html}</span> <span class="text-gray-500 dark:text-gray-400 text-sm">(${rating})</span>`;
  }
};
