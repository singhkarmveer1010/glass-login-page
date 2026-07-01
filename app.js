const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const loginBtn = document.getElementById('loginBtn');
const togglePassword = document.getElementById('togglePassword');
const forgotPassword = document.getElementById('forgotPassword');
const appleLogin = document.getElementById('appleLogin');
const facebookLogin = document.getElementById('facebookLogin');
const toast = document.getElementById('toast');

let toastTimer = null;

function showToast(message, type = 'info') {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function clearErrors() {
  emailError.textContent = '';
  passwordError.textContent = '';
  emailInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');
}

function validateForm() {
  clearErrors();
  let valid = true;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email) {
    emailError.textContent = 'Email is required';
    emailInput.classList.add('invalid');
    valid = false;
  } else if (!validateEmail(email)) {
    emailError.textContent = 'Enter a valid email address';
    emailInput.classList.add('invalid');
    valid = false;
  }

  if (!password) {
    passwordError.textContent = 'Password is required';
    passwordInput.classList.add('invalid');
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters';
    passwordInput.classList.add('invalid');
    valid = false;
  }

  return valid;
}

togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.querySelector('.icon-lock').hidden = isPassword;
  togglePassword.querySelector('.icon-eye').hidden = !isPassword;
  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

emailInput.addEventListener('input', () => {
  emailInput.classList.remove('invalid');
  emailError.textContent = '';
});

passwordInput.addEventListener('input', () => {
  passwordInput.classList.remove('invalid');
  passwordError.textContent = '';
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  loginBtn.disabled = true;
  loginBtn.textContent = 'Logging in…';

  await new Promise((resolve) => setTimeout(resolve, 1200));

  const email = emailInput.value.trim();
  showToast(`Welcome back! Logged in as ${email}`, 'success');

  loginBtn.disabled = false;
  loginBtn.textContent = 'Login';
});

forgotPassword.addEventListener('click', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (email && validateEmail(email)) {
    showToast(`Password reset link sent to ${email}`, 'info');
  } else {
    showToast('Enter your email above to receive a reset link', 'info');
  }
});

appleLogin.addEventListener('click', () => {
  showToast('Apple Sign-In would open here in production', 'info');
});

facebookLogin.addEventListener('click', () => {
  showToast('Facebook Login would open here in production', 'info');
});
