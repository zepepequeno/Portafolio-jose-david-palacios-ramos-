// ==========================================
// 1. REGLAS CONFIGURABLES (Cambios en vivo)
// ==========================================
const ESCALA_PUNTOS = [0, 15, 30, 40]; // Secuencia de puntos por game
const GAMES_PARA_SET = 6; // Games necesarios para ganar un set
const DIFERENCIA_GAMES = 2; // Ventaja mínima de games para cerrar set
const SETS_PARA_GANAR = 2; // Sets necesarios para ganar el partido
const USAR_VENTAJA = true; // true = Deuce/Ventaja; false = Punto de oro

// ==========================================
// 2. ESTADO DEL PARTIDO
// ==========================================
let partidoTerminado = false;

let jugador1 = crearJugador("Jugador 1");
let jugador2 = crearJugador("Jugador 2");

function crearJugador(nombreInicial) {
  return {
    nombre: nombreInicial,
    indicePunto: 0, // 0 -> 0, 1 -> 15, 2 -> 30, 3 -> 40
    games: 0,
    sets: 0,
    ventaja: false,
  };
}

// ==========================================
// 3. REFERENCIAS AL DOM
// ==========================================
const inputJ1 = document.getElementById("input-j1");
const inputJ2 = document.getElementById("input-j2");
const btnNombres = document.getElementById("btn-nombres");

const nombreJ1El = document.getElementById("nombre-j1");
const nombreJ2El = document.getElementById("nombre-j2");
const setsJ1El = document.getElementById("sets-j1");
const setsJ2El = document.getElementById("sets-j2");
const gamesJ1El = document.getElementById("games-j1");
const gamesJ2El = document.getElementById("games-j2");
const puntosJ1El = document.getElementById("puntos-j1");
const puntosJ2El = document.getElementById("puntos-j2");

const btnPuntoJ1 = document.getElementById("btn-punto-j1");
const btnPuntoJ2 = document.getElementById("btn-punto-j2");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensajeEstadoEl = document.getElementById("mensaje-estado");

// ==========================================
// 4. LÓGICA DE PUNTOS, GAMES Y SETS
// ==========================================
function anotarPunto(jugador, oponente) {
  if (partidoTerminado) return; // Bloquea puntos si el partido ya cerró

  const enDeuce = jugador.indicePunto === 3 && oponente.indicePunto === 3;

  if (enDeuce) {
    if (!USAR_VENTAJA) {
      ganarGame(jugador, oponente);
      actualizarPantalla();
      return;
    }

    if (jugador.ventaja) {
      ganarGame(jugador, oponente); // Segunda ventaja seguida gana el game
    } else if (oponente.ventaja) {
      oponente.ventaja = false; // Quita ventaja rival y vuelve a Deuce
      actualizarMensaje("Deuce (40 - 40)");
    } else {
      jugador.ventaja = true; // Toma ventaja en Deuce
      actualizarMensaje(`Ventaja para ${jugador.nombre}`);
    }

    actualizarPantalla();
    return;
  }

  // Si está en 40 y el rival tiene menos de 40, gana el game
  if (jugador.indicePunto === 3 && oponente.indicePunto < 3) {
    ganarGame(jugador, oponente);
    actualizarPantalla();
    return;
  }

  // Avanza en la escala normal (0 -> 15 -> 30 -> 40)
  jugador.indicePunto++;
  actualizarMensaje(`Punto para ${jugador.nombre}`);
  actualizarPantalla();
}

function ganarGame(ganador, perdedor) {
  ganador.games++;
  ganador.indicePunto = 0;
  perdedor.indicePunto = 0;
  ganador.ventaja = false;
  perdedor.ventaja = false;

  actualizarMensaje(`Game para ${ganador.nombre}`);
  verificarSet(ganador, perdedor);
}

function verificarSet(ganador, perdedor) {
  const diferencia = ganador.games - perdedor.games;

  if (ganador.games >= GAMES_PARA_SET && diferencia >= DIFERENCIA_GAMES) {
    ganador.sets++;
    ganador.games = 0;
    perdedor.games = 0;

    if (ganador.sets >= SETS_PARA_GANAR) {
      partidoTerminado = true;
      actualizarMensaje(
        `¡Partido ganado por ${ganador.nombre}!`,
        "animate__tada",
      );
    } else {
      actualizarMensaje(
        `¡Set para ${ganador.nombre}! (Sets: ${ganador.sets})`,
        "animate__tada",
      );
    }
  }
}

function guardarNombres() {
  const nuevoNombre1 = inputJ1.value.trim();
  const nuevoNombre2 = inputJ2.value.trim();

  if (nuevoNombre1 !== "") jugador1.nombre = nuevoNombre1;
  if (nuevoNombre2 !== "") jugador2.nombre = nuevoNombre2;

  actualizarMensaje("Nombres actualizados");
  actualizarPantalla();
}

function reiniciarPartido() {
  partidoTerminado = false;
  jugador1 = crearJugador(jugador1.nombre);
  jugador2 = crearJugador(jugador2.nombre);
  actualizarMensaje("Partido en curso...");
  actualizarPantalla();
}

// ==========================================
// 5. VISTA Y ANIMACIONES (Animate.css)
// ==========================================
function formatoPuntos(jugador) {
  if (jugador.ventaja) return "AD";
  return ESCALA_PUNTOS[jugador.indicePunto];
}

function animarElemento(elemento, animacion = "animate__rubberBand") {
  elemento.classList.remove("animate__animated", animacion);
  void elemento.offsetWidth; // Fuerza reflujo para repetir la animación
  elemento.classList.add("animate__animated", animacion);
}

function actualizarMensaje(texto, animacion = "animate__tada") {
  mensajeEstadoEl.textContent = texto;
  animarElemento(mensajeEstadoEl, animacion);
}

function actualizarPantalla() {
  nombreJ1El.textContent = jugador1.nombre;
  nombreJ2El.textContent = jugador2.nombre;

  setsJ1El.textContent = jugador1.sets;
  setsJ2El.textContent = jugador2.sets;

  gamesJ1El.textContent = jugador1.games;
  gamesJ2El.textContent = jugador2.games;

  puntosJ1El.textContent = formatoPuntos(jugador1);
  puntosJ2El.textContent = formatoPuntos(jugador2);

  btnPuntoJ1.textContent = `Punto ${jugador1.nombre}`;
  btnPuntoJ2.textContent = `Punto ${jugador2.nombre}`;

  animarElemento(puntosJ1El, "animate__rubberBand");
  animarElemento(puntosJ2El, "animate__rubberBand");
}

// ==========================================
// 6. EVENTOS
// ==========================================
btnNombres.addEventListener("click", guardarNombres);
btnPuntoJ1.addEventListener("click", () => anotarPunto(jugador1, jugador2));
btnPuntoJ2.addEventListener("click", () => anotarPunto(jugador2, jugador1));
btnReiniciar.addEventListener("click", reiniciarPartido);

actualizarPantalla();
