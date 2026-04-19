/**
 * badges.js
 *
 * Badge registry. All badge definitions live here.
 * Loaded on both dashboard.html and lesson.html (before dashboard.js / lesson.js).
 *
 * Earning rules (enforced in lesson.js):
 *   backpack — awarded when lesson-m1-final is marked complete
 *   lantern  — awarded when the Module 1 Practice Questions quiz is finished
 */

'use strict';

var BADGES = [
  {
    id:    'backpack',
    name:  'Backpack',
    image: 'images/Backpack.webp',
    desc:  'Earned by completing the Module 1 final assignment.'
  },
  {
    id:    'lantern',
    name:  'Lantern',
    image: 'images/Lantern.webp',
    desc:  'Earned by completing the Module 1 Practice Questions.'
  },
  {
    id:    'bear',
    name:  'Bear',
    image: 'images/Bear.webp',
    desc:  'Coming soon.'
  },
  {
    id:    'bedroll',
    name:  'Bedroll',
    image: 'images/Bedroll.webp',
    desc:  'Coming soon.'
  },
  {
    id:    'campfire',
    name:  'Campfire',
    image: 'images/Campfire.webp',
    desc:  'Coming soon.'
  },
  {
    id:    'totem',
    name:  'Totem',
    image: 'images/Totem.webp',
    desc:  'Coming soon.'
  }
];

/**
 * Look up a badge definition by id.
 * @param  {string} id
 * @return {object|null}
 */
function getBadgeById(id) {
  for (var i = 0; i < BADGES.length; i++) {
    if (BADGES[i].id === id) { return BADGES[i]; }
  }
  return null;
}

/**
 * Load the user's earned badges from Firestore.
 * Returns a promise that resolves to { badgeId: true, ... }.
 * @param  {string} uid
 * @return {Promise<object>}
 */
function loadUserBadges(uid) {
  return db
    .collection('users')
    .doc(uid)
    .collection('badges')
    .get()
    .then(function (snapshot) {
      var earned = {};
      snapshot.forEach(function (doc) {
        if (doc.data().earned) { earned[doc.id] = true; }
      });
      return earned;
    });
}

/**
 * Write a badge to Firestore (idempotent).
 * @param  {string} uid
 * @param  {string} badgeId
 * @return {Promise}
 */
function saveBadge(uid, badgeId) {
  return db
    .collection('users')
    .doc(uid)
    .collection('badges')
    .doc(badgeId)
    .set({
      earned:    true,
      earnedAt:  firebase.firestore.FieldValue.serverTimestamp()
    });
}
