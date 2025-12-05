// auth.js - handles sign in / sign up actions for simple frontend
document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signup-form');
  const signinForm = document.getElementById('signin-form');

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const msg = document.getElementById('message');

      try {
        msg.textContent = 'Creating account...';
        const res = await fetch(`${API_BASE_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Unable to register');
        // store user minimal info
        const user = { id: data.data.user.id, username: data.data.user.username, email: data.data.user.email, token: data.data.token };
        localStorage.setItem('treeUser', JSON.stringify(user));
        msg.textContent = 'Account created — redirecting...';
        setTimeout(() => location.href = 'index.html', 800);
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  }

  if (signinForm) {
    signinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailOrUsername = document.getElementById('emailOrUsername').value.trim();
      const password = document.getElementById('password').value;
      const msg = document.getElementById('message');

      try {
        msg.textContent = 'Signing in...';
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emailOrUsername, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Unable to sign in');
        const user = { id: data.data.user.id, username: data.data.user.username, email: data.data.user.email, token: data.data.token };
        localStorage.setItem('treeUser', JSON.stringify(user));
        msg.textContent = 'Signed in — redirecting...';
        setTimeout(() => location.href = 'index.html', 600);
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  }

  // If already signed in, redirect away from signin/signup pages
  const currentUser = (() => {
    try { return JSON.parse(localStorage.getItem('treeUser')); } catch (e) { return null; }
  })();
  if (currentUser && (signupForm || signinForm)) {
    // already signed in
    const msg = document.getElementById('message');
    if (msg) msg.textContent = 'You are already signed in — redirecting...';
    setTimeout(() => location.href = 'index.html', 600);
  }
});
