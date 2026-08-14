const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginMessage = document.getElementById('loginMessage');
const togglePasswordButton = document.getElementById('togglePassword');

const validEmail = 'kenangan415@gmail.com';
const validPassword = '415kenangan';

if (sessionStorage.getItem('kenangan415-auth') === 'true') {
  window.location.replace('index.html');
}

if (togglePasswordButton) {
  togglePasswordButton.addEventListener('click', () => {
    const isPasswordHidden = passwordInput.type === 'password';
    passwordInput.type = isPasswordHidden ? 'text' : 'password';
    togglePasswordButton.textContent = isPasswordHidden ? 'Sembunyikan' : 'Lihat';
    togglePasswordButton.setAttribute('aria-label', isPasswordHidden ? 'Sembunyikan password' : 'Lihat password');
    passwordInput.focus();
  });
}

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (email === validEmail && password === validPassword) {
    loginMessage.textContent = 'Berhasil masuk... mengarahkan ke halaman utama...';
    loginMessage.style.color = '#d9fbe8';

    sessionStorage.setItem('kenangan415-auth', 'true');

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  } else {
    loginMessage.textContent = 'Email atau password salah. Coba lagi.';
    loginMessage.style.color = '#ffd8ec';
    passwordInput.value = '';
    passwordInput.focus();
  }
});
