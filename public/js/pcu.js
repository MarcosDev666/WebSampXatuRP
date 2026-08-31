// XATU ROLEPLAY - User Control Panel (PCU) Engine
class PCUManager {
  constructor() {
    this.currentSubTab = 'overview';
    this.selectedItem = null;
  }

  render() {
    const user = window.authManager.currentUser;
    const pcuContainer = document.getElementById('pcuContent');
    const guestNotice = document.getElementById('pcuGuestNotice');

    if (!user) {
      if (pcuContainer) pcuContainer.classList.add('hidden');
      if (guestNotice) guestNotice.classList.remove('hidden');
      return;
    }

    if (guestNotice) guestNotice.classList.add('hidden');
    if (pcuContainer) pcuContainer.classList.remove('hidden');

    this.renderHeader(user);
    this.renderOverview(user);
    this.renderInventory(user);
    this.renderGarage(user);
    this.renderBanking(user);
    this.renderProperties(user);
    this.renderPenalties(user);
    this.renderAdminPanel(user);
  }

  renderHeader(user) {
    const skin = window.XATU_DATA.skins.find(s => s.id === user.skinId) || { avatar: '👤', name: 'Civil' };
    
    const skinAvatarEl = document.getElementById('pcuSkinAvatar');
    const skinNameEl = document.getElementById('pcuSkinName');
    const nameEl = document.getElementById('pcuCharName');
    const roleBadgeEl = document.getElementById('pcuRoleBadge');
    const levelEl = document.getElementById('pcuCharLevel');
    const hoursEl = document.getElementById('pcuCharHours');
    const factionEl = document.getElementById('pcuCharFaction');
    const jobEl = document.getElementById('pcuCharJob');
    const vipEl = document.getElementById('pcuCharVip');

    if (skinAvatarEl) skinAvatarEl.textContent = skin.avatar;
    if (skinNameEl) skinNameEl.textContent = `Skin: ${skin.name} (ID: ${user.skinId})`;
    if (nameEl) nameEl.textContent = user.username.replace('_', ' ');
    if (roleBadgeEl) {
      roleBadgeEl.textContent = user.role === 'admin' ? 'STAFF / ADMINISTRADOR' : (user.vip !== 'Ninguno' ? `VIP ${user.vip}` : 'JUGADOR CERTIFICADO');
      roleBadgeEl.className = `pcu-badge ${user.role === 'admin' ? 'pcu-badge-admin' : (user.vip !== 'Ninguno' ? 'pcu-badge-vip' : 'pcu-badge-default')}`;
    }
    if (levelEl) levelEl.textContent = user.level;
    if (hoursEl) hoursEl.textContent = `${user.hours} hrs`;
    if (factionEl) factionEl.textContent = user.faction;
    if (jobEl) jobEl.textContent = user.job;
    if (vipEl) vipEl.textContent = user.vip;

    // HUD Bars
    const hpBar = document.getElementById('pcuHpBar');
    const hpText = document.getElementById('pcuHpText');
    if (hpBar && hpText) {
      hpBar.style.width = `${user.health}%`;
      hpText.textContent = `${user.health}%`;
    }

    const armBar = document.getElementById('pcuArmBar');
    const armText = document.getElementById('pcuArmText');
    if (armBar && armText) {
      armBar.style.width = `${user.armour}%`;
      armText.textContent = `${user.armour}%`;
    }

    const hungerBar = document.getElementById('pcuHungerBar');
    const hungerText = document.getElementById('pcuHungerText');
    if (hungerBar && hungerText) {
      hungerBar.style.width = `${user.hunger}%`;
      hungerText.textContent = `${user.hunger}%`;
    }

    // Money Counters
    const cashEl = document.getElementById('pcuStatCash');
    const bankEl = document.getElementById('pcuStatBank');
    const coinsEl = document.getElementById('pcuStatCoins');
    if (cashEl) cashEl.textContent = `$${user.cash.toLocaleString()}`;
    if (bankEl) bankEl.textContent = `$${user.bank.toLocaleString()}`;
    if (coinsEl) coinsEl.textContent = `${user.coins.toLocaleString()} XC`;
  }

  renderOverview(user) {
    const ageEl = document.getElementById('pcuDetailAge');
    const genderEl = document.getElementById('pcuDetailGender');
    const originEl = document.getElementById('pcuDetailOrigin');
    const factionRankEl = document.getElementById('pcuDetailFactionRank');
    const paycheckTimerEl = document.getElementById('pcuPaycheckTimer');

    if (ageEl) ageEl.textContent = `${user.age} años`;
    if (genderEl) genderEl.textContent = user.gender;
    if (originEl) originEl.textContent = user.origin;
    if (factionRankEl) factionRankEl.textContent = user.factionRank;
    if (paycheckTimerEl) paycheckTimerEl.textContent = `${user.paycheckTimer} min`;
  }

