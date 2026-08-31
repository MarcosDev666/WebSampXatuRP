// XATU ROLEPLAY - Database & Preset Data
window.XATU_DATA = {
  serverInfo: {
    name: "XATU ROLEPLAY",
    slogan: "LA NUEVA ERA DEL ROLEPLAY DE SAN ANDREAS",
    ip: "play.xaturp.com:7777",
    discord: "https://discord.gg/xaturp",
    version: "SA-MP 0.3.7-R5",
    gamemode: "Xatu RP v4.8.5 [Neon Edition]",
    slots: 500
  },

  // SA-MP Skin Catalog
  skins: [
    { id: 0, name: "Carl Johnson (CJ)", category: "Civil", desc: "Clásico ciudadano de Los Santos", rarity: "rare", avatar: "👤" },
    { id: 280, name: "Oficial LSPD", category: "Seguridad", desc: "Uniforme patrullero de Los Santos Police Dept", rarity: "epic", avatar: "👮" },
    { id: 285, name: "Operador SWAT", category: "Seguridad", desc: "Táctico especial para asaltos de alto riesgo", rarity: "legendary", avatar: "🪖" },
    { id: 274, name: "Paramédico SAMD", category: "Médico", desc: "Doctor de emergencias de Los Santos", rarity: "rare", avatar: "👨‍⚕️" },
    { id: 295, name: "Don Salvatore / Mafia", category: "Ilegal", desc: "Traje italiano a medida de capo mafioso", rarity: "legendary", avatar: "🕴️" },
    { id: 104, name: "Gángster Ballas", category: "Ilegal", desc: "Colores morados de Idlewood", rarity: "common", avatar: "🟣" },
    { id: 106, name: "Grove Street OG", category: "Ilegal", desc: "Familia de Ganton con bandana verde", rarity: "common", avatar: "🟢" },
    { id: 294, name: "Wu Zi Mu (Triadas)", category: "Ilegal", desc: "Líder elegante de los Blood Feather", rarity: "epic", avatar: "🕶️" },
    { id: 299, name: "Magnate Ejecutivo", category: "VIP", desc: "Empresario de alto standing de Vinewood", rarity: "legendary", avatar: "💼" },
    { id: 210, name: "Mecánico LS Customs", category: "Legal", desc: "Overol de trabajo pesado de taller", rarity: "common", avatar: "🔧" },
    { id: 171, name: "Piloto Comercial", category: "Legal", desc: "Capitán de vuelo de San Andreas Airlines", rarity: "rare", avatar: "👨‍✈️" },
    { id: 150, name: "Civil Vinewood Chic", category: "Civil", desc: "Estilo urbano moderno con gafas de sol", rarity: "common", avatar: "🧢" }
  ],

  // Vehicles Catalog
  vehicles: [
    { id: 411, model: "Infernus Neon-X", category: "Superdeportivo", speed: "240 km/h", accel: "9.8/10", trunk: "50 kg", price: 750000, vipOnly: true, icon: "🏎️", color: "#00f3ff" },
    { id: 560, model: "Sultan Custom RS", category: "Deportivo 4 Puertas", speed: "215 km/h", accel: "8.9/10", trunk: "80 kg", price: 380000, vipOnly: false, icon: "🚗", color: "#ff007f" },
    { id: 522, model: "NRG-500 Synth", category: "Motocicleta", speed: "230 km/h", accel: "9.9/10", trunk: "15 kg", price: 420000, vipOnly: false, icon: "🏍️", color: "#9d00ff" },
    { id: 541, model: "Bullet GT Edition", category: "Superdeportivo", speed: "235 km/h", accel: "9.4/10", trunk: "45 kg", price: 680000, vipOnly: true, icon: "🏎️", color: "#00ff88" },
    { id: 562, model: "Elegy Drift King", category: "Deportivo", speed: "205 km/h", accel: "8.5/10", trunk: "60 kg", price: 310000, vipOnly: false, icon: "🚘", color: "#ffaa00" },
    { id: 579, model: "Huntley VIP Armored", category: "SUV de Lujo", speed: "185 km/h", accel: "7.8/10", trunk: "150 kg", price: 290000, vipOnly: false, icon: "🚙", color: "#00f3ff" },
    { id: 487, model: "Maverick Deluxe", category: "Helicóptero", speed: "260 km/h", accel: "9.0/10", trunk: "200 kg", price: 1800000, vipOnly: true, icon: "🚁", color: "#ff007f" },
    { id: 596, model: "Police Cruiser V8", category: "Faccionario LSPD", speed: "210 km/h", accel: "8.7/10", trunk: "100 kg", price: 0, vipOnly: false, faction: "LSPD", icon: "🚓", color: "#0088ff" }
  ],

  // Inventory Items Catalog
  items: [
    { id: "item_phone", name: "Smartphone CyberXatu", type: "Electrónico", icon: "📱", desc: "Permite llamadas, mensajes IC, GPS y banca online.", weight: 0.2, rarity: "rare" },
    { id: "item_dni", name: "Documento de Identidad (DNI)", type: "Documento", icon: "🪪", desc: "DNI Oficial emitido por el Gobierno de San Andreas.", weight: 0.05, rarity: "common" },
    { id: "item_driver_license", name: "Licencia de Conducir B+", type: "Documento", icon: "🚗", desc: "Acreditación legal para conducir vehículos terrestres.", weight: 0.05, rarity: "common" },
    { id: "item_gun_license", name: "Licencia de Armas Clase II", type: "Documento", icon: "📜", desc: "Permiso de porte legal para armas cortas.", weight: 0.05, rarity: "epic" },
    { id: "item_deagle", name: "Desert Eagle .50 Gold", type: "Arma", icon: "🔫", desc: "Pistola de gran calibre con grabado dorado exclusivo.", weight: 2.1, rarity: "legendary" },
    { id: "item_m4", name: "Carabina M4A1 Neon", type: "Arma", icon: "💥", desc: "Fusil de asalto militar con mira holográfica.", weight: 3.5, rarity: "epic" },
    { id: "item_kevlar", name: "Chaleco Táctico Pesado", type: "Protección", icon: "🛡️", desc: "Proporciona 100% de blindaje corporal.", weight: 4.0, rarity: "epic" },
    { id: "item_medkit", name: "Botiquín de Primeros Auxilios", type: "Médico", icon: "🩹", desc: "Restaura 75 puntos de salud de emergencia.", weight: 0.8, rarity: "common" },
    { id: "item_radio", name: "Radiofrecuencia Encriptada", type: "Comunicación", icon: "📻", desc: "Permite sintonizar canales de radio faccionarios.", weight: 0.5, rarity: "rare" },
    { id: "item_lockpick", name: "Juego de Ganzúas Pro", type: "Herramienta", icon: "🗝️", desc: "Herramienta de cerrajería de alta precisión.", weight: 0.3, rarity: "rare" },
    { id: "item_repairkit", name: "Kit de Reparación Rápida", type: "Herramienta", icon: "🧰", desc: "Repara el motor averiado de un vehículo en la vía.", weight: 2.5, rarity: "common" },
    { id: "item_joint", name: "Cigarrillo de Marihuana Medicinal", type: "Consumible", icon: "🌿", desc: "Reduce el estrés del personaje.", weight: 0.05, rarity: "common" }
  ],

  // Factions Directory
  factions: [
    {
      id: "lspd",
      name: "Los Santos Police Department",
      tag: "LSPD",
      type: "Gubernamental / Policial",
      badge: "🛡️",
      color: "#00d2ff",
      leader: "Marcos_Escobar (Comisario)",
      slots: "45 / 60",
      status: "RECLUTAMIENTO ABIERTO",
      hq: "Pershing Square, Downtown LS",
      description: "La fuerza de seguridad y orden público principal de Los Santos. Dedicados a la protección ciudadana, patrullaje preventivo y persecución criminal.",
      perks: ["Acceso a flota policial armada", "Sueldo base: $3,800 / paycheck", "Arsenal táctico LSPD", "Comando /taser y /arrestar"],
      requirements: ["Nivel 3+", "Licencias al día", "Sin antecedentes penales graves", "Aprobar Academia LSPD"]
    },
    {
      id: "samd",
      name: "San Andreas Medical Department",
      tag: "SAMD",
      type: "Salud y Emergencias",
      badge: "⚕️",
      color: "#00ff88",
      leader: "Valeria_Rios (Directora Médica)",
      slots: "28 / 40",
      status: "RECLUTAMIENTO ABIERTO",
      hq: "All Saints Hospital, Market LS",
      description: "Cuerpo médico de socorro y urgencias. Encargados de la atención pre-hospitalaria, cirugías de trauma y asistencia en catástrofes.",
      perks: ["Acceso a Ambulancias y Raindance", "Sueldo base: $3,200 / paycheck", "Comando /revivir y /curar", "Inmunidad en zonas de tiroteo"],
      requirements: ["Nivel 2+", "Conocimientos de rol médico (/me, /do)", "Licencia de conducir"]
    },
    {
      id: "gob",
      name: "Gobierno de San Andreas",
      tag: "GOB",
      type: "Poder Ejecutivo y Judicial",
      badge: "🏛️",
      color: "#ffaa00",
      leader: "Ezekiel_Cross (Gobernador)",
      slots: "18 / 25",
      status: "POSTULACIONES POR CONCURSO",
      hq: "City Hall, Downtown LS",
      description: "Órgano supremo de administración pública, legislación, licencias comerciales y tesorería estatal del estado de San Andreas.",
      perks: ["Manejo del presupuesto fiscal", "Sueldo base: $5,000 / paycheck", "Guardaespaldas del Servicio Secreto", "Emisión de licencias oficiales"],
      requirements: ["Nivel 5+", "Expediente intachable", "Prueba de aptitud jurídica"]
    },
    {
      id: "cartel",
      name: "Cartel del Sol / Neon Syndicate",
      tag: "CDS",
      type: "Organización Ilegal / Mafia",
      badge: "☠️",
      color: "#ff0055",
      leader: "Dante_Vance (El Patrón)",
      slots: "32 / 35",
      status: "SÓLO CONTACTO IN-GAME",
      hq: "Mansión Vinewood Hills",
      description: "Sindicato criminal clandestino que controla las rutas de contrabando, lavado de dinero y tráfico de armamento pesado en el sur de San Andreas.",
      perks: ["Acceso al Mercado Negro", "Lavado de dinero al 85%", "Flota de vehículos blindados", "Frecuencia de radio encriptada"],
      requirements: ["Nivel 4+", "Prueba de lealtad IC", "CK Contract firmado"]
    },
    {
      id: "ballas",
      name: "Front Yard Ballas",
      tag: "FYB",
      type: "Banda Callejera",
      badge: "🟣",
      color: "#bf00ff",
      leader: "Tommy_Balla (OG)",
      slots: "24 / 30",
      status: "RECLUTAMIENTO EN BARRIO",
      hq: "Idlewood & Glen Park",
      description: "Histórica pandilla callejera con dominio en el este de Los Santos. Especialistas en tiroteos territoriales y control de esquinas.",
      perks: ["Defensa de territorios (Graffitis)", "Trafico de sustancias menores", "Reuniones de barrio", "Skins exclusivas"],
      requirements: ["Rol afroamericano IC", "Residir en Idlewood", "Prueba de respeto"]
    },
    {
      id: "mechanic",
      name: "Los Santos Customs",
      tag: "LSC",
      type: "Servicio Automotriz",
      badge: "🔧",
      color: "#00f3ff",
      leader: "Franco_Torres (Jefe de Taller)",
      slots: "22 / 30",
      status: "RECLUTAMIENTO ABIERTO",
      hq: "Commerce, Los Santos",
      description: "El taller oficial número uno de tuning, pintura de neón, reparación y remolque vehicular de todo San Andreas.",
      perks: ["Acceso a Grúa Towtruck", "Sueldo por comisión: $2,500 + tips", "Instalación de Neones y Nitro", "Descuento en repuestos"],
      requirements: ["Nivel 2+", "Licencia de conducir", "Pasión por los coches"]
    }
  ],

  // Interactive Map Locations
  mapLocations: [
    { id: 1, name: "Comisaría Central LSPD", category: "facciones", x: 62, y: 58, icon: "🚓", color: "#00d2ff", desc: "Sede central de policía y calabozos.", gps: "/gps 1", req: "Público / Denuncias" },
    { id: 2, name: "Hospital All Saints SAMD", category: "facciones", x: 55, y: 64, icon: "🏥", color: "#00ff88", desc: "Centro de salud principal de Los Santos.", gps: "/gps 2", req: "Atención médica 24/7" },
    { id: 3, name: "Ayuntamiento / City Hall", category: "facciones", x: 60, y: 55, icon: "🏛️", color: "#ffaa00", desc: "Trámites de DNI, licencias y empleos públicos.", gps: "/gps 3", req: "Trámites civiles" },
    { id: 4, name: "Banco Central de Los Santos", category: "interes", x: 58, y: 52, icon: "🏦", color: "#00f3ff", desc: "Depósitos, retiros y bóveda de seguridad.", gps: "/gps 4", req: "Cuentas bancarias" },
    { id: 5, name: "Concesionario VIP Grotti", category: "interes", x: 52, y: 48, icon: "🏎️", color: "#ff007f", desc: "Venta de superdeportivos y coches de lujo.", gps: "/gps 5", req: "Catálogo de vehículos" },
    { id: 6, name: "Taller Los Santos Customs", category: "trabajos", x: 65, y: 56, icon: "🔧", color: "#00f3ff", desc: "Reparación, blindaje y luces de neón.", gps: "/gps 6", req: "Mecánicos disponibles" },
    { id: 7, name: "Ammu-Nation Downtown", category: "interes", x: 64, y: 53, icon: "🔫", color: "#ff3333", desc: "Venta legal de armas cortas y munición.", gps: "/gps 7", req: "Licencia de Armas" },
    { id: 8, name: "Casino Four Dragons", category: "interes", x: 78, y: 22, icon: "🎰", color: "#ffaa00", desc: "Ruleta, blackjack y apuestas de alto nivel.", gps: "/gps 8", req: "Mayores de 18 años" },
    { id: 9, name: "Barrio Ganton (Grove)", category: "ilegal", x: 72, y: 65, icon: "🟢", color: "#00ff88", desc: "Territorio de bandas y callejón histórico.", gps: "/gps 9", req: "Zona de Precaución" },
    { id: 10, name: "Barrio Idlewood (Ballas)", category: "ilegal", x: 69, y: 62, icon: "🟣", color: "#bf00ff", desc: "Motel Idlewood, barbería y zona de conflicto.", gps: "/gps 10", req: "Zona de Alto Riesgo" },
    { id: 11, name: "Muelle de Pescadores LS", category: "trabajos", x: 42, y: 78, icon: "🎣", color: "#00d2ff", desc: "Empleo de pesca legal y venta de mariscos.", gps: "/gps 11", req: "Nivel 1+ (Sin requisitos)" },
    { id: 12, name: "Central de Camioneros", category: "trabajos", x: 75, y: 72, icon: "🚛", color: "#ffaa00", desc: "Rutas de fletes y transporte de mercadería.", gps: "/gps 12", req: "Licencia de Camiones" },
    { id: 13, name: "Aeropuerto Internacional LS (LSX)", category: "interes", x: 50, y: 82, icon: "✈️", color: "#00f3ff", desc: "Vuelos a San Fierro y Las Venturas.", gps: "/gps 13", req: "Pasaje aéreo" },
    { id: 14, name: "Mina de Roca Roja", category: "trabajos", x: 28, y: 40, icon: "⛏️", color: "#ff9900", desc: "Extracción de minerales y gemas preciosas.", gps: "/gps 14", req: "Pico de minero" }
  ],

  // Roleplay Rules & Glossaries
  rules: [
    {
      id: "dm",
      title: "Deathmatch (DM)",
      acronym: "DM",
      category: "Básicas",
      desc: "Matar, herir o atacar a otro jugador sin una razón válida o justificación dentro del rol (IC).",
      examples: {
        bad: "Ver a un jugador caminando por la calle y dispararle en la cabeza sin haber cruzado palabra.",
        good: "Tener un conflicto previo de bandas, acordar un ajuste de cuentas o defender tu vida ante un asalto a mano armada con rol previo."
      },
      sanction: "Jail administrativo de 120 minutos + 1 Advertencia (Warn)."
    },
    {
      id: "mg",
      title: "Metagaming (MG)",
      acronym: "MG",
      category: "Básicas",
      desc: "Utilizar información obtenida Fuera de Personaje (OOC, como Discord, streamings o nombres sobre la cabeza) para beneficio de tu personaje Dentro de Rol (IC).",
      examples: {
        bad: "Llamar por su nombre a un extraño porque viste su etiqueta flotante en la pantalla.",
        good: "Presentarte formalmente: 'Hola, me llamo Carlos, ¿cuál es tu nombre?' y recordar su rostro tras la charla."
      },
      sanction: "Jail administrativo de 60 minutos."
    },
    {
      id: "pg",
      title: "Powergaming (PG)",
      acronym: "PG",
      category: "Básicas",
      desc: "Realizar acciones irreales, sobrehumanas o forzar el rol de otro jugador sin darle la oportunidad de responder mediante los comandos /me y /do.",
      examples: {
        bad: "Escribir '/me levanta el camión con una sola mano y lo lanza a 20 metros' o saltar de un quinto piso y salir corriendo sin dolor.",
        good: "Escribir '/me intenta sujetar a Juan por el brazo, ¿sería posible? /do Sería posible'."
      },
      sanction: "Jail administrativo de 90 minutos."
    },
    {
      id: "rk",
      title: "Revenge Kill (RK)",
      acronym: "RK",
      category: "Combate",
      desc: "Regresar al lugar donde tu personaje murió para vengarte de quien te mató, violando la pérdida de memoria del PK (Player Kill).",
      examples: {
        bad: "Morir en un tiroteo en Idlewood, reaparecer en el hospital y correr de inmediato al lugar a disparar a tus atacantes.",
        good: "Aceptar la atención médica, olvidar los sucesos inmediatos al ataque y continuar tu vida sin buscar venganza directa."
      },
      sanction: "Jail de 180 minutos + retirada de armas."
    },
    {
      id: "ck",
      title: "Character Kill (CK)",
      acronym: "CK",
      category: "Avanzadas",
      desc: "La muerte definitiva e irreversible de tu personaje. Requiere autorización previa del staff o acuerdo de facción ilegal.",
      examples: {
        bad: "Forzar a un civil a borrar su cuenta por un asalto menor.",
        good: "Un líder mafioso ejecuta a un traidor tras un juicio de honor aprobado por la administración con rol profundo."
      },
      sanction: "El personaje queda permanentemente inhabilitado (requiere cambio de nombre)."
    },
    {
      id: "cj",
      title: "Car Jacking (CJ)",
      acronym: "CJ",
      category: "Vehículos",
      desc: "Robar un vehículo sacando al conductor de forma automática apretando la tecla 'F/Enter' sin interpretación de rol ni uso de comandos.",
      examples: {
        bad: "Correr hacia una patrulla detenida en el semáforo y apretar 'F' para expulsar al policía y huir.",
        good: "Apuntar con un arma al conductor: '/me abre la puerta con violencia y encañona al sujeto: ¡Bájate o disparo!'."
      },
      sanction: "Jail administrativo de 60 minutos."
    },
    {
      id: "bd",
      title: "Bad Driving (BD)",
      acronym: "BD",
      category: "Vehículos",
      desc: "Conducir de manera errática, chocar coches a propósito, circular a 200 km/h por las veredas o usar vehículos como arietes sin rol.",
      examples: {
        bad: "Usar tu camioneta para embestir a todos los coches estacionados en el banco por diversión.",
        good: "Respetar carriles, interpretar los choques mediante '/me se golpea con el volante' y conducir con sentido común."
      },
      sanction: "Jail administrativo de 45 minutos."
    },
    {
      id: "ba",
      title: "Bug Abuse (BA)",
      acronym: "BA",
      category: "Sanciones Graves",
      desc: "Aprovecharse de errores de código, animaciones cortadas (c-bug) o glitches del juego para obtener ventajas ilegítimas.",
      examples: {
        bad: "Cancelar la animación de disparo de la Deagle con agacharse rápido (C-Bug) en un tiroteo.",
        good: "Disparar con las cadencias reales del servidor y reportar cualquier bug al staff mediante un ticket."
      },
      sanction: "Ban temporal de 7 a 30 días o permanente según gravedad."
    }
  ],

  // Certification Quiz Questions
  quizQuestions: [
    {
      id: 1,
      question: "¿Qué significa el concepto 'Metagaming' (MG) en Xatu Roleplay?",
      options: [
        { id: "a", text: "Matar a alguien sin motivo dentro del juego.", correct: false },
        { id: "b", text: "Usar información OOC (como Discord o nombres flotantes) para beneficiar a tu personaje IC.", correct: true },
        { id: "c", text: "Hacer cosas imposibles que violan las leyes de la física.", correct: false },
        { id: "d", text: "Manejar un coche por las montañas a máxima velocidad.", correct: false }
      ],
      explanation: "El Metagaming consiste en trasladar datos fuera de personaje al entorno de rol."
    },
    {
      id: 2,
      question: "Si un jugador te apunta con un arma pesada en un callejón solitario, ¿cuál es la acción correcta?",
      options: [
        { id: "a", text: "Sacar rápidamente tu arma y dispararle sin temer a la muerte.", correct: false },
        { id: "b", text: "Desconectarte del servidor para no perder tus cosas.", correct: false },
        { id: "c", text: "Interpretar el miedo por la vida de tu personaje, levantar las manos y colaborar con el rol.", correct: true },
        { id: "d", text: "Saltar en zigzag con bunnyhop para huir corriendo.", correct: false }
      ],
      explanation: "Siempre se debe valorar la vida del personaje e interpretar el entorno de riesgo."
    },
    {
      id: 3,
      question: "¿Cuál de estos ejemplos representa un caso claro de 'Powergaming' (PG)?",
      options: [
        { id: "a", text: "Chocar a 180 km/h contra un muro de concreto, bajarse del coche y salir corriendo como si nada.", correct: true },
        { id: "b", text: "Llamar a un taxi usando el comando /taxi.", correct: false },
        { id: "c", text: "Comprar un chaleco antibalas en Ammu-Nation.", correct: false },
        { id: "d", text: "Pedirle la hora a un policía en la vía pública.", correct: false }
      ],
      explanation: "Ignorar las heridas físicas graves o realizar actos superhumanos es Powergaming."
    },
    {
      id: 4,
      question: "¿Qué canal debes usar para hablar sobre asuntos de la vida real o pedir ayuda técnica?",
      options: [
        { id: "a", text: "Chat local normal IC (hablar sin comando).", correct: false },
        { id: "b", text: "Chat OOC local con /b o canal de soporte /duda /ticket.", correct: true },
        { id: "c", text: "Gritar con /s en el medio del banco.", correct: false },
        { id: "d", text: "El megáfono de la policía /m.", correct: false }
      ],
      explanation: "Toda conversación fuera de rol debe realizarse por canales OOC como /b o /duda."
    },
    {
      id: 5,
      question: "Si acabas de morir en un tiroteo y apareces en el hospital, ¿puedes regresar a vengarte?",
      options: [
        { id: "a", text: "Sí, de inmediato para recuperar el honor de mi banda.", correct: false },
        { id: "b", text: "No, porque cometerías Revenge Kill (RK) y debes olvidar los hechos de tu muerte (PK).", correct: true },
        { id: "c", text: "Sólo si voy acompañado por 5 amigos armados.", correct: false },
        { id: "d", text: "Sí, siempre que no use chaleco.", correct: false }
      ],
      explanation: "El Revenge Kill está estrictamente prohibido: tras el PK se pierde el recuerdo del agresor."
    }
  ],

  // VIP Shop Packages
  vipPackages: [
    {
      id: "vip_bronce",
      name: "VIP BRONCE",
      tier: "bronze",
      priceUSD: "$4.99",
      priceCoins: 500,
      badge: "🥉",
      color: "#cd7f32",
      popular: false,
      perks: [
        "Multiplicador x1.25 de Experiencia (EXP)",
        "Sueldo Paycheck +15% adicional",
        "Slot adicional de garaje vehicular (+1)",
        "Tag [VIP Bronce] en el foro y PCU",
        "Color de chat personalizable básico",
        "Descuento del 5% en concesionarios"
      ]
    },
    {
      id: "vip_plata",
      name: "VIP PLATA",
      tier: "silver",
      priceUSD: "$9.99",
      priceCoins: 1200,
      badge: "🥈",
      color: "#c0c0c0",
      popular: false,
      perks: [
        "Multiplicador x1.5 de Experiencia (EXP)",
        "Sueldo Paycheck +30% adicional",
        "Slots de garaje vehicular (+2)",
        "Acceso a la Ruleta VIP diaria doble",
        "Comando /cambiarcolor de vehículo gratis",
        "Matrícula personalizada gratuita",
        "Prioridad de entrada al servidor (Cola Nivel 1)"
      ]
    },
    {
      id: "vip_oro",
      name: "VIP ORO",
      tier: "gold",
      priceUSD: "$19.99",
      priceCoins: 2500,
      badge: "🥇",
      color: "#ffd700",
      popular: true,
      perks: [
        "Multiplicador x2.0 de Experiencia (EXP)",
        "Sueldo Paycheck +50% adicional",
        "Slots de garaje vehicular (+4)",
        "Acceso a helicópteros privados",
        "Color de nombre Neón en Discord y PCU",
        "1 Cambio de Nombre (Namechange) gratis",
        "Prioridad Máxima en Cola de Conexión",
        "Acceso exclusivo al Club VIP de Vinewood"
      ]
    },
    {
      id: "vip_diamante",
      name: "VIP DIAMANTE",
      tier: "diamond",
      priceUSD: "$34.99",
      priceCoins: 5000,
      badge: "💎",
      color: "#00f3ff",
      popular: false,
      perks: [
        "Multiplicador x3.0 de Experiencia (EXP)",
        "Sueldo Paycheck +75% adicional",
        "Slots de garaje ilimitados",
        "Skins VIP exclusivas desbloqueadas",
        "Armas con grabado de oro personalizadas",
        "3 Cambios de Nombre (Namechange)",
        "Canal de soporte VIP directo con Administradores",
        "Regalo: Vehículo deportivo Sultan Custom RS"
      ]
    },
    {
      id: "vip_supreme",
      name: "XATU SUPREME",
      tier: "supreme",
      priceUSD: "$59.99",
      priceCoins: 10000,
      badge: "👑",
      color: "#ff007f",
      popular: false,
      perks: [
        "Multiplicador x4.0 de EXP permanente",
        "Sueldo Paycheck x2 (100% de bonificación)",
        "Propiedad y Mansión privada garantizada",
        "Infernus Neón Edición Limitada gratis",
        "Título legendario dorado [SUPREME]",
        "Tiradas de Ruleta Neón ilimitadas x2 premios",
        "Acceso vitalicio a betas de nuevas versiones",
        "Placa de donador supremo en el Salón de la Fama"
      ]
    }
  ],

  // Roulette Prizes
  roulettePrizes: [
    { id: 1, label: "$50,000 IC", type: "cash", value: 50000, color: "#00ff88", icon: "💵", text: "Dinero en Efectivo" },
    { id: 2, label: "250 Xatu Coins", type: "coins", value: 250, color: "#00f3ff", icon: "💎", text: "Monedas VIP" },
    { id: 3, label: "Desert Eagle .50", type: "item", itemId: "item_deagle", color: "#ffaa00", icon: "🔫", text: "Arma Rara" },
    { id: 4, label: "$150,000 IC", type: "cash", value: 150000, color: "#00ff88", icon: "💰", text: "Bono Bancario" },
    { id: 5, label: "VIP Bronce (7 Días)", type: "vip", tier: "Bronce", days: 7, color: "#cd7f32", icon: "🥉", text: "Membresía VIP" },
    { id: 6, label: "Kit Táctico Kevlar", type: "item", itemId: "item_kevlar", color: "#9d00ff", icon: "🛡️", text: "Blindaje Pesado" },
    { id: 7, label: "$500,000 IC", type: "cash", value: 500000, color: "#ff007f", icon: "💎", text: "Gran Premio en Efectivo" },
    { id: 8, label: "VIP Diamante (3 Días)", type: "vip", tier: "Diamante", days: 3, color: "#00f3ff", icon: "👑", text: "Rango Legendario" }
  ],

  // Default Demo Accounts
  demoAccounts: [
    {
      username: "Marcos_Escobar",
      password: "password123",
      email: "marcos@xaturp.com",
      role: "admin",
      level: 48,
      hours: 1420,
      cash: 16500000,
      bank: 32000000,
      coins: 8500,
      vip: "Supreme",
      vipExpire: "Permanente",
      skinId: 280,
      skinName: "Comisario LSPD",
      gender: "Masculino",
      age: 36,
      origin: "Los Santos",
      faction: "Los Santos Police Department",
      factionRank: "Comisario General (Líder)",
      job: "Oficial de Seguridad Pública",
      health: 100,
      armour: 100,
      hunger: 85,
      paycheckTimer: 24,
      inventory: [
        { id: "item_phone", name: "Smartphone CyberXatu", icon: "📱", count: 1, rarity: "rare" },
        { id: "item_dni", name: "Documento de Identidad (DNI)", icon: "🪪", count: 1, rarity: "common" },
        { id: "item_gun_license", name: "Licencia de Armas Clase II", icon: "📜", count: 1, rarity: "epic" },
        { id: "item_deagle", name: "Desert Eagle .50 Gold", icon: "🔫", count: 1, rarity: "legendary" },
        { id: "item_m4", name: "Carabina M4A1 Neon", icon: "💥", count: 1, rarity: "epic" },
        { id: "item_kevlar", name: "Chaleco Táctico Pesado", icon: "🛡️", count: 2, rarity: "epic" },
        { id: "item_radio", name: "Radiofrecuencia Encriptada", icon: "📻", count: 1, rarity: "rare" }
      ],
      vehicles: [
        { id: 411, name: "Infernus Neon-X", plate: "XATU-001", color: "#00f3ff", health: 100, locked: true, engine: false, location: "Garaje Pershing Square" },
        { id: 560, name: "Sultan Custom RS", plate: "POLICE-99", color: "#0088ff", health: 95, locked: true, engine: false, location: "Comisaría Central LSPD" }
      ],
      properties: [
        { name: "Mansión Vinewood Hills #12", type: "Mansión", address: "Vinewood Hills 402", rent: 0, balance: 450000 }
      ],
      penalties: [
        { date: "2026-08-15", admin: "Sistema Anti-Cheat", reason: "Falso Positivo Verificado", status: "Anulado" }
      ]
    },
    {
      username: "Dante_Vance",
      password: "password123",
      email: "dante@xaturp.com",
      role: "vip_player",
      level: 44,
      hours: 1280,
      cash: 8500000,
      bank: 24000000,
      coins: 4200,
      vip: "Diamante",
      vipExpire: "2026-12-31",
      skinId: 295,
      skinName: "Don Salvatore / Mafia",
      gender: "Masculino",
      age: 42,
      origin: "Las Venturas",
      faction: "Cartel del Sol",
      factionRank: "Sub-Líder de Operaciones",
      job: "Empresario Nocturno",
      health: 100,
      armour: 80,
      hunger: 92,
      paycheckTimer: 45,
      inventory: [
        { id: "item_phone", name: "Smartphone CyberXatu", icon: "📱", count: 1, rarity: "rare" },
        { id: "item_dni", name: "Documento de Identidad (DNI)", icon: "🪪", count: 1, rarity: "common" },
        { id: "item_deagle", name: "Desert Eagle .50 Gold", icon: "🔫", count: 1, rarity: "legendary" },
        { id: "item_lockpick", name: "Juego de Ganzúas Pro", icon: "🗝️", count: 5, rarity: "rare" }
      ],
      vehicles: [
        { id: 541, name: "Bullet GT Edition", plate: "CARTEL-7", color: "#ff0055", health: 100, locked: true, engine: false, location: "Mansión Vinewood" }
      ],
      properties: [
        { name: "Club Nocturno The Neon Palace", type: "Negocio", address: "Rodeo Drive 10", rent: 0, balance: 1200000 }
      ],
      penalties: []
    },
    {
      username: "Tommy_Vercetti",
      password: "password123",
      email: "tommy@xaturp.com",
      role: "player",
      level: 22,
      hours: 340,
      cash: 180000,
      bank: 620000,
      coins: 850,
      vip: "Oro",
      vipExpire: "2026-09-30",
      skinId: 104,
      skinName: "Gángster Ballas",
      gender: "Masculino",
      age: 24,
      origin: "Los Santos",
      faction: "Front Yard Ballas",
      factionRank: "Soldado de Barrio",
      job: "Mecánico de Barrio",
      health: 85,
      armour: 50,
      hunger: 60,
      paycheckTimer: 12,
      inventory: [
        { id: "item_phone", name: "Smartphone CyberXatu", icon: "📱", count: 1, rarity: "rare" },
        { id: "item_dni", name: "Documento de Identidad (DNI)", icon: "🪪", count: 1, rarity: "common" },
        { id: "item_repairkit", name: "Kit de Reparación Rápida", icon: "🧰", count: 2, rarity: "common" }
      ],
      vehicles: [
        { id: 562, name: "Elegy Drift King", plate: "BALLA-23", color: "#bf00ff", health: 88, locked: true, engine: false, location: "Idlewood Motel" }
      ],
      properties: [],
      penalties: [
        { date: "2026-07-20", admin: "Carlos_Staff", reason: "Mal uso de /b en rol público", status: "Cumplido (30m)" }
      ]
    },
    {
      username: "Lucas_Gomez",
      password: "password123",
      email: "lucas@xaturp.com",
      role: "player",
      level: 3,
      hours: 15,
      cash: 4500,
      bank: 12000,
      coins: 100,
      vip: "Ninguno",
      vipExpire: "N/A",
      skinId: 150,
      skinName: "Civil Urbano",
      gender: "Masculino",
      age: 21,
      origin: "San Fierro",
      faction: "Civil / Sin Facción",
      factionRank: "N/A",
      job: "Basurero Municipal",
      health: 100,
      armour: 0,
      hunger: 75,
      paycheckTimer: 52,
      inventory: [
        { id: "item_phone", name: "Smartphone CyberXatu", icon: "📱", count: 1, rarity: "rare" },
        { id: "item_dni", name: "Documento de Identidad (DNI)", icon: "🪪", count: 1, rarity: "common" },
        { id: "item_medkit", name: "Botiquín de Primeros Auxilios", icon: "🩹", count: 1, rarity: "common" }
      ],
      vehicles: [],
      properties: [],
      penalties: []
    }
  ],

  // Server Changelogs
  changelogs: [
    {
      version: "v4.8.5 - Neon Synthwave Update",
      date: "Agosto 2026",
      tag: "MAJOR UPDATE",
      color: "#00f3ff",
      highlights: [
        "Nuevo sistema de Neones y Tuning Dinámico en Los Santos Customs.",
        "Renovación completa del Panel de Control de Usuario (PCU) con inventario interactivo.",
        "Sistema de Ruleta Neón diaria con premios en efectivo y Xatu Coins.",
        "Mapa interactivo con radar en tiempo real de facciones y empleos.",
        "Optimización de FPS en el cliente SA-MP 0.3.7 y sistema anti-lag."
      ],
      likes: 184
    },
    {
      version: "v4.7.0 - Economy & Heists Overhaul",
      date: "Julio 2026",
      tag: "ECONOMY",
      color: "#ff007f",
      highlights: [
        "Robo al Banco Central de Los Santos rediseñado con alarmas y mini-juegos de hackeo.",
        "Reajuste de precios de vehículos deportivos y balance de salarios en empleos legales.",
        "Nueva facción clandestina Cartel del Sol con sistema de contrabando marítimo.",
        "Sistema de empresas y cobro automático de rentas inmobiliarias."
      ],
      likes: 142
    },
    {
      version: "v4.6.2 - Police & Medical Tactical Update",
      date: "Junio 2026",
      tag: "FACTIONS",
      color: "#00ff88",
      highlights: [
        "Nuevas patrullas con radar de velocidad automático y comando /m (megáfono).",
        "Sistema de triage médico avanzado con botiquines y reanimación RCP.",
        "Cárceles federales con trabajos comunitarios para reducción de pena.",
        "Mejora en las licencias de armas con examen teórico y práctico."
      ],
      likes: 98
    }
  ],

  // Support Tickets Initial Mock
  tickets: [
    {
      id: "TICK-8402",
      subject: "Duda sobre postulación a LSPD",
      category: "Dudas",
      status: "Respondido",
      author: "Tommy_Vercetti",
      date: "2026-08-30 19:40",
      messages: [
        { sender: "Tommy_Vercetti", time: "19:40", text: "Buenas tardes staff, quería saber cada cuánto abren las convocatorias para la academia policial.", isStaff: false },
        { sender: "Admin_Marcos", time: "19:55", text: "Hola Tommy. Las convocatorias se abren todos los lunes y viernes a través de la sección de Facciones de esta misma web. ¡Mucha suerte!", isStaff: true }
      ]
    },
    {
      id: "TICK-8395",
      subject: "Problema con la matrícula de mi Sultan",
      category: "Bug / Error",
      status: "En Revisión",
      author: "Dante_Vance",
      date: "2026-08-29 22:15",
      messages: [
        { sender: "Dante_Vance", time: "22:15", text: "Al reiniciar el servidor mi placa personalizada figuraba con formato estándar en vez de CARTEL-7.", isStaff: false },
        { sender: "Dev_Rodrigo", time: "22:30", text: "Estamos revisando el log de la base de datos de MySQL para restaurar la clave.", isStaff: true }
      ]
    }
  ]
};
