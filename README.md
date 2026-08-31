# ⚡ XATU ROLEPLAY - Web Oficial & PCU (Neon Synth Edition)

Plataforma web completa para el servidor de San Andreas Multiplayer (SA-MP 0.3.7-R5) **Xatu Roleplay**, desarrollada con HTML5, CSS3 moderno con estética **Cyberpunk Neón**, JavaScript Vanilla modular y servidor Node.js/Express.

---

## 🌟 Características Principales

1. **Estética Neón Cyberpunk / Synthwave**:
   - Paleta de colores neón: Cyan (`#00f3ff`), Hot Magenta (`#ff007f`), Púrpura Eléctrico (`#9d00ff`), Verde Esmeralda (`#00ff88`) y Oro Ámbar (`#ffaa00`).
   - Fondo con perspectiva de rejilla animada y efectos de *Glassmorphism*.
   - Selector de intensidad de resplandor neón (Ultra, Medio, Suave).
   - Superposición de scanlines CRT retro activable.
   - Efecto de inclinación 3D en tarjetas interactivas.

2. **Motor de Sonido Sintetizado (Web Audio API)**:
   - Efectos sonoros integrados sin archivos de audio externos pesados: clics analógicos, alertas de éxito, errores, ruleta mecánica, fanfarrias y caja registradora.
   - Sintonizador de Radio Synthwave procedural con visualizador ecualizador animado.

3. **Sistema de Autenticación & Certificación de Rol**:
   - Validación estricta de nombres SA-MP `Nombre_Apellido`.
   - Asistente de registro en 3 pasos con catálogo visual de Skins SA-MP.
   - **Examen de Certificación de Rol**: Evaluación interactiva de 5 preguntas sobre normativas (DM, MG, PG, RK, Canales IC/OOC).
   - Cambio rápido entre 4 cuentas demo preconfiguradas:
     - 👮 `Marcos_Escobar` (Staff / Comisario LSPD)
     - 🕴️ `Dante_Vance` (VIP Diamante / Cartel del Sol)
     - 🟣 `Tommy_Vercetti` (Pandillero Ballas)
     - 👤 `Lucas_Gomez` (Ciudadano / Nivel 3)

4. **Panel de Control de Usuario (PCU)**:
   - **Ficha de Personaje**: Barras de vida, blindaje kevlar y hambre; nivel, horas, facción y temporizador de Paycheck.
   - **Mochila Táctica (16 Slots)**: Inventario interactivo con objetos por rareza, inspección, uso inmediato, transferencia entre ciudadanos y descarte.
   - **Garaje de Vehículos**: Estado de salud del motor, bloqueo/desbloqueo remoto de puertas, encendido de motor y sincronización GPS.
   - **Banca & ATM**: Depósitos, retiros y transferencias interbancarias directas.
   - **Propiedades & Negocios**: Cobro de ganancias acumuladas en caja fuerte.
   - **Historial de Sanciones**: Expediente administrativo en tiempo real.
   - **Herramientas de Staff** (para Administradores): Emisión de anuncios globales y depuración económica.

5. **Radar GPS & Mapa Interactivo de San Andreas**:
   - Renderizado vectorial de Los Santos, San Fierro y Las Venturas.
   - Barrido de radar animado en tiempo real con anillos de alcance.
   - Marcadores de neón pulsantes filtrables por Facciones, Trabajos, Puntos de Interés y Zonas Ilegales.
   - Copia rápida de comandos GPS para el juego (`/gps [id]`).

6. **Ruleta Neón de la Suerte (Daily Wheel of Fortune)**:
   - Ruleta animada en Canvas HTML5 con física de desaceleración y sonido sincrónico de clavijas.
   - Explosión de confeti y entrega automática de premios al personaje.
   - Temporizador de espera de 24 horas persistente con botón de reinicio sandbox.

7. **Tienda VIP & Microtransacciones**:
   - Paquetes VIP: Bronce, Plata, Oro, Diamante y Xatu Supreme.
   - Recarga de Xatu Coins (XC) y pasarela de simulación de pago directo.
   - Servicios especiales: Cambio de Nombre (Namechange) y Matrícula Personalizada.

8. **Directorio de Facciones**:
   - Cuerpos legales (LSPD, SAMD, Gobierno, LS Customs) y facciones ilegales (Cartel del Sol, Ballas).
   - Formulario interactivo de postulación y envío de currículum IC.

9. **Guía de Normativas & Academia de Rol**:
   - Glosario de términos con buscador en tiempo real y ejemplos de casos correctos e incorrectos.
   - Simulador interactivo de escenarios de rol con retroalimentación instantánea.

10. **Centro de Soporte & Tickets**:
    - Creación de tickets por categorías con conversación por hilos y simulación de respuesta del staff.

---

## 🚀 Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar servidor
node server.js
```

El servidor estará escuchando en `http://0.0.0.0:3000`.
