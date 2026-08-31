const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock Server Live Data
let simulatedPlayersCount = 348;
let simulatedUptimeHours = 284;

// Periodic jitter for realistic live stats
setInterval(() => {
  const delta = Math.floor(Math.random() * 7) - 3; // -3 to +3
  simulatedPlayersCount = Math.max(120, Math.min(490, simulatedPlayersCount + delta));
}, 10000);

// API: Server Status
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    serverName: 'XATU ROLEPLAY ✦ [ES/LA] ✦ ECONOMÍA REAL ✦ NEON SYNTH V4.8',
    ip: 'play.xaturp.com',
    port: 7777,
    fullIp: 'play.xaturp.com:7777',
    sampConnectUri: 'samp://play.xaturp.com:7777',
    playersOnline: simulatedPlayersCount,
    maxPlayers: 500,
    ping: Math.floor(35 + Math.random() * 15),
    version: 'SA-MP 0.3.7-R5',
    gamemode: 'Xatu RP v4.8.5 - Neon LS',
    map: 'San Andreas (Los Santos)',
    discordUrl: 'https://discord.gg/xaturp',
    forumUrl: '#forum',
    uptime: `${simulatedUptimeHours}h 42m`,
    peakToday: 486,
    recordAllTime: 500,
    serverTime: new Date().toLocaleTimeString('es-ES', { timeZone: 'America/Argentina/Buenos_Aires', hour12: false })
  });
});

// API: Top Players Ranking
app.get('/api/rankings', (req, res) => {
  res.json({
    topHours: [
      { rank: 1, name: 'Marcos_Escobar', hours: 1420, level: 48, faction: 'LSPD (Comisario)', skinId: 280, vip: 'Diamante' },
      { rank: 2, name: 'Dante_Vance', hours: 1280, level: 44, faction: 'Cartel de Juárez', skinId: 295, vip: 'Supreme' },
      { rank: 3, name: 'Valeria_Rios', hours: 1195, level: 41, faction: 'SAMD (Directora)', skinId: 274, vip: 'Oro' },
      { rank: 4, name: 'Tommy_Vercetti', hours: 980, level: 38, faction: 'Ballas Gang', skinId: 104, vip: 'Plata' },
      { rank: 5, name: 'Ezekiel_Cross', hours: 890, level: 35, faction: 'Gobierno de LS', skinId: 294, vip: 'Oro' }
    ],
    topWealth: [
      { rank: 1, name: 'Dante_Vance', totalWealth: 48500000, bank: 32000000, cash: 16500000, businessCount: 4, vehiclesCount: 8 },
      { rank: 2, name: 'Marcos_Escobar', totalWealth: 39200000, bank: 28000000, cash: 11200000, businessCount: 3, vehiclesCount: 6 },
      { rank: 3, name: 'Alexander_Volkov', totalWealth: 27400000, bank: 20000000, cash: 7400000, businessCount: 2, vehiclesCount: 5 },
      { rank: 4, name: 'Sofia_Castillo', totalWealth: 19800000, bank: 15000000, cash: 4800000, businessCount: 2, vehiclesCount: 4 },
      { rank: 5, name: 'Lucas_Benitez', totalWealth: 14600000, bank: 11000000, cash: 3600000, businessCount: 1, vehiclesCount: 3 }
    ]
  });
});

// Fallback to index.html for SPA routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[XATU ROLEPLAY] Server running at http://0.0.0.0:${PORT}`);
});
