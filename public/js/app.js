// XATU ROLEPLAY - Core Application Engine & Controller
class App {
  constructor() {
    this.currentTab = 'home';
    this.serverData = {
      playersOnline: 348,
      maxPlayers: 500,
      ping: 38,
      uptime: "284h 42m",
      ip: "play.xaturp.com:7777"
    };
    this.toastsQueue = [];
    this.neonMode = localStorage.getItem('xatu_neon_mode') || 'ultra';
    this.scanlinesActive = localStorage.getItem('xatu_scanlines') === 'true';
  }

  init() {
    this.setupRouter();
    this.setupThemes();
    this.setupModals();
    this.setupTiltEffects();
    this.fetchServerStatus();
    this.startServerStatusPoller();
    this.renderNewsAndRankings();
    this.setupAudioControls();

    // Init submodules
    if (window.authManager) window.authManager.updateNavbar();
    if (window.pcuManager) window.pcuManager.render();
    if (window.mapManager) window.mapManager.init();
    if (window.rouletteManager) window.rouletteManager.init();
    if (window.shopManager) window.shopManager.init();
    if (window.factionsManager) window.factionsManager.init();
    if (window.rulesManager) window.rulesManager.init();
    if (window.ticketsManager) window.ticketsManager.init();

    // Listen to hash changes
    window.addEventListener('hashchange', () => this.handleHashChange());
    this.handleHashChange();

    console.log('[XATU ROLEPLAY] Cyberpunk Neon SA-MP Engine loaded successfully.');
  }

