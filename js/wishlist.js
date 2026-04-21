// Wishlist module
const Wishlist = {
  get() {
    const user = Utils.getCurrentUser();
    if (!user) return [];
    return JSON.parse(localStorage.getItem(`wishlist_${user.email}`) || '[]');
  },

  save(wishlist) {
    const user = Utils.getCurrentUser();
    if (!user) return;
    localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(wishlist));
    this.updateBadge();
  },

  toggle(productId) {
    const wishlist = this.get();
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      Utils.showToast('Dihapus dari wishlist', 'info');
    } else {
      wishlist.push(productId);
      Utils.showToast('Ditambahkan ke wishlist ❤️', 'success');
    }
    this.save(wishlist);
    return idx === -1;
  },

  has(productId) {
    return this.get().includes(productId);
  },

  updateBadge() {
    const badge = document.getElementById('wishlist-badge');
    if (!badge) return;
    const count = this.get().length;
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }
};
