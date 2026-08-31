// XATU ROLEPLAY - Interactive Neon Radar Map Engine
class MapManager {
  constructor() {
    this.currentFilter = 'all';
    this.selectedPin = null;
    this.scale = 1;
    this.panX = 0;
    this.panY = 0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
  }

  init() {
    this.renderLocationsList();
    this.renderMapPins();
    this.setupEvents();
  }

  renderMapPins() {
    const pinsLayer = document.getElementById('mapPinsLayer');
    if (!pinsLayer) return;

    pinsLayer.innerHTML = '';
    const locations = window.XATU_DATA.mapLocations;

    locations.forEach(loc => {
      const isVisible = this.currentFilter === 'all' || loc.category === this.currentFilter;
      if (!isVisible) return;

      const pin = document.createElement('div');
      pin.className = `map-pin pin-${loc.category} ${this.selectedPin && this.selectedPin.id === loc.id ? 'active' : ''}`;
      pin.style.left = `${loc.x}%`;
      pin.style.top = `${loc.y}%`;
      pin.innerHTML = `
        <div class="pin-pulse"></div>
        <div class="pin-icon" style="border-color: ${loc.color}; box-shadow: 0 0 10px ${loc.color};">
          ${loc.icon}
        </div>
        <span class="pin-label">${loc.name}</span>
      `;

      pin.onclick = (e) => {
        e.stopPropagation();
        this.selectLocation(loc);
      };

      pinsLayer.appendChild(pin);
    });
  }

  renderLocationsList() {
    const list = document.getElementById('mapDirectoryList');
    if (!list) return;

    const searchTerm = (document.getElementById('mapSearchInput')?.value || '').toLowerCase();
    const locations = window.XATU_DATA.mapLocations.filter(loc => {
      const matchesFilter = this.currentFilter === 'all' || loc.category === this.currentFilter;
      const matchesSearch = loc.name.toLowerCase().includes(searchTerm) || loc.desc.toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });

    list.innerHTML = '';

    if (locations.length === 0) {
      list.innerHTML = `<div class="p-3 text-center text-muted">No se encontraron ubicaciones en el radar.</div>`;
      return;
    }

    locations.forEach(loc => {
      const item = document.createElement('div');
      item.className = `map-dir-item ${this.selectedPin && this.selectedPin.id === loc.id ? 'active' : ''}`;
      item.innerHTML = `
        <div class="dir-icon" style="background: ${loc.color}22; border: 1px solid ${loc.color};">
          ${loc.icon}
        </div>
        <div class="dir-info">
          <h5>${loc.name}</h5>
          <span class="dir-cat text-muted">${loc.category.toUpperCase()} • ${loc.gps}</span>
        </div>
      `;
      item.onclick = () => this.selectLocation(loc);
      list.appendChild(item);
    });
  }

  selectLocation(loc) {
    window.soundEngine.playClick();
    this.selectedPin = loc;
    this.renderMapPins();
    this.renderLocationsList();

    const infoCard = document.getElementById('mapLocationCard');
    if (!infoCard) return;

    infoCard.innerHTML = `
      <div class="map-card-header" style="border-bottom-color: ${loc.color}">
        <span class="card-icon" style="background: ${loc.color}33; border-color: ${loc.color}">${loc.icon}</span>
        <div>
          <h4>${loc.name}</h4>
          <span class="card-category text-cyan">${loc.category.toUpperCase()}</span>
        </div>
      </div>
      <div class="map-card-body">
        <p class="card-desc">${loc.desc}</p>
        <div class="card-info-grid">
          <div class="info-row">
            <span>Comando GPS In-Game:</span>
            <strong class="text-green code-chip" onclick="window.app.copyText('${loc.gps}', 'Comando GPS')">${loc.gps} 📋</strong>
          </div>
          <div class="info-row">
            <span>Requisito / Acceso:</span>
            <strong class="text-yellow">${loc.req}</strong>
          </div>
          <div class="info-row">
            <span>Coordenadas Radar:</span>
            <span class="text-muted">X: ${(loc.x * 30 - 1500).toFixed(0)}, Y: ${(loc.y * 30 - 1500).toFixed(0)}</span>
          </div>
        </div>
      </div>
      <div class="map-card-footer">
        <button class="neon-btn-small neon-btn-cyan" onclick="window.app.copyText('${loc.gps}', 'Comando GPS')">
          📍 Copiar Comando GPS
        </button>
      </div>
    `;
    infoCard.classList.remove('hidden');
  }

  filterCategory(cat) {
    window.soundEngine.playClick();
    this.currentFilter = cat;

    document.querySelectorAll('.map-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === cat);
    });

    this.renderMapPins();
    this.renderLocationsList();
  }

  setupEvents() {
    const searchInput = document.getElementById('mapSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderLocationsList());
    }

    const zoomInBtn = document.getElementById('mapZoomIn');
    const zoomOutBtn = document.getElementById('mapZoomOut');
    const zoomResetBtn = document.getElementById('mapZoomReset');
    const mapViewport = document.getElementById('mapViewport');

    if (zoomInBtn) {
      zoomInBtn.onclick = () => {
        this.scale = Math.min(2.5, this.scale + 0.25);
        this.updateTransform();
      };
    }
    if (zoomOutBtn) {
      zoomOutBtn.onclick = () => {
        this.scale = Math.max(0.8, this.scale - 0.25);
        this.updateTransform();
      };
    }
    if (zoomResetBtn) {
      zoomResetBtn.onclick = () => {
        this.scale = 1;
        this.panX = 0;
        this.panY = 0;
        this.updateTransform();
      };
    }
  }

  updateTransform() {
    const canvas = document.getElementById('mapSvgCanvas');
    if (canvas) {
      canvas.style.transform = `scale(${this.scale}) translate(${this.panX}px, ${this.panY}px)`;
    }
  }
}

window.mapManager = new MapManager();
