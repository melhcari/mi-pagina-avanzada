// ======= Botón para cambiar tema =======
const btnTema = document.getElementById('btnTema');
btnTema.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  btnTema.textContent = document.body.classList.contains('dark-mode')
    ? '☀️ Modo Claro'
    : '🌙 Cambiar Tema';
});

// ======= Formulario de contacto =======
const form = document.getElementById('formContacto');
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Evita que se recargue la página
  alert('✅ ¡Gracias por tu mensaje! (Simulación de envío)');
  form.reset();
});
