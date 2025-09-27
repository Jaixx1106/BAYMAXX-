// ---------------- Simulación de base de datos ----------------

// "Tabla" de usuarios
let usuarios = [
  { id: 1, nombre: "Juan Pérez", edad: 25 },
  { id: 2, nombre: "Ana López", edad: 30 }
];

// "Tabla" de síntomas
let sintomas = [
  { id: 1, nombre: "fiebre", descripcion: "Temperatura alta" },
  { id: 2, nombre: "dolor de cabeza", descripcion: "Malestar en la cabeza" },
  { id: 3, nombre: "tos", descripcion: "Tos frecuente" },
  { id: 4, nombre: "dolor_garganta", descripcion: "Molestia al tragar" },
  { id: 5, nombre: "dificultad_respirar", descripcion: "Problemas para respirar" },
  { id: 6, nombre: "vómito", descripcion: "Expulsión de contenido estomacal" }
];

// "Tabla" de consultas
let consultas = []; // Aquí se irán guardando las consultas del usuario

// ---------------- Funciones para simular la base de datos ----------------

// Guardar una consulta
function guardarConsulta(usuarioId, sintomasSeleccionados) {
  sintomasSeleccionados.forEach(s => {
    let sintoma = sintomas.find(item => item.nombre === s);
    if (sintoma) {
      consultas.push({
        id: consultas.length + 1,
        usuario_id: usuarioId,
        sintoma_id: sintoma.id,
        fecha: new Date().toISOString().split("T")[0]
      });
    }
  });
}

// Obtener consultas de un usuario
function obtenerConsultasUsuario(usuarioId) {
  return consultas
    .filter(c => c.usuario_id === usuarioId)
    .map(c => {
      let sintoma = sintomas.find(s => s.id === c.sintoma_id);
      return `Consulta sobre: ${sintoma.nombre} (${sintoma.descripcion}) el ${c.fecha}`;
    });
}

// ---------------- Chat simple ----------------

function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  addMessage("user", message);
  input.value = "";

  setTimeout(() => {
    const response = getBotResponse(message);
    addMessage("bot", response);
  }, 600);
}

function addMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const div = document.createElement("div");
  div.classList.add("chat-message");
  div.innerHTML = `<span class="${sender}">${sender === "user" ? "Tú" : "Asistente"}:</span> ${text}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(input) {
  input = input.toLowerCase();

  // <-- Aquí agregas respuestas personalizadas
  if (input.includes("hola")) return "¡Hola! ¿Cómo te sientes hoy?";
  if (input.includes("fiebre")) return "La fiebre puede ser un síntoma de infección. Te recomiendo descansar e hidratarte. Si sube mucho, consulta a un médico.";
  if (input.includes("dolor de cabeza")) return "Un dolor de cabeza leve puede mejorar con descanso y agua. Si es muy fuerte o persistente, busca atención médica.";
  if (input.includes("emergencia")) return "Si es una emergencia, por favor llama al 118 o acude al centro de salud más cercano.";

  return "Lo siento, no entendí tu pregunta. Intenta ser más específico.";
}

// ---------------- Preclasificación de síntomas ----------------

const evaluateBtn = document.getElementById('evaluateBtn');
const evalResult = document.getElementById('evalResult');

evaluateBtn.addEventListener('click', ()=>{
  const checked = Array.from(document.querySelectorAll('input[name="symptom"]:checked')).map(i=>i.value);
  if(checked.length === 0){ 
    evalResult.textContent = 'Marca al menos un síntoma por favor.'; 
    return; 
  }

  // Guardar la consulta para un usuario simulado (usuario id=1)
  guardarConsulta(1, checked);

  // Reglas básicas de recomendación
  const severe = ['dificultad_respirar'];
  const moderate = ['fiebre','tos','dolor_garganta'];

  if(checked.some(s=>severe.includes(s))) {
    evalResult.innerHTML = '<strong>Recomendación:</strong> Señales de alarma detectadas. Busque atención médica inmediatamente.';
    return;
  }

  const score = checked.reduce((acc, s)=> acc + (moderate.includes(s)?1:0), 0);
  if(score >= 2){
    evalResult.innerHTML = '<strong>Recomendación:</strong> Podría tratarse de una infección respiratoria. Reposo, hidratación y si persiste consulte al centro de salud.';
  } else {
    evalResult.innerHTML = '<strong>Recomendación:</strong> Síntomas leves. Vigile la evolución y si empeora acuda a un centro de salud.';
  }
});

// ---------------- Función opcional para mostrar historial ----------------
function mostrarHistorial() {
  const historial = obtenerConsultasUsuario(1); // usuario simulado id=1
  if(historial.length === 0){
    alert("No hay consultas registradas aún.");
    return;
  }
  alert("Historial de consultas:\n\n" + historial.join("\n"));
}
