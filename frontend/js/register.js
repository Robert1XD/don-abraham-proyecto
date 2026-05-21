document.addEventListener('DOMContentLoaded', () => {

  const registerForm =
    document.getElementById('registerForm');

  const nombreInput =
    document.getElementById('nombre');

  const telefonoInput =
    document.getElementById('telefono');

  const edadInput =
    document.getElementById('edad');

  const emailInput =
    document.getElementById('email');

  const passwordInput =
    document.getElementById('password');

  const confirmPasswordInput =
    document.getElementById('confirmPassword');

  if (!registerForm) return;

  registerForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const nombre =
      nombreInput.value.trim();

    const telefono =
      telefonoInput.value.trim();

    const edad =
      edadInput.value.trim();

    const email =
      emailInput.value.trim();

    const password =
      passwordInput.value.trim();

    const confirmPassword =
      confirmPasswordInput.value.trim();

    if (!nombre || !email || !password) {
      showToast('Completa los campos obligatorios', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Las contraseñas no coinciden', 'error');
      return;
    }

    try {

      const data =
        await apiRequest(
          '/auth/register',
          'POST',
          {
            nombre_completo: nombre,
            telefono: telefono,
            edad: edad ? Number(edad) : null,
            email: email,
            password: password
          }
        );

      Auth.setSession(
        data.token,
        data.usuario
      );

      showToast('Cuenta creada correctamente', 'success');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 700);

    } catch (error) {

      console.error(error);
      showToast(error.message, 'error');

    }

  });

});