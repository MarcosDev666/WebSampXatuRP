// XATU ROLEPLAY - Support & Ticket System Engine
class TicketsManager {
  constructor() {
    this.storageKey = 'xatu_tickets_db';
    this.selectedTicket = null;
    this.initDatabase();
  }

  initDatabase() {
    const existing = localStorage.getItem(this.storageKey);
    if (!existing) {
      localStorage.setItem(this.storageKey, JSON.stringify(window.XATU_DATA.tickets));
    }
  }

  getTickets() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch (e) {
      return [];
    }
  }

  saveTickets(tickets) {
    localStorage.setItem(this.storageKey, JSON.stringify(tickets));
  }

  init() {
    this.renderTicketsList();
  }

  renderTicketsList() {
    const container = document.getElementById('ticketsListContainer');
    if (!container) return;

    const tickets = this.getTickets();
    container.innerHTML = '';

    if (tickets.length === 0) {
      container.innerHTML = `
        <div class="empty-state-card">
          <div class="empty-icon">🎫</div>
          <p>No tienes ningún ticket de soporte activo.</p>
        </div>
      `;
      return;
    }

    tickets.forEach(tick => {
      const card = document.createElement('div');
      card.className = `ticket-item ${this.selectedTicket && this.selectedTicket.id === tick.id ? 'active' : ''}`;
      card.innerHTML = `
        <div class="ticket-item-header">
          <span class="ticket-id">${tick.id}</span>
          <span class="ticket-badge badge-status-${tick.status.toLowerCase().replace(/ /g, '-')}">${tick.status}</span>
        </div>
        <h4 class="ticket-subject">${tick.subject}</h4>
        <div class="ticket-meta">
          <span>Categoría: ${tick.category}</span>
          <span>${tick.date}</span>
        </div>
      `;
      card.onclick = () => this.selectTicket(tick);
      container.appendChild(card);
    });

    if (!this.selectedTicket && tickets.length > 0) {
      this.selectTicket(tickets[0]);
    }
  }

  selectTicket(ticket) {
    window.soundEngine.playClick();
    this.selectedTicket = ticket;
    this.renderTicketsList();

    const threadContainer = document.getElementById('ticketThreadContainer');
    if (!threadContainer) return;

    threadContainer.innerHTML = `
      <div class="ticket-thread-header">
        <div>
          <h3>${ticket.subject}</h3>
          <span class="text-muted">Ticket ${ticket.id} • Categoría: ${ticket.category} • Autor: ${ticket.author}</span>
        </div>
        <span class="ticket-badge badge-status-${ticket.status.toLowerCase().replace(/ /g, '-')}">${ticket.status}</span>
      </div>

      <div class="ticket-messages-list" id="ticketMessagesList">
        ${ticket.messages.map(msg => `
          <div class="ticket-msg-bubble ${msg.isStaff ? 'msg-staff' : 'msg-user'}">
            <div class="msg-author-row">
              <strong>${msg.isStaff ? '🛡️ [STAFF] ' : '👤 '}${msg.sender}</strong>
              <span class="msg-time">${msg.time}</span>
            </div>
            <p class="msg-body">${msg.text}</p>
          </div>
        `).join('')}
      </div>

      <div class="ticket-reply-box">
        <textarea id="ticketReplyInput" placeholder="Escribe tu respuesta para el equipo de administración..." rows="3"></textarea>
        <button class="neon-btn neon-btn-cyan" onclick="window.ticketsManager.sendReply()">
          📨 Enviar Respuesta
        </button>
      </div>
    `;

    const msgsList = document.getElementById('ticketMessagesList');
    if (msgsList) msgsList.scrollTop = msgsList.scrollHeight;
  }

  sendReply() {
    const input = document.getElementById('ticketReplyInput');
    if (!input || !input.value.trim() || !this.selectedTicket) return;

    const user = window.authManager.currentUser || { username: 'Invitado' };
    const text = input.value.trim();

    const newMsg = {
      sender: user.username,
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      text: text,
      isStaff: user.role === 'admin'
    };

    this.selectedTicket.messages.push(newMsg);
    this.selectedTicket.status = user.role === 'admin' ? 'Respondido' : 'En Revisión';

    const tickets = this.getTickets();
    const idx = tickets.findIndex(t => t.id === this.selectedTicket.id);
    if (idx !== -1) {
      tickets[idx] = this.selectedTicket;
      this.saveTickets(tickets);
    }

    input.value = '';
    window.soundEngine.playSuccess();
    this.selectTicket(this.selectedTicket);

    // If user is regular player, simulate staff response after 3 seconds
    if (user.role !== 'admin') {
      setTimeout(() => {
        if (!this.selectedTicket) return;
        const staffReply = {
          sender: "Admin_Carlos",
          time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
          text: "Gracias por tu mensaje. El equipo de soporte ha tomado nota de la situación y estamos procesando tu solicitud.",
          isStaff: true
        };
        this.selectedTicket.messages.push(staffReply);
        this.selectedTicket.status = "Respondido";

        const currentTickets = this.getTickets();
        const curIdx = currentTickets.findIndex(t => t.id === this.selectedTicket.id);
        if (curIdx !== -1) {
          currentTickets[curIdx] = this.selectedTicket;
          this.saveTickets(currentTickets);
        }

        window.soundEngine.playSuccess();
        window.app.showToast(`Nueva respuesta del Staff en ticket ${this.selectedTicket.id}`, 'info');
        if (this.selectedTicket) this.selectTicket(this.selectedTicket);
      }, 3500);
    }
  }

  createTicket(subject, category, message) {
    if (!subject || !message) {
      window.app.showToast('Por favor completa todos los campos del ticket.', 'error');
      return;
    }

    const user = window.authManager.currentUser || { username: 'Invitado' };
    const newId = `TICK-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTicket = {
      id: newId,
      subject: subject.trim(),
      category: category || 'Dudas Generales',
      status: 'Abierto',
      author: user.username,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      messages: [
        {
          sender: user.username,
          time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
          text: message.trim(),
          isStaff: false
        }
      ]
    };

    const tickets = this.getTickets();
    tickets.unshift(newTicket);
    this.saveTickets(tickets);

    this.selectedTicket = newTicket;
    window.soundEngine.playSuccess();
    window.app.showToast(`¡Ticket ${newId} creado con éxito!`, 'success');
    window.app.closeModal('createTicketModal');
    this.renderTicketsList();
  }
}

window.ticketsManager = new TicketsManager();
