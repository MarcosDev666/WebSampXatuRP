// XATU ROLEPLAY - VIP Store & Neon Micro-transactions Engine
class ShopManager {
  constructor() {
    this.selectedPackage = null;
    this.selectedCoinPack = null;
  }

  init() {
    this.renderVIPPackages();
  }

  renderVIPPackages() {
    const container = document.getElementById('shopVipContainer');
    if (!container) return;

    container.innerHTML = '';
    const packages = window.XATU_DATA.vipPackages;

    packages.forEach(pkg => {
      const card = document.createElement('div');
      card.className = `vip-card ${pkg.popular ? 'vip-popular' : ''} tier-${pkg.tier}`;
      card.innerHTML = `
        ${pkg.popular ? '<div class="vip-ribbon">MÁS POPULAR</div>' : ''}
        <div class="vip-card-header">
          <span class="vip-badge-icon">${pkg.badge}</span>
          <h3 style="color: ${pkg.color}">${pkg.name}</h3>
          <div class="vip-price">
            <span class="usd-price">${pkg.priceUSD}</span>
            <span class="coins-price text-cyan">o ${pkg.priceCoins} XC</span>
          </div>
        </div>

        <ul class="vip-perks-list">
          ${pkg.perks.map(perk => `
            <li>
              <span class="check-icon" style="color: ${pkg.color}">✓</span>
              <span>${perk}</span>
            </li>
          `).join('')}
        </ul>

        <div class="vip-card-footer">
          <button class="neon-btn neon-btn-cyan w-100" onclick="window.shopManager.buyVIPWithCoins('${pkg.id}')">
            💎 Adquirir con ${pkg.priceCoins} XC
          </button>
          <button class="neon-btn-small neon-btn-purple w-100 mt-2" onclick="window.shopManager.openDirectPurchaseModal('${pkg.id}')">
            💳 Pagar con Dinero Real (${pkg.priceUSD})
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  buyVIPWithCoins(packageId) {
    const user = window.authManager.currentUser;
    if (!user) {
      window.app.showToast('Debes iniciar sesión para realizar compras.', 'warning');
      window.app.openModal('loginModal');
      return;
    }

    const pkg = window.XATU_DATA.vipPackages.find(p => p.id === packageId);
    if (!pkg) return;

    if (user.coins < pkg.priceCoins) {
      window.soundEngine.playError();
      window.app.showToast(`No tienes suficientes Xatu Coins. Te faltan ${pkg.priceCoins - user.coins} XC.`, 'warning');
      this.openCoinTopupModal();
      return;
    }

    if (confirm(`¿Deseas activar la membresía ${pkg.name} por ${pkg.priceCoins} Xatu Coins?`)) {
      user.coins -= pkg.priceCoins;
      user.vip = pkg.name.replace('VIP ', '');
      user.vipExpire = '30 Días';

      // Grant special vehicles if Diamond or Supreme
      if (pkg.tier === 'diamond' || pkg.tier === 'supreme') {
        user.vehicles = user.vehicles || [];
        const bonusVeh = pkg.tier === 'supreme' 
          ? { id: 411, name: "Infernus Neon-X (Supreme)", plate: "SUPREME-1", color: "#00f3ff", health: 100, locked: true, engine: false, location: "Garaje Pershing" }
          : { id: 560, name: "Sultan Custom RS (Diamond)", plate: "DIAMOND-7", color: "#ff007f", health: 100, locked: true, engine: false, location: "Garaje Pershing" };
        
        user.vehicles.push(bonusVeh);
      }

      window.authManager.saveCurrentUser();
      window.authManager.updateNavbar();
      window.soundEngine.playCash();
      window.app.showToast(`¡Felicidades! Membresía ${pkg.name} activada con éxito en tu cuenta.`, 'success');
      if (window.pcuManager) window.pcuManager.render();
    }
  }

  openDirectPurchaseModal(packageId) {
    const pkg = window.XATU_DATA.vipPackages.find(p => p.id === packageId);
    if (!pkg) return;

    this.selectedPackage = pkg;
    const titleEl = document.getElementById('checkoutItemTitle');
    const priceEl = document.getElementById('checkoutItemPrice');

    if (titleEl) titleEl.textContent = `Membresía: ${pkg.name}`;
    if (priceEl) priceEl.textContent = pkg.priceUSD;

    window.app.openModal('checkoutModal');
  }

  openCoinTopupModal() {
    window.app.openModal('coinsModal');
  }

  buyCoinsPack(amount, priceUSD) {
    const user = window.authManager.currentUser;
    if (!user) {
      window.app.showToast('Debes iniciar sesión para recargar Xatu Coins.', 'warning');
      window.app.openModal('loginModal');
      return;
    }

    this.selectedCoinPack = { amount, priceUSD };
    const titleEl = document.getElementById('checkoutItemTitle');
    const priceEl = document.getElementById('checkoutItemPrice');

    if (titleEl) titleEl.textContent = `Paquete: ${amount.toLocaleString()} Xatu Coins`;
    if (priceEl) priceEl.textContent = priceUSD;

    window.app.closeModal('coinsModal');
    window.app.openModal('checkoutModal');
  }

  confirmCheckout() {
    const user = window.authManager.currentUser;
    if (!user) return;

    window.soundEngine.playCash();

    if (this.selectedCoinPack) {
      user.coins += this.selectedCoinPack.amount;
      window.app.showToast(`¡Pago procesado con éxito! Se acreditaron +${this.selectedCoinPack.amount.toLocaleString()} XC a tu cuenta.`, 'success');
      this.selectedCoinPack = null;
    } else if (this.selectedPackage) {
      user.vip = this.selectedPackage.name.replace('VIP ', '');
      user.vipExpire = '30 Días';
      window.app.showToast(`¡Pago procesado con éxito! Membresía ${this.selectedPackage.name} activada.`, 'success');
      this.selectedPackage = null;
    }

    window.authManager.saveCurrentUser();
    window.authManager.updateNavbar();
    if (window.pcuManager) window.pcuManager.render();
    window.app.closeModal('checkoutModal');
  }

  changeNameService(newName) {
    const user = window.authManager.currentUser;
    if (!user) return;

    const cost = 300;
    if (user.coins < cost) {
      window.app.showToast(`Necesitas ${cost} XC para cambiar tu nombre de personaje.`, 'warning');
      return;
    }

    if (!window.authManager.validateUsername(newName)) {
      window.app.showToast('El nuevo nombre debe seguir el formato Nombre_Apellido (Ej: Lucas_Silva).', 'error');
      return;
    }

    const users = window.authManager.getUsers();
    if (users.some(u => u.username.toLowerCase() === newName.trim().toLowerCase())) {
      window.app.showToast('Ese nombre ya está registrado por otro ciudadano.', 'error');
      return;
    }

    if (confirm(`¿Confirmar cambio de nombre a "${newName}" por 300 XC?`)) {
      user.coins -= cost;
      const oldName = user.username;
      user.username = newName.trim();

      window.authManager.saveCurrentUser();
      window.authManager.saveUsers(users);

      window.soundEngine.playSuccess();
      window.app.showToast(`Tu nombre ha sido cambiado de ${oldName} a ${user.username}.`, 'success');
      window.authManager.updateNavbar();
      if (window.pcuManager) window.pcuManager.render();
    }
  }
}

window.shopManager = new ShopManager();
