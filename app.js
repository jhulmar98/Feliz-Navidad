const botonRegalo = document.getElementById("boton-sorpresa");
const modal = document.getElementById("regalo-modal");
const cerrarRegalo = document.getElementById("cerrar-regalo");
const escena = document.getElementById("escena-regalo");
const caja = document.getElementById("caja-regalo");
const estado = document.getElementById("estado-regalo");
const carta = document.getElementById("carta-navidad");
const tituloCarta = document.getElementById("titulo-carta");
const destellos = document.getElementById("destellos");
const celebracion = document.getElementById("celebracion");
const nieve = document.getElementById("nieve");

const movimientoReducido = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let temporizadores = [];
const animaciones = new Set();
let overflowAnterior = "";

function esperar(accion, tiempo) {
  const id = setTimeout(accion, tiempo);
  temporizadores.push(id);
}

function animar(elemento, fotogramas, opciones) {
  if (movimientoReducido.matches) return;

  const animacion = elemento.animate(fotogramas, opciones);
  animaciones.add(animacion);

  animacion.finished
    .catch(() => {})
    .finally(() => animaciones.delete(animacion));

  return animacion;
}

function limpiarEfectos() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];

  animaciones.forEach((animacion) => animacion.cancel());
  animaciones.clear();

  destellos.replaceChildren();
  celebracion.replaceChildren();
}

function crearParticulas(contenedor, simbolos, cantidad, desdeCentro) {
  if (movimientoReducido.matches) return;

  for (let i = 0; i < cantidad; i++) {
    const particula = document.createElement("span");
    particula.textContent = simbolos[
      Math.floor(Math.random() * simbolos.length)
    ];

    Object.assign(particula.style, {
      position: "fixed",
      left: desdeCentro ? "50%" : `${Math.random() * 100}%`,
      top: desdeCentro ? "50%" : "-40px",
      fontSize: `${16 + Math.random() * 20}px`,
      pointerEvents: "none",
      zIndex: "100",
      userSelect: "none"
    });

    contenedor.appendChild(particula);

    const desplazamientoX = (Math.random() - 0.5) * window.innerWidth;
    const desplazamientoY = desdeCentro
      ? (Math.random() - 0.5) * window.innerHeight
      : window.innerHeight + 100;

    const animacion = animar(
      particula,
      [
        { transform: "translate(-50%, -50%) scale(0.5)", opacity: 0 },
        { opacity: 1, offset: 0.15 },
        {
          transform: `translate(${desplazamientoX}px, ${desplazamientoY}px)
                      rotate(${Math.random() * 360}deg) scale(1.2)`,
          opacity: 0
        }
      ],
      {
        duration: 1800 + Math.random() * 1800,
        delay: Math.random() * 400,
        easing: "ease-out"
      }
    );

    if (animacion) {
      animacion.finished
        .catch(() => {})
        .finally(() => particula.remove());
    } else {
      particula.remove();
    }
  }
}

function mostrarCarta() {
  if (!modal.open || !carta.hidden) return;

  escena.hidden = true;
  carta.hidden = false;

  modal.setAttribute("aria-labelledby", "titulo-carta");
  tituloCarta.focus({ preventScroll: true });

  animar(
    carta,
    [
      { opacity: 0, transform: "translateY(24px) scale(0.96)" },
      { opacity: 1, transform: "translateY(0) scale(1)" }
    ],
    { duration: 800, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
  );
}

botonRegalo.addEventListener("click", () => {
  if (modal.open) return;

  limpiarEfectos();

  escena.hidden = false;
  carta.hidden = true;

  caja.classList.remove("abierta");
  estado.textContent = "Un poquito de magia está por comenzar…";
  modal.setAttribute("aria-labelledby", "titulo-regalo");

  overflowAnterior = document.body.style.overflow;
  modal.showModal();
  document.body.style.overflow = "hidden";

  if (movimientoReducido.matches) {
    mostrarCarta();
    return;
  }

  animar(
    caja,
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-6deg)" },
      { transform: "rotate(6deg)" },
      { transform: "rotate(-4deg)" },
      { transform: "rotate(4deg)" },
      { transform: "rotate(0deg)" }
    ],
    { duration: 900, easing: "ease-in-out" }
  );

  esperar(() => {
    estado.textContent = "Hay algo que quiero decirte…";
    caja.classList.add("abierta");

    const tapa = caja.querySelector(".caja-tapa");

    animar(
      tapa,
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: "translateY(-100px) rotate(-15deg)", opacity: 0 }
      ],
      { duration: 700, easing: "ease-out", fill: "forwards" }
    );

    crearParticulas(destellos, ["✨", "⭐", "💛"], 28, true);
  }, 1000);

  esperar(mostrarCarta, 2400);
});

cerrarRegalo.addEventListener("click", () => modal.close());

// Cierra al pulsar fuera del contenido del diálogo.
modal.addEventListener("click", (evento) => {
  if (evento.target !== modal) return;

  const limites = modal.getBoundingClientRect();
  const fuera =
    evento.clientX < limites.left ||
    evento.clientX > limites.right ||
    evento.clientY < limites.top ||
    evento.clientY > limites.bottom;

  if (fuera) modal.close();
});

// También se ejecuta cuando se cierra con Escape.
modal.addEventListener("close", () => {
  limpiarEfectos();
  document.body.style.overflow = overflowAnterior;
  botonRegalo.focus({ preventScroll: true });
});

function crearCopo() {
  if (document.hidden || movimientoReducido.matches) return;

  const copo = document.createElement("span");
  copo.textContent = "❄";
  copo.className = "copo";

  Object.assign(copo.style, {
    position: "fixed",
    top: "-40px",
    left: `${Math.random() * 100}%`,
    fontSize: `${12 + Math.random() * 18}px`,
    color: "#fff",
    opacity: String(0.4 + Math.random() * 0.6),
    pointerEvents: "none"
  });

  nieve.appendChild(copo);

  const animacion = animar(
    copo,
    [
      { transform: "translateY(0) rotate(0deg)" },
      {
        transform: `translate(${Math.random() * 160 - 80}px, ${
          window.innerHeight + 80
        }px) rotate(360deg)`
      }
    ],
    { duration: 5000 + Math.random() * 5000, easing: "linear" }
  );

  if (animacion) {
    animacion.finished
      .catch(() => {})
      .finally(() => copo.remove());
  } else {
    copo.remove();
  }
}

setInterval(crearCopo, 300);

movimientoReducido.addEventListener("change", () => {
  if (!movimientoReducido.matches) return;

  limpiarEfectos();
  nieve.replaceChildren();

  if (modal.open) mostrarCarta();
});