  renderInventory(user) {
    const grid = document.getElementById('pcuInventoryGrid');
    if (!grid) return;

    grid.innerHTML = '';
    const slotsTotal = 16;
    const items = user.inventory || [];

    for (let i = 0; i < slotsTotal; i++) {
      const item = items[i];
      const slotEl = document.createElement('div');
      slotEl.className = `inv-slot ${item ? `rarity-${item.rarity || 'common'} filled` : 'empty'}`;

      if (item) {
        slotEl.innerHTML = `
          <div class="inv-item-icon">${item.icon}</div>
          <div class="inv-item-name">${item.name}</div>
          ${item.count > 1 ? `<span class="inv-item-count">x${item.count}</span>` : ''}
        `;
        slotEl.onclick = () => this.selectItem(item, i);
      } else {
        slotEl.innerHTML = `<span class="inv-empty-index">#${i + 1}</span>`;
      }

      grid.appendChild(slotEl);
    }
  }

  selectItem(item, index) {
    window.soundEngine.playClick();
    this.selectedItem = { item, index };
    const catalogItem = window.XATU_DATA.items.find(it => it.id === item.id) || item;

    const detailBox = document.getElementById('pcuItemDetail');
    if (!detailBox) return;

    detailBox.innerHTML = `
      <div class="pcu-item-preview">
        <div class="item-big-icon">${catalogItem.icon}</div>
        <div class="item-info">
          <h4>${catalogItem.name}</h4>
          <span class="badge-rarity rarity-${catalogItem.rarity || 'common'}">${(catalogItem.rarity || 'COMÚN').toUpperCase()}</span>
          <p class="item-desc">${catalogItem.desc || 'Objeto del inventario de San Andreas.'}</p>
          <div class="item-meta">
            <span>Peso: ${catalogItem.weight || 0.5} kg</span>
            <span>Tipo: ${catalogItem.type || 'Consumible'}</span>
          </div>
        </div>
      </div>
      <div class="pcu-item-actions">
        <button class="neon-btn-small neon-btn-cyan" onclick="window.pcuManager.useItem(${index})">
          ⚡ Usar / Equipar
        </button>
        <button class="neon-btn-small neon-btn-purple" onclick="window.pcuManager.transferItemPrompt(${index})">
          🔄 Transferir
        </button>
        <button class="neon-btn-small neon-btn-pink" onclick="window.pcuManager.dropItem(${index})">
          🗑️ Descartar
        </button>
      </div>
    `;
    detailBox.classList.remove('hidden');
  }

  useItem(index) {
    const user = window.authManager.currentUser;
    if (!user || !user.inventory[index]) return;

    const item = user.inventory[index];
    let usedMessage = `Has utilizado ${item.name}.`;

    if (item.id === 'item_medkit') {
      user.health = 100;
      usedMessage = `¡Botiquín aplicado! Tu salud ha sido restaurada al 100%.`;
      user.inventory.splice(index, 1);
    } else if (item.id === 'item_kevlar') {
      user.armour = 100;
      usedMessage = `¡Chaleco Táctico equipado! Blindaje al 100%.`;
      user.inventory.splice(index, 1);
    } else if (item.id === 'item_joint') {
      user.hunger = Math.max(0, user.hunger - 10);
      user.health = Math.min(100, user.health + 10);
      usedMessage = `Has fumado el cigarrillo. Te sientes más relajado.`;
      user.inventory.splice(index, 1);
    } else if (item.id === 'item_repairkit') {
      if (user.vehicles && user.vehicles.length > 0) {
        user.vehicles[0].health = 100;
        usedMessage = `¡Kit utilizado! El motor de tu ${user.vehicles[0].name} ha sido reparado al 100%.`;
        user.inventory.splice(index, 1);
      } else {
        window.app.showToast('No tienes ningún vehículo para reparar.', 'warning');
        return;
      }
    } else if (item.id === 'item_phone') {
      usedMessage = `📱 Smartphone encendido: Tienes señal 5G en Los Santos.`;
    } else if (item.id === 'item_radio') {
      usedMessage = `📻 Radiofrecuencia conectada al canal faccionario.`;
    }

    window.authManager.saveCurrentUser();
    window.soundEngine.playSuccess();
    window.app.showToast(usedMessage, 'success');
    this.render();
  }

