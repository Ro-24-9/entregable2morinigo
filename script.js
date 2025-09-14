// Preguntas de trivia
const preguntas = [
  {
    pregunta: "¿Cuál es la capital de Argentina?",
    opciones: ["Córdoba", "Buenos Aires", "Rosario"],
    respuesta: "Buenos Aires"
  },
  {
    pregunta: "¿Cuánto es 5 x 3?",
    opciones: ["8", "15", "20"],
    respuesta: "15"
  },
  {
    pregunta: "¿Quién creó JavaScript?",
    opciones: ["Brendan Eich", "Bill Gates", "Elon Musk"],
    respuesta: "Brendan Eich"
  }
];

let puntaje = 0;
let preguntaActual = 0;

// Cargar preguntas en pantalla
function mostrarPregunta() {
  const contenedor = document.getElementById("trivia");
  contenedor.innerHTML = "";

  if (preguntaActual < preguntas.length) {
    const q = preguntas[preguntaActual];
    const titulo = document.createElement("h2");
    titulo.textContent = q.pregunta;
    contenedor.appendChild(titulo);

    q.opciones.forEach(opcion => {
      const boton = document.createElement("button");
      boton.textContent = opcion;
      boton.addEventListener("click", () => verificarRespuesta(opcion));
      contenedor.appendChild(boton);
    });
  } else {
    mostrarResultado();
  }
}

// Verificar respuestas
function verificarRespuesta(opcion) {
  if (opcion === preguntas[preguntaActual].respuesta) {
    puntaje++;
    alert("✅ Correcto!");
  } else {
    alert("❌ Incorrecto.");
  }
  preguntaActual++;
  mostrarPregunta();
}

// Mostrar puntaje final
function mostrarResultado() {
  const contenedor = document.getElementById("resultado");
  contenedor.textContent = `Tu puntaje final es: ${puntaje}/${preguntas.length}`;
  localStorage.setItem("ultimoPuntaje", puntaje);
}

// Iniciar
mostrarPregunta();
