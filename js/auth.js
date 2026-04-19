/**
 * auth.js
 *
 * Shared authentication utilities used across all pages.
 * - requireAuth()   : Redirect to index.html if not signed in.
 * - requireGuest()  : Redirect to dashboard.html if already signed in.
 * - signOutUser()   : Sign the current user out.
 * - getCurrentUser(): Returns the current Firebase user (or null).
 */

'use strict';

/**
 * Redirect to index.html if the user is not authenticated.
 * Call this at the top of any protected page (dashboard, lesson).
 * Runs callback(user) once auth state is confirmed.
 */
function requireAuth(callback) {
  auth.onAuthStateChanged(function (user) {
    if (!user) {
      window.location.href = 'index.html';
    } else {
      if (typeof callback === 'function') callback(user);
    }
  });
}

/**
 * Redirect to dashboard.html if the user is already signed in.
 * Call this on the landing page so logged-in users skip straight to their trail.
 */
function requireGuest(callback) {
  auth.onAuthStateChanged(function (user) {
    if (user) {
      window.location.href = 'dashboard.html';
    } else {
      if (typeof callback === 'function') callback();
    }
  });
}

/**
 * Sign the current user out and redirect to the landing page.
 */
function signOutUser() {
  auth.signOut().then(function () {
    window.location.href = 'index.html';
  });
}

/**
 * Create a new user account and Firestore profile document.
 * Returns a Promise that resolves on success or rejects with a Firebase error.
 */
function createAccount(email, password, displayName) {
  return auth
    .createUserWithEmailAndPassword(email, password)
    .then(function (cred) {
      // Update the Firebase Auth display name
      return cred.user
        .updateProfile({ displayName: displayName })
        .then(function () {
          // Create the user document in Firestore
          return db.collection('users').doc(cred.user.uid).set({
            displayName: displayName,
            email:       email,
            joinedAt:    firebase.firestore.FieldValue.serverTimestamp()
          });
        });
    });
}

/**
 * Sign an existing user in with email and password.
 * Returns the Firebase auth Promise.
 */
function signInUser(email, password) {
  return auth.signInWithEmailAndPassword(email, password);
}

/**
 * Returns a human-readable error message for a Firebase Auth error code.
 */
function getAuthErrorMessage(code) {
  const messages = {
    'auth/invalid-email':          'That email address doesn\'t look right.',
    'auth/user-not-found':         'No account found with that email.',
    'auth/wrong-password':         'Incorrect password. Try again.',
    'auth/email-already-in-use':   'An account with that email already exists.',
    'auth/weak-password':          'Password must be at least 6 characters.',
    'auth/too-many-requests':      'Too many attempts. Please try again later.',
    'auth/network-request-failed': 'Network error. Check your connection.'
  };
  return messages[code] || 'Something went wrong. Please try again.';
}
