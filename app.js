// Respuestas básicas del chatbot simulador
const respuestas = {
    "reinscripcion": "Para reinscribirte necesitas: estar al corriente en pagos, tener todas tus materias acreditadas y realizar el proceso desde el portal escolar.",
    "horarios": "Los horarios se publican oficialmente en el portal institucional una semana antes del inicio de clases.",
    "becas": "Las becas disponibles incluyen beca académica, deportiva y socioeconómica. Las convocatorias se publican cada semestre.",
    "documentos": "Los documentos más solicitados son: constancia de estudios, historial académico y constancia de inscripción.",
    "pagos": "Los pagos se realizan mediante el portal escolar o directamente en cajas autorizadas por la institución.",
};

// Función para enviar mensaje
function sendMessage() {
    const input = document.getElementById("userInput");
    const mensaje = input.value.trim();

    if (mensaje === "") return;

    mostrarMensajeUsuario(mensaje);
    responder(mensaje);

    input.value = "";
}

// Mostrar mensaje del usuario
function mostrarMensajeUsuario(texto) {
    const chat = document.getElementById("chat");
    const div = document.createElement("div");
    div.className = "user-msg";
    div.textContent = texto;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

// Respuesta del bot
function responder(texto) {
    const chat = document.getElementById("chat");
    const div = document.createElement("div");
    div.className = "bot-msg";

    texto = texto.toLowerCase();

    let respuesta = "Lo siento, no entiendo esa pregunta 😔. Intenta con: reinscripción, horarios, becas, documentos o pagos.";

    // Buscar palabras clave
    for (let palabra in respuestas) {
        if (texto.includes(palabra)) {
            respuesta = respuestas[palabra];
            break;
        }
    }

    div.textContent = respuesta;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}
