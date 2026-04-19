/**
 * index.js
 *
 * Landing page logic: auth modal, form submissions, panel switching.
 * Runs only on index.html.
 */

'use strict';

// ---- Auth guard: redirect logged-in users to dashboard ----
requireGuest();

// ---- Element references ----
const authModal      = document.getElementById('authModal');
const loginPanel     = document.getElementById('loginPanel');
const signupPanel    = document.getElementById('signupPanel');
const closeModalBtn  = document.getElementById('closeModal');

const showLoginBtn   = document.getElementById('showLoginBtn');
const showSignupBtn  = document.getElementById('showSignupBtn');
const heroSignupBtn  = document.getElementById('heroSignupBtn');
const heroLoginBtn   = document.getElementById('heroLoginBtn');

const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin  = document.getElementById('switchToLogin');

const loginForm      = document.getElementById('loginForm');
const signupForm     = document.getElementById('signupForm');
const loginError     = document.getElementById('loginError');
const signupError    = document.getElementById('signupError');

const loginSubmitBtn  = document.getElementById('loginSubmitBtn');
const signupSubmitBtn = document.getElementById('signupSubmitBtn');

// ---- Modal helpers ----

function openModal(panel) {
  loginError.textContent  = '';
  signupError.textContent = '';

  if (panel === 'login') {
    loginPanel.classList.remove('hidden');
    signupPanel.classList.add('hidden');
  } else {
    signupPanel.classList.remove('hidden');
    loginPanel.classList.add('hidden');
  }
  authModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  authModal.classList.remove('active');
  document.body.style.overflow = '';
  loginForm.reset();
  signupForm.reset();
  loginError.textContent  = '';
  signupError.textContent = '';
}

// ---- Open / close listeners ----

showLoginBtn.addEventListener('click', function () { openModal('login'); });
heroLoginBtn.addEventListener('click', function () { openModal('login'); });

showSignupBtn.addEventListener('click', function () { openModal('signup'); });
heroSignupBtn.addEventListener('click', function () { openModal('signup'); });

closeModalBtn.addEventListener('click', closeModal);

// Close when clicking the overlay background
authModal.addEventListener('click', function (e) {
  if (e.target === authModal) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && authModal.classList.contains('active')) closeModal();
});

// Switch between panels
switchToSignup.addEventListener('click', function () { openModal('signup'); });
switchToLogin.addEventListener('click',  function () { openModal('login'); });

// ---- Login form ----

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  loginError.textContent = '';

  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  loginSubmitBtn.disabled    = true;
  loginSubmitBtn.textContent = 'Signing in...';

  signInUser(email, password)
    .then(function () {
      window.location.href = 'dashboard.html';
    })
    .catch(function (err) {
      loginError.textContent     = getAuthErrorMessage(err.code);
      loginSubmitBtn.disabled    = false;
      loginSubmitBtn.textContent = 'Sign In';
    });
});

// ---- Sign-up form ----

signupForm.addEventListener('submit', function (e) {
  e.preventDefault();
  signupError.textContent = '';

  const name     = document.getElementById('signupName').value.trim();
  const email    = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;

  if (!name) {
    signupError.textContent = 'Please enter a trail name.';
    return;
  }

  signupSubmitBtn.disabled    = true;
  signupSubmitBtn.textContent = 'Setting up camp...';

  createAccount(email, password, name)
    .then(function () {
      window.location.href = 'dashboard.html';
    })
    .catch(function (err) {
      signupError.textContent     = getAuthErrorMessage(err.code);
      signupSubmitBtn.disabled    = false;
      signupSubmitBtn.textContent = 'Join Camp';
    });
});
