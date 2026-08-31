// XATU ROLEPLAY - Rules & Interactive Academy Engine
class RulesManager {
  constructor() {
    this.currentCategory = 'all';
    this.academyScenarios = [
      {
        id: 1,
        title: "Escenario 1: Control Policial en Pershing Square",
        situation: "Vas conduciendo tu Sultan y una patrulla de LSPD enciende las sirenas y luces estroboscópicas detrás de ti en Pershing Square.",
        options: [
          {
            text: "Acelerar a fondo a 200 km/h y saltar por encima de la acera para escapar rápidamente.",
            correct: false,
            feedback: "Incorrecto (Posible Bad Driving / No valoración de vida). Sin una justificación de peso (estar en busca y captura) no tiene sentido arriesgar tu vida en una infracción menor."
          },
          {
            text: "Orillarte en el cordón derecho, apagar el motor y colocar las manos en el volante esperando que el oficial se acerque.",
            correct: true,
            feedback: "¡Excelente! Esta es la interpretación correcta y realista de una detención de tráfico."
          },
          {
            text: "Bajarte del coche de inmediato con la Desert Eagle en mano y disparar a los policías.",
            correct: false,
            feedback: "Incorrecto (Deathmatch / PG). Un civil común no comete homicidio calificado por una simple orden de detención."
          }
        ]
      },
      {
        id: 2,
        title: "Escenario 2: Asalto Callejero en Callejón Oscuro",
        situation: "Estás caminando por Ganton de noche y dos sujetos armados con navajas te acorralan contra una pared exigiéndote tu billetera.",
        options: [
          {
            text: "Escribir en /b 'No me pueden asaltar aquí porque soy nivel 2, los voy a reportar' y salir corriendo.",
            correct: false,
            feedback: "Incorrecto (Corte de rol / Mal uso de /b). Los conflictos de rol se juegan hasta el final y luego se reporta con pruebas."
          },
          {
            text: "Interpretar el miedo del personaje: '/me tiembla visiblemente y saca su billetera de cuero entregándola con lentitud'.",
            correct: true,
            feedback: "¡Correcto! Interpretas el valor a la vida de tu personaje respetando el rol de los asaltantes."
          },
          {
            text: "Pegarles golpes de puño y correr en zigzag saltando con la barra espaciadora (Bunnyhop).",
            correct: false,
            feedback: "Incorrecto (Powergaming + Bunnyhop). Ignorar amenazas de arma blanca cuerpo a cuerpo y abusar de saltos es sancionable."
          }
        ]
      },
      {
        id: 3,
        title: "Escenario 3: Accidente de Tráfico de Alto Impacto",
        situation: "Tu vehículo choca de frente a 140 km/h contra un poste de alumbrado en Rodeo Drive.",
        options: [
          {
            text: "Esperar que el coche se detenga, bajarte de un salto y seguir caminando hacia el banco.",
            correct: false,
            feedback: "Incorrecto (Powergaming puro). Un impacto frontal a alta velocidad genera contusiones graves y pérdida de conciencia."
          },
          {
            text: "Interpretar el choque: '/me se golpea fuertemente contra el volante sufriendo un corte en la frente /do ¿Quedaría inconsciente?' y esperar auxilio médico.",
            correct: true,
            feedback: "¡Perfecto! El rol de choque exhaustivo y detallado es la base del estándar de calidad en Xatu RP."
          },
          {
            text: "Desconectar el módem para que no se te rompa el coche.",
            correct: false,
            feedback: "Incorrecto (Evasión de rol / Quit IC). Castigado con baneo temporal del servidor."
          }
        ]
      }
    ];
  }

  init() {
    this.renderRulesList();
    this.renderAcademy();
    this.setupEvents();
  }

