// XATU ROLEPLAY - Neon Roulette / Lucky Wheel Engine
class RouletteManager {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.isSpinning = false;
    this.currentAngle = 0;
    this.spinSpeed = 0;
    this.spinDecel = 0.985;
    this.prizes = window.XATU_DATA.roulettePrizes;
    this.lastTickSegment = -1;
    this.cooldownKey = 'xatu_roulette_last_spin';
    this.timerInterval = null;
  }

  init() {
    this.canvas = document.getElementById('rouletteCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.drawWheel();
    this.startCooldownChecker();

    window.addEventListener('resize', () => this.drawWheel());
  }

  drawWheel() {
    if (!this.ctx || !this.canvas) return;

    const width = this.canvas.width;
    const height = this.canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 25;
    const numPrizes = this.prizes.length;
    const arcSize = (2 * Math.PI) / numPrizes;

    this.ctx.clearRect(0, 0, width, height);

    // Draw outer glow ring
    this.ctx.save();
    this.ctx.shadowBlur = 25;
    this.ctx.shadowColor = '#00f3ff';
    this.ctx.strokeStyle = '#00f3ff';
    this.ctx.lineWidth = 6;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius + 10, 0, 2 * Math.PI);
    this.ctx.stroke();
    this.ctx.restore();

    // Draw segments
    for (let i = 0; i < numPrizes; i++) {
      const prize = this.prizes[i];
      const startAngle = this.currentAngle + i * arcSize;
      const endAngle = startAngle + arcSize;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.moveTo(centerX, centerY);
      this.ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      this.ctx.closePath();

      // Alternating dark neon background gradients
      const grad = this.ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, radius);
      if (i % 2 === 0) {
        grad.addColorStop(0, '#101428');
        grad.addColorStop(1, '#050714');
      } else {
        grad.addColorStop(0, '#1a1030');
        grad.addColorStop(1, '#0a0518');
      }
      this.ctx.fillStyle = grad;
      this.ctx.fill();

      // Border between segments
      this.ctx.strokeStyle = prize.color;
      this.ctx.lineWidth = 2;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = prize.color;
      this.ctx.stroke();
      this.ctx.restore();

      // Draw segment text and icon
      this.ctx.save();
      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(startAngle + arcSize / 2);

      this.ctx.textAlign = 'right';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = 'bold 15px Rajdhani, sans-serif';
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = prize.color;

      this.ctx.fillText(`${prize.icon} ${prize.label}`, radius - 20, 0);
      this.ctx.restore();
    }

    // Outer rim bolts / lights
    const numBolts = 24;
    for (let b = 0; b < numBolts; b++) {
      const bAngle = this.currentAngle + (b * 2 * Math.PI) / numBolts;
      const bx = centerX + (radius + 10) * Math.cos(bAngle);
      const by = centerY + (radius + 10) * Math.sin(bAngle);

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(bx, by, 3.5, 0, 2 * Math.PI);
      this.ctx.fillStyle = b % 2 === 0 ? '#ff007f' : '#00f3ff';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = b % 2 === 0 ? '#ff007f' : '#00f3ff';
      this.ctx.fill();
      this.ctx.restore();
    }

    // Draw center hub
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, 42, 0, 2 * Math.PI);
    this.ctx.fillStyle = '#080b18';
    this.ctx.shadowBlur = 20;
    this.ctx.shadowColor = '#ff007f';
    this.ctx.fill();
    this.ctx.strokeStyle = '#ff007f';
    this.ctx.lineWidth = 4;
    this.ctx.stroke();

    this.ctx.fillStyle = '#00f3ff';
    this.ctx.font = 'bold 12px Orbitron, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText('XATU', centerX, centerY - 5);
    this.ctx.font = '9px Orbitron, sans-serif';
    this.ctx.fillStyle = '#ffaa00';
    this.ctx.fillText('LUCKY', centerX, centerY + 10);
    this.ctx.restore();
  }

  spin() {
    if (this.isSpinning) return;

    const user = window.authManager.currentUser;
    if (!user) {
      window.app.showToast('Debes iniciar sesión para girar la ruleta.', 'warning');
      window.app.openModal('loginModal');
      return;
    }

    if (!this.canSpin()) {
      window.app.showToast('La tirada gratuita diaria ya fue utilizada. Vuelve más tarde o reinicia el tiempo.', 'warning');
      return;
    }

    this.isSpinning = true;
    window.soundEngine.playNeonSwitch();

    // Set last spin time
    localStorage.setItem(this.cooldownKey, Date.now().toString());
    this.updateCooldownUI();

    // Calculate random initial velocity
    this.spinSpeed = 0.35 + Math.random() * 0.25; // Initial angular speed
    this.lastTickSegment = -1;

    const animate = () => {
      this.currentAngle += this.spinSpeed;
      this.spinSpeed *= this.spinDecel;

      // Detect tick
      const numPrizes = this.prizes.length;
      const arcSize = (2 * Math.PI) / numPrizes;
      const normalizedAngle = (3 * Math.PI / 2 - (this.currentAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const currentSegment = Math.floor(normalizedAngle / arcSize);

      if (currentSegment !== this.lastTickSegment) {
        window.soundEngine.playRouletteTick();
        this.lastTickSegment = currentSegment;
      }

      this.drawWheel();

      if (this.spinSpeed > 0.001) {
        requestAnimationFrame(animate);
      } else {
        this.isSpinning = false;
        this.spinSpeed = 0;
        this.onSpinComplete(currentSegment);
      }
    };

    requestAnimationFrame(animate);
  }

  onSpinComplete(segmentIndex) {
    const prize = this.prizes[segmentIndex];
    window.soundEngine.playRouletteWin();
    this.spawnConfetti();
    this.grantPrize(prize);

    const winModal = document.getElementById('rouletteWinModal');
    const prizeText = document.getElementById('rouletteWinText');
    const prizeIcon = document.getElementById('rouletteWinIcon');

    if (prizeText) prizeText.textContent = `${prize.label} (${prize.text})`;
    if (prizeIcon) prizeIcon.textContent = prize.icon;

    if (winModal) {
      winModal.classList.remove('hidden');
    }
  }

  grantPrize(prize) {
    const user = window.authManager.currentUser;
    if (!user) return;

    if (prize.type === 'cash') {
      user.cash += prize.value;
      window.app.showToast(`¡Felicidades! Se añadieron +$${prize.value.toLocaleString()} a tu dinero en mano.`, 'success');
    } else if (prize.type === 'coins') {
      user.coins += prize.value;
      window.app.showToast(`¡Felicidades! Se añadieron +${prize.value} Xatu Coins a tu cuenta.`, 'success');
    } else if (prize.type === 'vip') {
      user.vip = prize.tier;
      user.vipExpire = '7 Días (Cortesía Ruleta)';
      window.app.showToast(`¡Increíble! Has ganado membresía VIP ${prize.tier} por 7 días.`, 'success');
    } else if (prize.type === 'item') {
      const itemDef = window.XATU_DATA.items.find(it => it.id === prize.itemId) || {
        id: prize.itemId,
        name: prize.label,
        icon: prize.icon,
        rarity: 'epic'
      };
      user.inventory = user.inventory || [];
      user.inventory.push({
        id: itemDef.id,
        name: itemDef.name,
        icon: itemDef.icon,
        count: 1,
        rarity: itemDef.rarity || 'rare'
      });
      window.app.showToast(`¡Objeto especial! ${itemDef.name} guardado en tu mochila.`, 'success');
    }

    window.authManager.saveCurrentUser();
    window.authManager.updateNavbar();
    if (window.pcuManager) window.pcuManager.render();
  }

  canSpin() {
    const lastSpin = parseInt(localStorage.getItem(this.cooldownKey) || '0');
    const now = Date.now();
    const cooldownMs = 24 * 60 * 60 * 1000; // 24 hours
    return now - lastSpin >= cooldownMs;
  }

  resetCooldown() {
    localStorage.removeItem(this.cooldownKey);
    window.soundEngine.playSuccess();
    window.app.showToast('Tiempo de espera de la ruleta restablecido. ¡Puedes girar de nuevo!', 'info');
    this.updateCooldownUI();
  }

  startCooldownChecker() {
    this.updateCooldownUI();
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => this.updateCooldownUI(), 1000);
  }

  updateCooldownUI() {
    const spinBtn = document.getElementById('spinRouletteBtn');
    const timerText = document.getElementById('rouletteTimerText');
    if (!spinBtn || !timerText) return;

    const lastSpin = parseInt(localStorage.getItem(this.cooldownKey) || '0');
    const now = Date.now();
    const cooldownMs = 24 * 60 * 60 * 1000;
    const diff = cooldownMs - (now - lastSpin);

    if (diff <= 0) {
      spinBtn.disabled = false;
      spinBtn.innerHTML = `<span>✨ ¡GIRAR RULETA GRATIS! ✨</span>`;
      timerText.textContent = `🟢 ¡Tirada diaria disponible ahora mismo!`;
      timerText.className = 'timer-ready text-green';
    } else {
      spinBtn.disabled = true;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      spinBtn.innerHTML = `<span>⏳ ESPERANDO COOLDOWN (${hours}h ${mins}m ${secs}s)</span>`;
      timerText.textContent = `Próxima tirada en: ${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      timerText.className = 'timer-waiting text-yellow';
    }
  }

  spawnConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    container.innerHTML = '';
    const colors = ['#00f3ff', '#ff007f', '#00ff88', '#ffaa00', '#9d00ff'];
    const total = 50;

    for (let i = 0; i < total; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 0.8}s`;
      piece.style.transform = `scale(${0.5 + Math.random() * 0.8}) rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
    }

    setTimeout(() => {
      container.innerHTML = '';
    }, 4000);
  }
}

window.rouletteManager = new RouletteManager();
