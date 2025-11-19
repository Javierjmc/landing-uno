// Scroll suave hacia la sección de contacto
function scrollToContacto() {
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
}

// Acción del formulario (modo demo)
document.getElementById("formContacto").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("¡Gracias! Tu mensaje ha sido enviado (demostración).");
    this.reset();
});
