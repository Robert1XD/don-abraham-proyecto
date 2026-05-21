document.addEventListener('DOMContentLoaded', () => {

  const loginForm =
    document.getElementById('loginForm');

  const emailInput =
    document.getElementById('email');

  const passwordInput =
    document.getElementById('password');

  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const email =
      emailInput.value.trim();

    const password =
      passwordInput.value.trim();

    if (!email || !password) {
      showToast('Ingresa tu correo y contraseña', 'error');
      return;
    }

    try {

      const data =
        await apiRequest(
          '/auth/login',
          'POST',
          {
            email: email,
            password: password
          }
        );

      Auth.setSession(
        data.token,
        data.usuario
      );

      showToast('Inicio de sesión correcto', 'success');

      setTimeout(() => {

        if (data.usuario.rol === 'admin') {
          window.location.href = 'admin.html';
        } else {
          window.location.href = 'index.html';
        }

      }, 700);

    } catch (error) {

      console.error(error);
      showToast(error.message, 'error');

    }

  });

});