  setupRouter() {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const tab = href.substring(1);
          this.switchTab(tab);
        }
      });
    });

    const mobileMenuBtn = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    if (mobileMenuBtn && navMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('nav-menu-open');
        window.soundEngine.playClick();
      });
    }
  }

  handleHashChange() {
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'pcu', 'map', 'shop', 'roulette', 'factions', 'rules', 'news', 'support'].includes(hash)) {
      this.switchTab(hash, false);
    } else {
      this.switchTab('home', false);
    }
  }

  switchTab(tabName, updateHash = true) {
    if (this.currentTab !== tabName) {
      window.soundEngine.playClick();
    }
    this.currentTab = tabName;

    if (updateHash) {
      window.location.hash = `#${tabName}`;
    }

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${tabName}`);
    });

    // Close mobile nav if open
    const navMenu = document.getElementById('navMenu');
    if (navMenu) navMenu.classList.remove('nav-menu-open');

    // Toggle views
    document.querySelectorAll('.view-section').forEach(view => {
      const isCurrent = view.id === `view_${tabName}`;
      view.classList.toggle('hidden', !isCurrent);
      if (isCurrent) {
        view.classList.add('fade-in');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Submodule triggers
    if (tabName === 'pcu' && window.pcuManager) window.pcuManager.render();
    if (tabName === 'map' && window.mapManager) {
      window.mapManager.renderMapPins();
      window.mapManager.renderLocationsList();
    }
    if (tabName === 'roulette' && window.rouletteManager) {
      setTimeout(() => window.rouletteManager.drawWheel(), 50);
    }
  }

  setupThemes() {
    this.applyNeonMode(this.neonMode);
    this.applyScanlines(this.scanlinesActive);

    const neonModeBtn = document.getElementById('neonModeToggle');
    if (neonModeBtn) {
      neonModeBtn.addEventListener('click', () => {
        const modes = ['ultra', 'medium', 'subtle'];
        const nextIdx = (modes.indexOf(this.neonMode) + 1) % modes.length;
        this.applyNeonMode(modes[nextIdx]);
        window.soundEngine.playNeonSwitch();
      });
    }

    const scanlinesBtn = document.getElementById('scanlinesToggle');
    if (scanlinesBtn) {
      scanlinesBtn.addEventListener('click', () => {
        this.applyScanlines(!this.scanlinesActive);
        window.soundEngine.playClick();
      });
    }
  }

  applyNeonMode(mode) {
    this.neonMode = mode;
    localStorage.setItem('xatu_neon_mode', mode);
    document.body.dataset.neon = mode;

    const btn = document.getElementById('neonModeToggle');
    if (btn) {
      const labels = { ultra: '⚡ Neón: ULTRA', medium: '✨ Neón: MEDIO', subtle: '🌙 Neón: SUAVE' };
      btn.textContent = labels[mode] || '⚡ Neón: ULTRA';
    }
  }

  applyScanlines(active) {
    this.scanlinesActive = active;
    localStorage.setItem('xatu_scanlines', active ? 'true' : 'false');
    const overlay = document.getElementById('scanlinesOverlay');
    if (overlay) {
      overlay.classList.toggle('hidden', !active);
    }

    const btn = document.getElementById('scanlinesToggle');
    if (btn) {
      btn.textContent = active ? '📺 CRT: ON' : '📺 CRT: OFF';
    }
  }

  setupAudioControls() {
    const audioBtn = document.getElementById('soundToggleBtn');
    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        const isEnabled = window.soundEngine.toggleSound();
        audioBtn.textContent = isEnabled ? '🔊 Sonido: ON' : '🔇 Sonido: OFF';
        audioBtn.classList.toggle('btn-muted', !isEnabled);
        this.showToast(isEnabled ? 'Efectos de audio activados' : 'Efectos de audio silenciados', 'info');
      });
    }

    const radioBtn = document.getElementById('radioStreamToggle');
    const radioBar = document.getElementById('radioVisualizer');
    if (radioBtn) {
      radioBtn.addEventListener('click', () => {
        const playing = window.soundEngine.toggleMusic();
        radioBtn.textContent = playing ? '📻 Synth Radio: PLAYING' : '📻 Synth Radio: PAUSED';
        radioBtn.classList.toggle('radio-active', playing);
        if (radioBar) radioBar.classList.toggle('visualizer-active', playing);
        this.showToast(playing ? '🎶 Sintonizando Radio Synthwave San Andreas...' : 'Radio pausada', 'info');
      });
    }
  }

  setupModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.closeModal(modal.id);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(modal => {
          this.closeModal(modal.id);
        });
      }
    });
  }

  openModal(modalId) {
    window.soundEngine.playClick();
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  setupTiltEffects() {
    // Subtle 3D tilt effect for neon cards on desktop
    document.addEventListener('mousemove', (e) => {
      const cards = document.querySelectorAll('.tilt-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -6;
          const rotateY = ((x - centerX) / centerX) * 6;
          card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        } else {
          card.style.transform = '';
        }
      });
    });
  }

  async fetchServerStatus() {
    try {
      const res = await fetch('/api/status');
      if (res.ok) {
        const data = await res.json();
        this.serverData = data;
        this.updateServerStatusUI(data);
      }
    } catch (e) {
      // Fallback
      this.updateServerStatusUI(this.serverData);
    }
  }

  startServerStatusPoller() {
    setInterval(() => {
      this.fetchServerStatus();
    }, 15000);
  }

  updateServerStatusUI(data) {
    const onlineCounter = document.getElementById('heroPlayersOnline');
    const maxCounter = document.getElementById('heroMaxPlayers');
    const pingCounter = document.getElementById('heroServerPing');
    const uptimeCounter = document.getElementById('heroServerUptime');
    const headerStatusBadge = document.getElementById('navServerStatusBadge');
    const progressBar = document.getElementById('heroPlayersProgressBar');

    if (onlineCounter) onlineCounter.textContent = data.playersOnline;
    if (maxCounter) maxCounter.textContent = data.maxPlayers;
    if (pingCounter) pingCounter.textContent = `${data.ping}ms`;
    if (uptimeCounter) uptimeCounter.textContent = data.uptime;

    if (progressBar) {
      const pct = (data.playersOnline / data.maxPlayers) * 100;
      progressBar.style.width = `${pct}%`;
    }

    if (headerStatusBadge) {
      headerStatusBadge.innerHTML = `<span class="live-pulse-dot"></span> ONLINE: ${data.playersOnline}/${data.maxPlayers}`;
    }
  }

  copyText(text, label = "Texto") {
    navigator.clipboard.writeText(text).then(() => {
      window.soundEngine.playSuccess();
      this.showToast(`¡${label} copiado al portapapeles! (${text})`, 'success');
    }).catch(() => {
      prompt(`Copia manualmente el ${label}:`, text);
    });
  }

  copyServerIP() {
    this.copyText('play.xaturp.com:7777', 'IP del Servidor SA-MP');
  }

  connectDirectly() {
    window.soundEngine.playSuccess();
    this.showToast('Lanzando SA-MP Client (samp://play.xaturp.com:7777)...', 'info');
    window.location.href = 'samp://play.xaturp.com:7777';
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `neon-toast toast-${type}`;

    const icons = {
      success: '✨',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
      <span class="toast-msg">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }

  renderNewsAndRankings() {
    const changelogsCont = document.getElementById('changelogsContainer');
    if (changelogsCont) {
      changelogsCont.innerHTML = '';
      window.XATU_DATA.changelogs.forEach((ch, idx) => {
        const item = document.createElement('div');
        item.className = 'changelog-card neon-card';
        item.innerHTML = `
          <div class="changelog-header">
            <div>
              <span class="badge-version" style="background: ${ch.color}22; color: ${ch.color}; border: 1px solid ${ch.color}">${ch.tag}</span>
              <h3>${ch.version}</h3>
              <span class="changelog-date text-muted">${ch.date}</span>
            </div>
            <button class="like-btn" id="likeBtn_${idx}" onclick="window.app.likeChangelog(${idx})">
              ❤️ <span id="likeCount_${idx}">${ch.likes}</span>
            </button>
          </div>
          <ul class="changelog-bullets">
            ${ch.highlights.map(h => `<li><span class="bullet-glow" style="color: ${ch.color}">⚡</span> ${h}</li>`).join('')}
          </ul>
        `;
        changelogsCont.appendChild(item);
      });
    }

    this.fetchRankings();
  }

  likeChangelog(idx) {
    const ch = window.XATU_DATA.changelogs[idx];
    if (!ch) return;
    ch.likes++;
    window.soundEngine.playClick();
    const countEl = document.getElementById(`likeCount_${idx}`);
    if (countEl) countEl.textContent = ch.likes;
    this.showToast('¡Gracias por tu valoración!', 'success');
  }

  async fetchRankings() {
    const topHoursList = document.getElementById('topHoursList');
    const topWealthList = document.getElementById('topWealthList');

    try {
      const res = await fetch('/api/rankings');
      if (res.ok) {
        const data = await res.json();
        this.renderRankingsUI(data.topHours, data.topWealth);
      }
    } catch (e) {
      console.warn('Using local ranking data');
    }
  }

  renderRankingsUI(topHours, topWealth) {
    const hoursList = document.getElementById('topHoursList');
    const wealthList = document.getElementById('topWealthList');

    if (hoursList && topHours) {
      hoursList.innerHTML = topHours.map((p, i) => `
        <div class="rank-row ${i === 0 ? 'rank-gold' : ''}">
          <span class="rank-pos">#${p.rank}</span>
          <div class="rank-info">
            <strong>${p.name}</strong>
            <span class="text-muted">${p.faction} • Nivel ${p.level}</span>
          </div>
          <div class="rank-stat">
            <span class="stat-num text-cyan">${p.hours} hrs</span>
          </div>
        </div>
      `).join('');
    }

    if (wealthList && topWealth) {
      wealthList.innerHTML = topWealth.map((p, i) => `
        <div class="rank-row ${i === 0 ? 'rank-gold' : ''}">
          <span class="rank-pos">#${p.rank}</span>
          <div class="rank-info">
            <strong>${p.name}</strong>
            <span class="text-muted">${p.vehiclesCount} Vehículos • ${p.businessCount} Negocios</span>
          </div>
          <div class="rank-stat">
            <span class="stat-num text-green">$${p.totalWealth.toLocaleString()}</span>
          </div>
        </div>
      `).join('');
    }
  }
}

window.app = new App();

// Kickstart on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.app.init();
});
