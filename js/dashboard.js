/**
 * dashboard.js
 *
 * Runs on dashboard.html.
 * - Requires authentication (redirects to index.html if not signed in)
 * - Loads user progress from Firestore
 * - Renders the trail map with lesson cards and status markers
 */

'use strict';

// ---- Auth guard ----
requireAuth(function (user) {
  initDashboard(user);
});

// ---- Sign out ----
document.getElementById('signOutBtn').addEventListener('click', signOutUser);

// ---- Main init ----

function initDashboard(user) {
  // Set welcome heading
  const displayName = user.displayName || 'Camper';
  document.getElementById('userDisplayName').textContent = displayName;
  document.getElementById('welcomeHeading').textContent  = 'Welcome back, ' + displayName;
  document.title = 'Trail — Code Camp';

  // Load progress + badges in parallel then render
  Promise.all([loadUserProgress(user.uid), loadUserBadges(user.uid)])
    .then(function (results) {
      renderTrail(results[0]);
      renderBadgeCase(results[1]);
    })
    .catch(function (err) {
      console.error('Failed to load data:', err);
      renderTrail({});
      renderBadgeCase({});
    });
}

// ---- Load progress ----

/**
 * Fetch the user's completed lesson IDs from Firestore.
 * Returns a plain object: { 'lesson-01': true, 'lesson-03': true, ... }
 */
function loadUserProgress(uid) {
  return db
    .collection('users')
    .doc(uid)
    .collection('progress')
    .get()
    .then(function (snapshot) {
      var progress = {};
      snapshot.forEach(function (doc) {
        if (doc.data().completed) {
          progress[doc.id] = true;
        }
      });
      return progress;
    });
}

// ---- Render trail ----

function renderTrail(progress) {
  const container = document.getElementById('trailContainer');
  container.innerHTML = '';

  // Group lessons by module
  const moduleMap = {};
  MODULES.forEach(function (mod) {
    moduleMap[mod.id] = { meta: mod, lessons: [] };
  });

  LESSONS.forEach(function (lesson) {
    const key = 'module-0' + lesson.module;
    if (moduleMap[key]) {
      moduleMap[key].lessons.push(lesson);
    }
  });

  let totalLessons    = 0;
  let completedCount  = 0;
  let firstAvailableFound = false;

  // Build HTML
  Object.values(moduleMap).forEach(function (group) {
    if (!group.lessons.length) return;

    const moduleEl = document.createElement('div');
    moduleEl.className = 'module-group';

    // Module label
    const labelEl = document.createElement('div');
    labelEl.className   = 'module-label';
    labelEl.textContent = group.meta.title;
    moduleEl.appendChild(labelEl);

    // Trail
    const trailEl = document.createElement('div');
    trailEl.className = 'trail';

    group.lessons.forEach(function (lesson, index) {
      totalLessons++;
      const isCompleted = !!progress[lesson.id];
      if (isCompleted) completedCount++;

      // Determine status
      let status;
      if (isCompleted) {
        status = 'completed';
      } else if (!lesson.locked || isCompleted || isPreviousCompleted(lesson, progress)) {
        if (!firstAvailableFound) {
          firstAvailableFound = true;
        }
        status = 'available';
      } else {
        status = 'locked';
      }

      const side = index % 2 === 0 ? 'left' : 'right';
      const nodeEl = buildTrailNode(lesson, status, side, progress);
      trailEl.appendChild(nodeEl);
    });

    moduleEl.appendChild(trailEl);
    container.appendChild(moduleEl);
  });

  // Update progress bar
  updateProgressBar(completedCount, totalLessons);
}

/**
 * Determine if the lesson immediately before this one is completed.
 * This unlocks the next lesson in sequence.
 */
function isPreviousCompleted(lesson, progress) {
  const idx = LESSONS.findIndex(function (l) { return l.id === lesson.id; });
  if (idx === 0) return true; // first lesson is always available
  const prev = LESSONS[idx - 1];
  return prev ? !!progress[prev.id] : false;
}