  transferItemPrompt(index) {
    const user = window.authManager.currentUser;
    if (!user || !user.inventory[index]) return;

    const item = user.inventory[index];
    const targetName = prompt(`Ingrese el Nombre_Apellido del ciudadano al que desea transferir "${item.name}":`);
    if (!targetName) return;

    const users = window.authManager.getUsers();
    const target = users.find(u => u.username.toLowerCase() === targetName.trim().toLowerCase());

    if (!target) {
      window.soundEngine.playError();
      window.app.showToast(`El ciudadano "${targetName}" no existe en el registro civil.`, 'error');
      return;
    }
    if (target.username.toLowerCase() === user.username.toLowerCase()) {
      window.app.showToast('No puedes transferirte objetos a ti mismo.', 'warning');
      return;
    }

    // Transfer
    target.inventory = target.inventory || [];
    target.inventory.push(item);
    user.inventory.splice(index, 1);

    window.authManager.saveCurrentUser();
    window.authManager.saveUsers(users);

    window.soundEngine.playSuccess();
    window.app.showToast(`Has transferido "${item.name}" a ${target.username}.`, 'success');
    this.render();
  }

  dropItem(index) {
    const user = window.authManager.currentUser;
    if (!user || !user.inventory[index]) return;

    const item = user.inventory[index];
    if (confirm(`¿Estás seguro de arrojar al suelo "${item.name}"?`)) {
      user.inventory.splice(index, 1);
      window.authManager.saveCurrentUser();
      window.soundEngine.playClick();
      window.app.showToast(`Has tirado "${item.name}".`, 'info');
      this.render();
    }
  }

