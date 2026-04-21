// Authentication module

const Auth = {
  getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  },

  saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  },

  register(name, email, password) {
    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email sudah terdaftar.' };
    }
    if (password.length < 6) {
      return { success: false, message: 'Password minimal 6 karakter.' };
    }
    const user = { id: Date.now(), name, email, password, createdAt: new Date().toISOString() };
    users.push(user);
    this.saveUsers(users);
    return { success: true, message: 'Registrasi berhasil! Silakan login.' };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Email atau password salah.' };
    }
    const session = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem('currentUser', JSON.stringify(session));
    return { success: true, user: session };
  },

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  }
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Login page logic
function initLoginPage() {
  if (Utils.getCurrentUser()) {
    window.location.href = 'products.html';
    return;
  }

  document.getElementById('login-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!isValidEmail(email)) {
      Utils.showToast('Format email tidak valid. Contoh: nama@email.com', 'error');
      return;
    }

    const result = Auth.login(email, password);
    if (result.success) {
      Utils.showToast('Login berhasil! Selamat datang, ' + result.user.name);
      setTimeout(() => window.location.href = 'products.html', 800);
    } else {
      Utils.showToast(result.message, 'error');
    }
  });
}

// Register page logic
function initRegisterPage() {
  if (Utils.getCurrentUser()) {
    window.location.href = 'products.html';
    return;
  }

  document.getElementById('register-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirm-password').value;

    if (!isValidEmail(email)) {
      Utils.showToast('Format email tidak valid. Contoh: nama@email.com', 'error');
      return;
    }

    if (password !== confirm) {
      Utils.showToast('Password tidak cocok.', 'error');
      return;
    }

    const result = Auth.register(name, email, password);
    if (result.success) {
      Utils.showToast(result.message, 'success');
      setTimeout(() => window.location.href = 'index.html', 1200);
    } else {
      Utils.showToast(result.message, 'error');
    }
  });
}
