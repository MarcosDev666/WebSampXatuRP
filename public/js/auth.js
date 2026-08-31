// XATU ROLEPLAY - Authentication & User Session Module
class AuthManager {
  constructor() {
    this.storageKey = 'xatu_users_db';
    this.sessionKey = 'xatu_current_user';
    this.currentUser = null;
    this.regStep = 1;
    this.regData = {
      username: '',
      email: '',
      password: '',
      age: 21,
      gender: 'Masculino',
      origin: 'Los Santos',
      skinId: 0,
      skinName: 'Carl Johnson (CJ)',
      quizAnswers: {}
    };

    this.initDatabase();
    this.loadSession();
  }

  initDatabase() {
    const existing = localStorage.getItem(this.storageKey);
    if (!existing) {
      localStorage.setItem(this.storageKey, JSON.stringify(window.XATU_DATA.demoAccounts));
    }
  }

  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch (e) {
      return [];
    }
  }

  saveUsers(users) {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  loadSession() {
    const storedUsername = localStorage.getItem(this.sessionKey);
    const users = this.getUsers();
    if (storedUsername) {
      this.currentUser = users.find(u => u.username.toLowerCase() === storedUsername.toLowerCase()) || null;
    }
    if (!this.currentUser && users.length > 0) {
      // Default to Marcos_Escobar so the user can immediately experience the full PCU
      this.currentUser = users[0];
      localStorage.setItem(this.sessionKey, this.currentUser.username);
    }
  }

  saveCurrentUser() {
    if (!this.currentUser) return;
    const users = this.getUsers();
    const idx = users.findIndex(u => u.username.toLowerCase() === this.currentUser.username.toLowerCase());
    if (idx !== -1) {
      users[idx] = this.currentUser;
      this.saveUsers(users);
    }
    localStorage.setItem(this.sessionKey, this.currentUser.username);
  }

  login(usernameOrEmail, password) {
    const users = this.getUsers();
    const query = usernameOrEmail.trim().toLowerCase();
    const found = users.find(u => 
      (u.username.toLowerCase() === query || u.email.toLowerCase() === query) &&
      u.password === password
    );

    if (found) {
      this.currentUser = found;
      localStorage.setItem(this.sessionKey, found.username);
      window.soundEngine.playSuccess();
      window.app.showToast(`¡Bienvenido de nuevo, ${found.username}!`, 'success');
      this.updateNavbar();
      if (window.pcuManager) window.pcuManager.render();
      return { success: true, user: found };
    } else {
      window.soundEngine.playError();
      return { success: false, message: 'Usuario o contraseña incorrectos. Revisa tus credenciales.' };
    }
  }

  quickDemoLogin(username) {
    const users = this.getUsers();
    const found = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (found) {
      this.currentUser = found;
      localStorage.setItem(this.sessionKey, found.username);
      window.soundEngine.playSuccess();
      window.app.showToast(`Sesión iniciada como: ${found.username}`, 'info');
      this.updateNavbar();
      if (window.pcuManager) window.pcuManager.render();
      window.app.closeModal('loginModal');
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem(this.sessionKey);
    window.soundEngine.playClick();
    window.app.showToast('Has cerrado sesión correctamente.', 'info');
    this.updateNavbar();
    if (window.pcuManager) window.pcuManager.render();
  }

  validateUsername(name) {
    // SA-MP standard Nombre_Apellido (e.g. Marcos_Escobar)
    const regex = /^[A-Z][a-zA-Z]{1,15}_[A-Z][a-zA-Z]{1,15}$/;
    return regex.test(name.trim());
  }

  registerStep1(username, email, password, confirmPassword) {
    if (!username || !email || !password) {
      return { success: false, message: 'Por favor, completa todos los campos requeridos.' };
    }
    if (!this.validateUsername(username)) {
      return { 
        success: false, 
        message: 'El nombre debe seguir el formato de rol Nombre_Apellido (Ej: Lucas_Silva). Cada parte debe iniciar con mayúscula y sin números.' 
      };
    }
    const users = this.getUsers();
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return { success: false, message: 'Ese nombre de personaje ya está registrado en San Andreas.' };
    }
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Ese correo electrónico ya tiene una cuenta asociada.' };
    }
    if (password.length < 6) {
      return { success: false, message: 'La contraseña debe tener al menos 6 caracteres.' };
    }
    if (password !== confirmPassword) {
      return { success: false, message: 'Las contraseñas no coinciden.' };
    }

    this.regData.username = username.trim();
    this.regData.email = email.trim();
    this.regData.password = password;
    this.regStep = 2;
    return { success: true };
  }

  registerStep2(age, gender, origin, skinId) {
    const parsedAge = parseInt(age);
    if (isNaN(parsedAge) || parsedAge < 18 || parsedAge > 90) {
      return { success: false, message: 'La edad del personaje debe estar entre 18 y 90 años.' };
    }
    const skinObj = window.XATU_DATA.skins.find(s => s.id === parseInt(skinId)) || window.XATU_DATA.skins[0];
    
    this.regData.age = parsedAge;
    this.regData.gender = gender || 'Masculino';
    this.regData.origin = origin || 'Los Santos';
    this.regData.skinId = skinObj.id;
    this.regData.skinName = skinObj.name;
    this.regStep = 3;
    return { success: true };
  }

  evaluateQuiz(answers) {
    let score = 0;
    const total = window.XATU_DATA.quizQuestions.length;

    window.XATU_DATA.quizQuestions.forEach(q => {
      const selected = answers[q.id];
      const correctOpt = q.options.find(o => o.correct);
      if (selected && correctOpt && selected === correctOpt.id) {
        score++;
      }
    });

    const passed = score >= 4; // Require 4 out of 5
    return { score, total, passed };
  }

  finalizeRegistration(answers) {
    const evalResult = this.evaluateQuiz(answers);
    if (!evalResult.passed) {
      window.soundEngine.playError();
      return {
        success: false,
        message: `Obtuviste ${evalResult.score}/${evalResult.total} puntos. Necesitas al menos 4/5 para certificar tu cuenta de rol. Revisa las normativas e inténtalo de nuevo.`
      };
    }

    const newUser = {
      username: this.regData.username,
      password: this.regData.password,
      email: this.regData.email,
      role: 'player',
      level: 1,
      hours: 0,
      cash: 5000,
      bank: 10000,
      coins: 150,
      vip: 'Ninguno',
      vipExpire: 'N/A',
      skinId: this.regData.skinId,
      skinName: this.regData.skinName,
      gender: this.regData.gender,
      age: this.regData.age,
      origin: this.regData.origin,
      faction: 'Civil / Sin Facción',
      factionRank: 'N/A',
      job: 'Desempleado',
      health: 100,
      armour: 0,
      hunger: 100,
      paycheckTimer: 60,
      inventory: [
        { id: "item_phone", name: "Smartphone CyberXatu", icon: "📱", count: 1, rarity: "rare" },
        { id: "item_dni", name: "Documento de Identidad (DNI)", icon: "🪪", count: 1, rarity: "common" },
        { id: "item_driver_license", name: "Licencia de Conducir B+", icon: "🚗", count: 1, rarity: "common" },
        { id: "item_medkit", name: "Botiquín de Primeros Auxilios", icon: "🩹", count: 2, rarity: "common" }
      ],
      vehicles: [],
      properties: [],
      penalties: []
    };

    const users = this.getUsers();
    users.push(newUser);
    this.saveUsers(users);

    this.currentUser = newUser;
    localStorage.setItem(this.sessionKey, newUser.username);

    // Reset wizard
    this.regStep = 1;
    this.regData = {
      username: '',
      email: '',
      password: '',
      age: 21,
      gender: 'Masculino',
      origin: 'Los Santos',
      skinId: 0,
      skinName: 'Carl Johnson (CJ)',
      quizAnswers: {}
    };

    window.soundEngine.playSuccess();
    window.app.showToast(`¡Certificación aprobada! Bienvenido a Xatu Roleplay, ${newUser.username}!`, 'success');
    this.updateNavbar();
    if (window.pcuManager) window.pcuManager.render();
    window.app.closeModal('registerModal');
    window.app.switchTab('pcu');

    return { success: true, user: newUser };
  }

  updateNavbar() {
    const user = this.currentUser;
    const authActions = document.getElementById('navAuthActions');
    const userBadge = document.getElementById('navUserBadge');

    if (!authActions || !userBadge) return;

    if (user) {
      authActions.classList.add('hidden');
      userBadge.classList.remove('hidden');

      const nameEl = document.getElementById('navUserName');
      const roleEl = document.getElementById('navUserRole');
      const cashEl = document.getElementById('navUserCash');
      const avatarEl = document.getElementById('navUserAvatar');

      if (nameEl) nameEl.textContent = user.username;
      if (roleEl) {
        roleEl.textContent = user.role === 'admin' ? 'STAFF / ADMIN' : (user.vip !== 'Ninguno' ? `VIP ${user.vip.toUpperCase()}` : 'CIUDADANO');
        roleEl.className = `nav-user-role-badge ${user.role === 'admin' ? 'badge-admin' : (user.vip !== 'Ninguno' ? 'badge-vip' : '')}`;
      }
      if (cashEl) cashEl.textContent = `$${user.cash.toLocaleString()}`;
      if (avatarEl) {
        const skin = window.XATU_DATA.skins.find(s => s.id === user.skinId);
        avatarEl.textContent = skin ? skin.avatar : '👤';
      }
    } else {
      authActions.classList.remove('hidden');
      userBadge.classList.add('hidden');
    }
  }
}

window.authManager = new AuthManager();