  renderGarage(user) {
    const container = document.getElementById('pcuGarageList');
    if (!container) return;

    container.innerHTML = '';
    const vehicles = user.vehicles || [];

    if (vehicles.length === 0) {
      container.innerHTML = `
        <div class="empty-state-card">
          <div class="empty-icon">🏎️</div>
          <p>Actualmente no posees ningún vehículo registrado a tu nombre.</p>
          <button class="neon-btn neon-btn-cyan" onclick="window.app.switchTab('shop')">
            Visitar Concesionario / Tienda VIP
          </button>
        </div>
      `;
      return;
    }

    vehicles.forEach((veh, idx) => {
      const card = document.createElement('div');
      card.className = 'pcu-vehicle-card neon-card';
      card.innerHTML = `
        <div class="veh-card-header">
          <div class="veh-title">
            <span class="veh-icon">🚗</span>
            <div>
              <h4>${veh.name}</h4>
              <span class="veh-plate">${veh.plate}</span>
            </div>
          </div>
          <div class="veh-status-badges">
            <span class="veh-badge ${veh.locked ? 'badge-locked' : 'badge-unlocked'}">
              ${veh.locked ? '🔒 CERRADO' : '🔓 ABIERTO'}
            </span>
            <span class="veh-badge ${veh.engine ? 'badge-engine-on' : 'badge-engine-off'}">
              ${veh.engine ? '⚡ MOTOR ON' : '⭕ MOTOR OFF'}
            </span>
          </div>
        </div>

        <div class="veh-stats-grid">
          <div class="stat-box">
            <span class="label">Estado del Motor</span>
            <div class="mini-bar">
              <div class="mini-bar-fill" style="width: ${veh.health}%; background: ${veh.health > 50 ? '#00ff88' : '#ff0055'}"></div>
            </div>
            <span class="val">${veh.health}%</span>
          </div>
          <div class="stat-box">
            <span class="label">Ubicación Actual</span>
            <span class="val text-cyan">${veh.location || 'Los Santos'}</span>
          </div>
        </div>

        <div class="veh-controls">
          <button class="neon-btn-small ${veh.locked ? 'neon-btn-pink' : 'neon-btn-cyan'}" onclick="window.pcuManager.toggleVehLock(${idx})">
            ${veh.locked ? '🔓 Abrir Puertas' : '🔒 Trabar Puertas'}
          </button>
          <button class="neon-btn-small ${veh.engine ? 'neon-btn-pink' : 'neon-btn-purple'}" onclick="window.pcuManager.toggleVehEngine(${idx})">
            ${veh.engine ? '⭕ Apagar Motor' : '⚡ Encender Motor'}
          </button>
          <button class="neon-btn-small neon-btn-yellow" onclick="window.pcuManager.trackVehGPS(${idx})">
            📍 Localizar GPS
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  toggleVehLock(idx) {
    const user = window.authManager.currentUser;
    if (!user || !user.vehicles[idx]) return;

    user.vehicles[idx].locked = !user.vehicles[idx].locked;
    window.authManager.saveCurrentUser();
    window.soundEngine.playNeonSwitch();
    window.app.showToast(`${user.vehicles[idx].name}: ${user.vehicles[idx].locked ? 'Puertas Bloqueadas 🔒' : 'Puertas Desbloqueadas 🔓'}`, 'info');
    this.renderGarage(user);
  }

  toggleVehEngine(idx) {
    const user = window.authManager.currentUser;
    if (!user || !user.vehicles[idx]) return;

    user.vehicles[idx].engine = !user.vehicles[idx].engine;
    window.authManager.saveCurrentUser();
    window.soundEngine.playClick();
    window.app.showToast(`${user.vehicles[idx].name}: ${user.vehicles[idx].engine ? 'Motor Encendido ⚡' : 'Motor Apagado ⭕'}`, 'info');
    this.renderGarage(user);
  }

  trackVehGPS(idx) {
    const user = window.authManager.currentUser;
    if (!user || !user.vehicles[idx]) return;

    window.soundEngine.playSuccess();
    window.app.showToast(`📍 GPS sincronizado con ${user.vehicles[idx].name}. Mostrando en el radar.`, 'info');
    window.app.switchTab('map');
  }

  renderBanking(user) {
    const cashVal = document.getElementById('bankCashVal');
    const bankVal = document.getElementById('bankAccVal');

    if (cashVal) cashVal.textContent = `$${user.cash.toLocaleString()}`;
    if (bankVal) bankVal.textContent = `$${user.bank.toLocaleString()}`;
  }

  depositMoney(amount) {
    const user = window.authManager.currentUser;
    if (!user) return;

    const amt = parseInt(amount);
    if (isNaN(amt) || amt <= 0) {
      window.app.showToast('Ingresa un monto válido para depositar.', 'error');
      return;
    }
    if (user.cash < amt) {
      window.soundEngine.playError();
      window.app.showToast('No tienes suficiente dinero en efectivo.', 'error');
      return;
    }

    user.cash -= amt;
    user.bank += amt;
    window.authManager.saveCurrentUser();
    window.soundEngine.playCash();
    window.app.showToast(`Depositaste $${amt.toLocaleString()} en tu cuenta bancaria.`, 'success');
    this.render();
    window.authManager.updateNavbar();
  }

  withdrawMoney(amount) {
    const user = window.authManager.currentUser;
    if (!user) return;

    const amt = parseInt(amount);
    if (isNaN(amt) || amt <= 0) {
      window.app.showToast('Ingresa un monto válido para retirar.', 'error');
      return;
    }
    if (user.bank < amt) {
      window.soundEngine.playError();
      window.app.showToast('Fondos insuficientes en tu cuenta bancaria.', 'error');
      return;
    }

    user.bank -= amt;
    user.cash += amt;
    window.authManager.saveCurrentUser();
    window.soundEngine.playCash();
    window.app.showToast(`Retiraste $${amt.toLocaleString()} en efectivo del cajero ATM.`, 'success');
    this.render();
    window.authManager.updateNavbar();
  }

  transferBankMoney(targetName, amount) {
    const user = window.authManager.currentUser;
    if (!user) return;

    const amt = parseInt(amount);
    if (isNaN(amt) || amt <= 0) {
      window.app.showToast('Ingresa un monto válido para la transferencia.', 'error');
      return;
    }
    if (user.bank < amt) {
      window.soundEngine.playError();
      window.app.showToast('Saldo insuficiente en tu cuenta bancaria.', 'error');
      return;
    }

    const users = window.authManager.getUsers();
    const target = users.find(u => u.username.toLowerCase() === targetName.trim().toLowerCase());

    if (!target) {
      window.soundEngine.playError();
      window.app.showToast(`La cuenta bancaria de "${targetName}" no existe en la red interbancaria.`, 'error');
      return;
    }
    if (target.username.toLowerCase() === user.username.toLowerCase()) {
      window.app.showToast('No puedes realizar transferencias a tu propia cuenta.', 'warning');
      return;
    }

    user.bank -= amt;
    target.bank = (target.bank || 0) + amt;

    window.authManager.saveCurrentUser();
    window.authManager.saveUsers(users);

    window.soundEngine.playCash();
    window.app.showToast(`Transferencia de $${amt.toLocaleString()} enviada exitosamente a ${target.username}.`, 'success');
    this.render();
    window.authManager.updateNavbar();
  }

  renderProperties(user) {
    const container = document.getElementById('pcuPropertiesList');
    if (!container) return;

    container.innerHTML = '';
    const props = user.properties || [];

    if (props.length === 0) {
      container.innerHTML = `
        <div class="empty-state-card">
          <div class="empty-icon">🏠</div>
          <p>No posees casas ni negocios comerciales actualmente.</p>
        </div>
      `;
      return;
    }

    props.forEach((prop, idx) => {
      const card = document.createElement('div');
      card.className = 'pcu-prop-card neon-card';
      card.innerHTML = `
        <div class="prop-header">
          <span class="prop-icon">🏢</span>
          <div>
            <h4>${prop.name}</h4>
            <span class="prop-address">${prop.address}</span>
          </div>
        </div>
        <div class="prop-body">
          <div class="prop-stat">
            <span>Caja Fuerte / Recaudación:</span>
            <strong class="text-green">$${prop.balance.toLocaleString()}</strong>
          </div>
        </div>
        <div class="prop-actions">
          <button class="neon-btn-small neon-btn-cyan" onclick="window.pcuManager.collectPropertyIncome(${idx})">
            💰 Recolectar Recaudación
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  collectPropertyIncome(idx) {
    const user = window.authManager.currentUser;
    if (!user || !user.properties[idx]) return;

    const prop = user.properties[idx];
    if (prop.balance <= 0) {
      window.app.showToast('No hay ganancias acumuladas en la caja fuerte.', 'warning');
      return;
    }

    const collected = prop.balance;
    prop.balance = 0;
    user.bank += collected;

    window.authManager.saveCurrentUser();
    window.soundEngine.playCash();
    window.app.showToast(`Recolectaste $${collected.toLocaleString()} de ${prop.name} transferidos a tu banco.`, 'success');
    this.render();
    window.authManager.updateNavbar();
  }

  renderPenalties(user) {
    const list = document.getElementById('pcuPenaltiesList');
    if (!list) return;

    list.innerHTML = '';
    const penalties = user.penalties || [];

    if (penalties.length === 0) {
      list.innerHTML = `
        <div class="clean-record-badge">
          <span class="clean-icon">✨</span>
          <div>
            <h4>Expediente Limpio</h4>
            <p>No posees sanciones administrativas, advertencias ni bloqueos activos.</p>
          </div>
        </div>
      `;
      return;
    }

    penalties.forEach(p => {
      const item = document.createElement('div');
      item.className = 'penalty-row';
      item.innerHTML = `
        <span class="penalty-date">${p.date}</span>
        <span class="penalty-admin">Admin: ${p.admin}</span>
        <span class="penalty-reason">Motivo: ${p.reason}</span>
        <span class="penalty-status">${p.status}</span>
      `;
      list.appendChild(item);
    });
  }

  renderAdminPanel(user) {
    const adminTabBtn = document.getElementById('pcuTabAdminBtn');
    const adminSection = document.getElementById('pcuAdminSection');

    if (!adminTabBtn || !adminSection) return;

    if (user.role === 'admin') {
      adminTabBtn.classList.remove('hidden');
    } else {
      adminTabBtn.classList.add('hidden');
    }
  }

  adminBroadcast(message) {
    if (!message || message.trim() === '') return;
    window.soundEngine.playSuccess();
    const banner = document.getElementById('serverBroadcastBanner');
    const textEl = document.getElementById('broadcastText');
    if (banner && textEl) {
      textEl.textContent = `📢 [ANUNCIO STAFF]: ${message}`;
      banner.classList.remove('hidden');
      setTimeout(() => banner.classList.add('hidden'), 12000);
    }
    window.app.showToast('Anuncio global emitido en el servidor.', 'success');
  }

  adminGiveTestFunds() {
    const user = window.authManager.currentUser;
    if (!user || user.role !== 'admin') return;

    user.cash += 500000;
    user.coins += 2500;
    window.authManager.saveCurrentUser();
    window.soundEngine.playCash();
    window.app.showToast('+$500,000 Cash y +2,500 Xatu Coins acreditados (Modo Staff).', 'success');
    this.render();
    window.authManager.updateNavbar();
  }

  switchSubTab(tabName) {
    window.soundEngine.playClick();
    this.currentSubTab = tabName;

    document.querySelectorAll('.pcu-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    document.querySelectorAll('.pcu-subtab').forEach(sec => {
      sec.classList.toggle('hidden', sec.id !== `pcuTab_${tabName}`);
    });
  }
}

window.pcuManager = new PCUManager();
