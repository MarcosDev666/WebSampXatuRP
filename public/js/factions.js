// XATU ROLEPLAY - Factions Module
class FactionsManager {
  constructor() {
    this.currentFilter = 'all';
    this.selectedFaction = null;
  }

  init() {
    this.renderFactions();
  }

  renderFactions() {
    const container = document.getElementById('factionsGridContainer');
    if (!container) return;

    container.innerHTML = '';
    const factions = window.XATU_DATA.factions;

    const filtered = factions.filter(f => {
      if (this.currentFilter === 'all') return true;
      if (this.currentFilter === 'legal') return f.type.includes('Gubernamental') || f.type.includes('Salud') || f.type.includes('Servicio') || f.type.includes('Poder');
      if (this.currentFilter === 'illegal') return f.type.includes('Ilegal') || f.type.includes('Banda');
      return true;
    });

    filtered.forEach(f => {
      const card = document.createElement('div');
      card.className = 'faction-card neon-card';
      card.style.borderTop = `4px solid ${f.color}`;
      card.innerHTML = `
        <div class="faction-header">
          <div class="faction-badge-wrap" style="background: ${f.color}22; border-color: ${f.color}">
            <span class="faction-badge-icon">${f.badge}</span>
          </div>
          <div>
            <span class="faction-tag" style="color: ${f.color}">[${f.tag}]</span>
            <h3 class="faction-title">${f.name}</h3>
            <span class="faction-type text-muted">${f.type}</span>
          </div>
        </div>

        <p class="faction-desc">${f.description}</p>

        <div class="faction-meta-grid">
          <div class="meta-box">
            <span class="label">Líder / Encargado</span>
            <span class="val text-cyan">${f.leader}</span>
          </div>
          <div class="meta-box">
            <span class="label">Sede Principal</span>
            <span class="val text-green">${f.hq}</span>
          </div>
          <div class="meta-box">
            <span class="label">Miembros Activos</span>
            <span class="val">${f.slots}</span>
          </div>
          <div class="meta-box">
            <span class="label">Estado Convocatoria</span>
            <span class="val" style="color: ${f.status.includes('ABIERTO') ? '#00ff88' : '#ffaa00'}">${f.status}</span>
          </div>
        </div>

        <div class="faction-perks-section">
          <h4>Beneficios Faccionarios:</h4>
          <ul>
            ${f.perks.map(p => `<li><span class="text-cyan">✦</span> ${p}</li>`).join('')}
          </ul>
        </div>

        <div class="faction-reqs-section">
          <h4>Requisitos Mínimos:</h4>
          <ul>
            ${f.requirements.map(r => `<li><span class="text-yellow">⚠</span> ${r}</li>`).join('')}
          </ul>
        </div>

        <div class="faction-footer">
          <button class="neon-btn neon-btn-cyan w-100" onclick="window.factionsManager.openApplyModal('${f.id}')">
            📋 Enviar Solicitud de Ingreso
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  filterFactions(filter) {
    window.soundEngine.playClick();
    this.currentFilter = filter;

    document.querySelectorAll('.faction-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    this.renderFactions();
  }

  openApplyModal(factionId) {
    const user = window.authManager.currentUser;
    if (!user) {
      window.app.showToast('Debes iniciar sesión para postularte a una facción.', 'warning');
      window.app.openModal('loginModal');
      return;
    }

    const faction = window.XATU_DATA.factions.find(f => f.id === factionId);
    if (!faction) return;

    this.selectedFaction = faction;
    const titleEl = document.getElementById('applyFactionTitle');
    const nameInput = document.getElementById('applyCharName');
    const hoursInput = document.getElementById('applyCharHours');

    if (titleEl) titleEl.textContent = `Postulación: ${faction.name} [${faction.tag}]`;
    if (nameInput) nameInput.value = user.username;
    if (hoursInput) hoursInput.value = `${user.hours} horas jugadas (Nivel ${user.level})`;

    window.app.openModal('factionApplyModal');
  }

  submitApplication(reason, experience, discordTag) {
    if (!reason || reason.trim().length < 15) {
      window.app.showToast('Por favor detalla ampliamente el motivo de tu postulación (mínimo 15 caracteres).', 'error');
      return;
    }

    const user = window.authManager.currentUser;
    window.soundEngine.playSuccess();
    window.app.showToast(`¡Solicitud enviada a la cúpula de ${this.selectedFaction.name}! Recibirás una respuesta en tu buzón de PCU.`, 'success');
    window.app.closeModal('factionApplyModal');
  }
}

window.factionsManager = new FactionsManager();