/**
 * Build a single trail node (marker + card + spacer).
 */
function buildTrailNode(lesson, status, side, progress) {
  const node = document.createElement('div');
  node.className = 'trail-node';
  node.dataset.status = status;
  node.dataset.side   = side;

  // Marker
  const markerWrap = document.createElement('div');
  markerWrap.className = 'trail-marker-wrap';
  const marker = document.createElement('div');
  marker.className = 'trail-marker';
  const markerImg = document.createElement('img');
  markerImg.alt = '';
  if (status === 'completed') {
    markerImg.src = 'images/Campfire.webp';
  } else if (status === 'available') {
    markerImg.src = 'images/TallTent.webp';
  } else {
    markerImg.src = 'images/Bedroll.webp';
  }
  marker.appendChild(markerImg);
  markerWrap.appendChild(marker);

  // Card
  const cardWrap = document.createElement('div');
  cardWrap.className = 'trail-card-wrap';

  const lessonNumber = LESSONS.findIndex(function (l) { return l.id === lesson.id; }) + 1;

  if (status !== 'locked') {
    const link = document.createElement('a');
    link.className = 'lesson-card';
    link.href      = 'lesson.html?id=' + lesson.id;
    link.innerHTML = buildCardInner(lesson, status, lessonNumber);
    cardWrap.appendChild(link);
  } else {
    const div = document.createElement('div');
    div.className = 'lesson-card';
    div.innerHTML = buildCardInner(lesson, status, lessonNumber);
    cardWrap.appendChild(div);
  }

  // Spacer
  const spacer = document.createElement('div');
  spacer.className = 'trail-node-spacer';

  node.appendChild(markerWrap);
  node.appendChild(cardWrap);
  node.appendChild(spacer);

  return node;
}

function buildCardInner(lesson, status, lessonNumber) {
  const statusLabel = status === 'completed' ? 'Completed'
                    : status === 'available'  ? 'Ready'
                    : 'Locked';
  const statusClass = 'status-' + status;

  return `
    <div class="lesson-card-number">Lesson ${lessonNumber}</div>
    <div class="lesson-card-title">${escapeHtml(lesson.title)}</div>
    <p class="lesson-card-desc">${escapeHtml(lesson.subtitle)}</p>
    <span class="lesson-card-status ${statusClass}">${statusLabel}</span>
  `;
}

// ---- Progress bar ----

function updateProgressBar(completed, total) {
  const pct   = total > 0 ? Math.round((completed / total) * 100) : 0;
  const fill  = document.getElementById('progressFill');
  const count = document.getElementById('progressCount');
  const bar   = document.getElementById('progressBarWrapper');

  fill.style.width = pct + '%';
  bar.setAttribute('aria-valuenow', pct);
  count.textContent = completed + ' of ' + total + ' lessons';
}

// ---- Badge Case ----

/**
 * Render the badge case on the dashboard.
 * Shows earned badges in colour, locked known badges in greyscale,
 * and fills any remaining slots to a minimum of 6 with empty placeholders.
 * @param {object} earned — { badgeId: true }
 */
function renderBadgeCase(earned) {
  var container = document.getElementById('badgeCase');
  var html = '';

  BADGES.forEach(function (badge) {
    if (earned[badge.id]) {
      html += '<div class="badge-slot badge-slot-earned" title="' + badge.name + '">' +
        '<img src="' + badge.image + '" alt="' + badge.name + '" class="badge-img">' +
        '<div class="badge-slot-name">' + badge.name + '</div>' +
        '</div>';
    } else {
      html += '<div class="badge-slot badge-slot-locked" title="' + badge.desc + '">' +
        '<img src="' + badge.image + '" alt="" class="badge-img badge-img-locked">' +
        '<div class="badge-slot-name badge-slot-name-locked">' + badge.name + '</div>' +
        '</div>';
    }
  });

  container.innerHTML = html;
}

// ---- Utility ----

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
