(function () {
  const $ = (sel) => document.querySelector(sel);
  const form = $('#login-form');
  const identity = $('#identity');
  const password = $('#password');
  const showPw = $('#show-password');
  const idErr = $('#identity-error');
  const pwErr = $('#password-error');
  const formErr = $('#form-error');
  const formOk = $('#form-success');
  const loginCard = $('#login-card');
  const dashboard = $('#dashboard');
  const welcome = $('#welcome-text');
  const logout = $('#logout-button');

  const VALID_USERS = new Set(['demo', 'test@example.com']);
  const VALID_PASSWORD = 'Passw0rd!';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function isEmail(v) { return EMAIL_RE.test(v); }

  function validateIdentity() {
    const val = identity.value.trim();
    idErr.textContent = '';
    if (!val) { idErr.textContent = 'Please enter your email or username.'; return false; }
    if (val.length < 3) { idErr.textContent = 'Must be at least 3 characters.'; return false; }
    if (val.includes('@') && !isEmail(val)) { idErr.textContent = 'Please enter a valid email.'; return false; }
    return true;
  }

  function validatePassword() {
    const val = password.value;
    pwErr.textContent = '';
    if (!val) { pwErr.textContent = 'Please enter your password.'; return false; }
    if (val.length < 8) { pwErr.textContent = 'Must be at least 8 characters.'; return false; }
    return true;
  }

  function simulateAuth(id, pw) {
    const idKey = id.toLowerCase();
    const ok = VALID_USERS.has(idKey) && pw === VALID_PASSWORD;
    return new Promise((resolve) => setTimeout(() => resolve(ok), 300));
  }

  showPw.addEventListener('change', () => {
    password.type = showPw.checked ? 'text' : 'password';
  });

  identity.addEventListener('blur', validateIdentity);
  password.addEventListener('blur', validatePassword);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formErr.textContent = '';
    formOk.textContent = '';

    const okId = validateIdentity();
    const okPw = validatePassword();
    if (!okId || !okPw) return;

    const idVal = identity.value.trim();
    const pwVal = password.value;

    const success = await simulateAuth(idVal, pwVal);
    if (success) {
      formOk.textContent = 'Signed in successfully!';
      loginCard.classList.add('hidden');
      dashboard.classList.remove('hidden');
      welcome.textContent = `Welcome, ${idVal}!`;
      identity.value = '';
      password.value = '';
      showPw.checked = false;
      password.type = 'password';
    } else {
      formErr.textContent = 'Invalid credentials. Try demo / Passw0rd! or test@example.com / Passw0rd!';
    }
  });

  logout.addEventListener('click', () => {
    dashboard.classList.add('hidden');
    loginCard.classList.remove('hidden');
    formOk.textContent = '';
    formErr.textContent = '';
  });
})();
