// Seed demo account on first load
(function seedDemo() {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (!users.find(u => u.email === 'demo@kedaikeren.com')) {
    users.push({
      id: 1,
      name: 'Demo User',
      email: 'demo@kedaikeren.com',
      password: '123456',
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('users', JSON.stringify(users));
  }
})();