  renderRulesList() {
    const container = document.getElementById('rulesListContainer');
    if (!container) return;

    const searchTerm = (document.getElementById('ruleSearchInput')?.value || '').toLowerCase();
    const rules = window.XATU_DATA.rules.filter(r => {
      const matchCat = this.currentCategory === 'all' || r.category.toLowerCase().includes(this.currentCategory.toLowerCase());
      const matchSearch = r.title.toLowerCase().includes(searchTerm) || r.desc.toLowerCase().includes(searchTerm) || r.acronym.toLowerCase().includes(searchTerm);
      return matchCat && matchSearch;
    });

    container.innerHTML = '';

    if (rules.length === 0) {
      container.innerHTML = `<div class="p-4 text-center text-muted">No se encontraron normativas que coincidan con la búsqueda.</div>`;
      return;
    }

    rules.forEach(rule => {
      const card = document.createElement('div');
      card.className = 'rule-card neon-card';
      card.innerHTML = `
        <div class="rule-header">
          <div class="rule-title-box">
            <span class="rule-acronym-badge">${rule.acronym}</span>
            <h3>${rule.title}</h3>
          </div>
          <span class="badge-category">${rule.category}</span>
        </div>

        <p class="rule-description">${rule.desc}</p>

        <div class="rule-examples-grid">
          <div class="example-box example-bad">
            <div class="example-tag text-pink">❌ EJEMPLO INCORRECTO:</div>
            <p>${rule.examples.bad}</p>
          </div>
          <div class="example-box example-good">
            <div class="example-tag text-green">✅ EJEMPLO CORRECTO:</div>
            <p>${rule.examples.good}</p>
          </div>
        </div>

        <div class="rule-sanction-box">
          <span class="sanction-label">⚖️ Sanción Administrativa Aplicable:</span>
          <span class="sanction-val text-yellow">${rule.sanction}</span>
        </div>
      `;
      container.appendChild(card);
    });
  }

  renderAcademy() {
    const container = document.getElementById('academyScenariosContainer');
    if (!container) return;

    container.innerHTML = '';

    this.academyScenarios.forEach(sc => {
      const box = document.createElement('div');
      box.className = 'scenario-box neon-card';
      box.id = `scenario_${sc.id}`;
      box.innerHTML = `
        <div class="scenario-title">
          <span class="scenario-number">SIMULACIÓN IC #${sc.id}</span>
          <h4>${sc.title}</h4>
        </div>
        <p class="scenario-desc">${sc.situation}</p>

        <div class="scenario-options">
          ${sc.options.map((opt, idx) => `
            <button class="scenario-opt-btn" onclick="window.rulesManager.selectScenarioOption(${sc.id}, ${idx})">
              <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
              <span class="opt-text">${opt.text}</span>
            </button>
          `).join('')}
        </div>

        <div class="scenario-feedback hidden" id="scenario_fb_${sc.id}"></div>
      `;
      container.appendChild(box);
    });
  }

  selectScenarioOption(scenarioId, optionIdx) {
    const scenario = this.academyScenarios.find(s => s.id === scenarioId);
    if (!scenario) return;

    const opt = scenario.options[optionIdx];
    const fbEl = document.getElementById(`scenario_fb_${scenarioId}`);
    if (!fbEl) return;

    if (opt.correct) {
      window.soundEngine.playSuccess();
      fbEl.className = 'scenario-feedback feedback-correct';
      fbEl.innerHTML = `<strong>✨ ¡CORRECTO!</strong> ${opt.feedback}`;
    } else {
      window.soundEngine.playError();
      fbEl.className = 'scenario-feedback feedback-incorrect';
      fbEl.innerHTML = `<strong>⚠️ INCORRECTO:</strong> ${opt.feedback}`;
    }
    fbEl.classList.remove('hidden');
  }

  filterRules(cat) {
    window.soundEngine.playClick();
    this.currentCategory = cat;

    document.querySelectorAll('.rule-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === cat);
    });

    this.renderRulesList();
  }

  setupEvents() {
    const searchInput = document.getElementById('ruleSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.renderRulesList());
    }
  }
}

window.rulesManager = new RulesManager();
