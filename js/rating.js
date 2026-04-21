// Product Rating module
const Rating = {
  getAll() {
    return JSON.parse(localStorage.getItem('productRatings') || '{}');
  },

  getUserRating(productId) {
    const user = Utils.getCurrentUser();
    if (!user) return 0;
    const all = this.getAll();
    return all[productId]?.[user.email] || 0;
  },

  submit(productId, score) {
    const user = Utils.getCurrentUser();
    if (!user) return;
    const all = this.getAll();
    if (!all[productId]) all[productId] = {};
    all[productId][user.email] = score;
    localStorage.setItem('productRatings', JSON.stringify(all));
    Utils.showToast(`Rating ${score}⭐ berhasil disimpan!`, 'success');
  },

  getAverage(productId, baseRating) {
    const all = this.getAll();
    const ratings = all[productId];
    if (!ratings) return baseRating;
    const userScores = Object.values(ratings);
    if (userScores.length === 0) return baseRating;
    const avg = userScores.reduce((a, b) => a + b, 0) / userScores.length;
    // Blend with base rating (weighted)
    return Math.round(((avg + baseRating) / 2) * 10) / 10;
  },

  renderInteractive(productId, baseRating) {
    const userRating = this.getUserRating(productId);
    const avg = this.getAverage(productId, baseRating);
    return `
      <div class="mt-4">
        <p class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Rating Kamu:</p>
        <div class="flex gap-1" id="star-rating">
          ${[1,2,3,4,5].map(i => `
            <button onclick="Rating.submit(${productId}, ${i}); renderRatingStars(${productId}, ${i})"
              class="text-2xl transition-transform hover:scale-125 star-btn"
              data-val="${i}"
              style="color: ${i <= userRating ? '#f59e0b' : '#d1d5db'}">★</button>
          `).join('')}
        </div>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Rata-rata: <span class="font-semibold text-yellow-500">${avg} ⭐</span>
          ${userRating ? `· Kamu memberi ${userRating}⭐` : '· Belum dinilai'}
        </p>
      </div>`;
  }
};

function renderRatingStars(productId, selected) {
  Rating.submit(productId, selected);
  document.querySelectorAll('#star-rating .star-btn').forEach(btn => {
    btn.style.color = parseInt(btn.dataset.val) <= selected ? '#f59e0b' : '#d1d5db';
  });
}
