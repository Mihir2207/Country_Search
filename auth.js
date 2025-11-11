// Simple front-end auth (session only). This is NOT secure for production.
// It’s just to show/hide UI and gate pages if you want to later.

const authBtn = document.getElementById('authBtn');
const logoutBtn = document.getElementById('logoutBtn');

function isLoggedIn(){
  return !!sessionStorage.getItem('we_user');
}

function setupAuthButtons(){
  const logged = isLoggedIn();
  const auth = document.getElementById('authBtn');
  const out = document.getElementById('logoutBtn');
  if (auth) auth.classList.toggle('hidden', logged);
  if (out) out.classList.toggle('hidden', !logged);
  out?.addEventListener('click', () => {
    sessionStorage.removeItem('we_user');
    // Update buttons across pages
    if (auth) auth.classList.remove('hidden');
    if (out) out.classList.add('hidden');
  });

  // Login page wiring
  const form = document.getElementById('loginForm');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const err = document.getElementById('error');

      // Accept any non-empty email & password (demo)
      if (!email || !password) {
        err.textContent = 'Please enter email and password.';
        return;
      }
      // Save minimal session info
      sessionStorage.setItem('we_user', JSON.stringify({ email }));
      location.href = './';
    });
  }
}
