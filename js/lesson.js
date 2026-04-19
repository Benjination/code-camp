/**
 * lesson.js
 *
 * Runs on lesson.html.
 * - Requires authentication
 * - Reads ?id= from URL to determine which lesson to display
 * - Renders lesson content from lessons-data.js
 * - Loads and saves progress to Firestore
 * - Handles prev/next navigation and "Mark Complete"
 * - Renders sidebar lesson list with completion status
 */

'use strict';

// ---- Auth guard ----
requireAuth(function (user) {
  initLesson(user);
});

// ---- Mobile sidebar ----

const sidebarToggle  = document.getElementById('sidebarToggle');
const lessonSidebar  = document.getElementById('lessonSidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

sidebarToggle.addEventListener('click', function () {
  lessonSidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('visible');
});

sidebarOverlay.addEventListener('click', function () {
  lessonSidebar.classList.remove('open');
  sidebarOverlay.classList.remove('visible');
});

// ---- Init ----

function initLesson(user) {
  const params   = new URLSearchParams(window.location.search);
  const lessonId = params.get('id') || LESSONS[0].id;
  const lesson   = getLessonById(lessonId);

  if (!lesson) {
    document.getElementById('lessonContent').innerHTML =
      '<p style="padding:2rem; color: var(--log-mid);">Lesson not found. <a href="dashboard.html">Back to trail.</a></p>';
    return;
  }

  document.title = lesson.title + ' — Code Camp';

  // Load progress then render
  loadUserProgress(user.uid)
    .then(function (progress) {
      renderSidebar(lessonId, progress);
      renderLessonContent(lesson);
      renderNavBar(lesson, progress);
      initCompleteButton(user.uid, lessonId, progress);
    })
    .catch(function (err) {
      console.error('Failed to load progress:', err);
      renderSidebar(lessonId, {});
      renderLessonContent(lesson);
      renderNavBar(lesson, {});
      initCompleteButton(user.uid, lessonId, {});
    });
}

// ---- Load user progress ----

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

// ---- Sidebar ----

function renderSidebar(currentLessonId, progress) {
  const container = document.getElementById('sidebarLessonList');
  container.innerHTML = '';

  let currentModule = null;

  LESSONS.forEach(function (lesson) {
    // Module divider
    if (lesson.module !== currentModule) {
      currentModule = lesson.module;
      const modEl = document.createElement('div');
      modEl.className   = 'sidebar-module-title';
      const mod = MODULES.find(function (m) { return m.id === 'module-0' + lesson.module; });
      modEl.textContent = mod ? mod.title : 'Module ' + lesson.module;
      container.appendChild(modEl);
    }

    const isActive    = lesson.id === currentLessonId;
    const isCompleted = !!progress[lesson.id];
    const isLocked    = lesson.locked && !isCompleted && !isPreviousCompleted(lesson, progress);

    const item = document.createElement('a');
    item.href      = isLocked ? '#' : 'lesson.html?id=' + lesson.id;
    item.className = 'sidebar-lesson-item'
      + (isActive    ? ' active'    : '')
      + (isCompleted ? ' completed' : '')
      + (isLocked    ? ' locked'    : '');

    const dot = document.createElement('span');
    dot.className = 'sidebar-dot';

    const label = document.createElement('span');
    label.textContent = lesson.title;

    item.appendChild(dot);
    item.appendChild(label);
    container.appendChild(item);
  });
}

function isPreviousCompleted(lesson, progress) {
  const idx = LESSONS.findIndex(function (l) { return l.id === lesson.id; });
  if (idx === 0) return true;
  const prev = LESSONS[idx - 1];
  return prev ? !!progress[prev.id] : false;
}

// ---- Lesson content renderer ----

function renderLessonContent(lesson) {
  const container = document.getElementById('lessonContent');

  const lessonNumber = LESSONS.findIndex(function (l) { return l.id === lesson.id; }) + 1;

  let html = `
    <div class="lesson-breadcrumb">
      <a href="dashboard.html">Trail</a>
      <span class="breadcrumb-sep">/</span>
      <span>${escapeHtml(lesson.title)}</span>
    </div>
    <div class="lesson-header">
      <div class="lesson-number">Lesson ${lessonNumber}</div>
      <h1 class="lesson-title">${escapeHtml(lesson.title)}</h1>
      <p class="lesson-tagline">${escapeHtml(lesson.subtitle)}</p>
    </div>
  `;

  if (!lesson.sections || lesson.sections.length === 0) {
    html += `
      <div class="lesson-section">
        <div class="callout callout-fire">
          <img src="images/Campfire.webp" alt="" class="callout-icon-img">
          <div class="callout-body">
            <div class="callout-label">Coming Soon</div>
            <p>This lesson is being written. Check back soon.</p>
          </div>
        </div>
      </div>
    `;
  } else {
    html += '<div class="lesson-section">';
    lesson.sections.forEach(function (section) {
      html += renderSection(section);
    });
    html += '</div>';
  }

  container.innerHTML = html;

  // Initialise any terminal components
  container.querySelectorAll('.mock-terminal-wrap').forEach(function (el) {
    try {
      var cfg = JSON.parse(el.dataset.termcfg || '{}');
      new TerminalInstance(cfg, el.id);
    } catch (err) {
      console.error('Terminal init error:', err);
    }
  });

  // Wire up checkpoint buttons
  container.querySelectorAll('.checkpoint-option').forEach(function (btn) {
    btn.addEventListener('click', handleCheckpointClick);
  });

  // Wire up copy buttons
  container.querySelectorAll('.code-copy-btn').forEach(function (btn) {
    btn.addEventListener('click', handleCopyClick);
  });
}

function renderSection(section) {
  switch (section.type) {

    case 'text':
      return section.content;

    case 'heading':
      return '<h2>' + escapeHtml(section.text) + '</h2>';

    case 'code':
      return `
        <div class="code-block">
          <div class="code-block-header">
            <span class="code-lang-tag">${escapeHtml(section.lang || 'c')}</span>
            <span class="code-lang-tag" style="color:var(--parchment); opacity:0.5;">${escapeHtml(section.label || '')}</span>
            <button class="code-copy-btn" data-code="${encodeURIComponent(getPlainCode(section.content))}">Copy</button>
          </div>
          <pre><code>${section.content}</code></pre>
        </div>
      `;

    case 'callout':
      return `
        <div class="callout callout-${section.style || 'fire'}">
          <img src="${calloutIcon(section.style)}" alt="" class="callout-icon-img">
          <div class="callout-body">
            <div class="callout-label">${escapeHtml(section.label || 'Note')}</div>
            <p>${section.content}</p>
          </div>
        </div>
      `;

    case 'checkpoint':
      return renderCheckpoint(section);

    case 'terminal': {
      var tid = 'terminal-' + Math.random().toString(36).slice(2);
      var cfg = JSON.stringify(section.config || {}).replace(/'/g, '&#39;');
      return '<div class="mock-terminal-wrap" id="' + tid + '" data-termcfg=\'' + cfg + '\'></div>';
    }

    default:
      return '';
  }
}

function calloutIcon(style) {
  if (style === 'tip')     return 'images/Lantern.webp';
  if (style === 'warning') return 'images/Bear.webp';
  return 'images/Campfire.webp';
}

function renderCheckpoint(section) {
  const optionsHtml = section.options.map(function (opt, i) {
    return `<button class="checkpoint-option" data-index="${i}" data-answer="${section.answer}">${escapeHtml(opt)}</button>`;
  }).join('');

  return `
    <div class="checkpoint">
      <div class="checkpoint-label">Checkpoint</div>
      <h3>${escapeHtml(section.question)}</h3>
      <div class="checkpoint-options">${optionsHtml}</div>
      <div class="checkpoint-feedback" id="checkpoint-feedback-${Math.random().toString(36).slice(2)}"></div>
    </div>
  `;
}

function handleCheckpointClick(e) {
  const btn    = e.currentTarget;
  const wrap   = btn.closest('.checkpoint');
  const chosen = parseInt(btn.dataset.index, 10);
  const answer = parseInt(btn.dataset.answer, 10);

  // Disable all options in this checkpoint
  wrap.querySelectorAll('.checkpoint-option').forEach(function (b) {
    b.disabled = true;
  });

  const feedback = wrap.querySelector('.checkpoint-feedback');

  if (chosen === answer) {
    btn.classList.add('correct');
    feedback.textContent = 'Correct. Well done.';
    feedback.style.color = 'var(--moss)';
  } else {
    btn.classList.add('incorrect');
    wrap.querySelectorAll('.checkpoint-option')[answer].classList.add('correct');
    feedback.textContent = 'Not quite. The correct answer is highlighted.';
    feedback.style.color = '#B91C1C';
  }
}

function handleCopyClick(e) {
  const btn  = e.currentTarget;
  const text = decodeURIComponent(btn.dataset.code);
  navigator.clipboard.writeText(text).then(function () {
    btn.textContent = 'Copied!';
    setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
  }).catch(function () {
    btn.textContent = 'Copy';
  });
}

/** Strip HTML tags from a code block to get plain text for clipboard. */
function getPlainCode(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

// ---- Nav bar ----

function renderNavBar(lesson, progress) {
  const prev = getPrevLesson(lesson.id);
  const next = getNextLesson(lesson.id);

  const prevWrap = document.getElementById('prevLessonWrap');
  const nextWrap = document.getElementById('nextLessonWrap');

  if (prev) {
    prevWrap.innerHTML = `
      <a href="lesson.html?id=${prev.id}" class="btn btn-muted">
        &larr; ${escapeHtml(prev.title)}
      </a>
    `;
  } else {
    prevWrap.innerHTML = `<a href="dashboard.html" class="btn btn-muted">&larr; Trail Map</a>`;
  }

  if (next && (!next.locked || isPreviousCompleted(next, progress))) {
    nextWrap.innerHTML = `
      <a href="lesson.html?id=${next.id}" class="btn btn-outline">
        ${escapeHtml(next.title)} &rarr;
      </a>
    `;
  } else if (next) {
    nextWrap.innerHTML = `<span class="btn btn-muted" style="opacity:0.5; cursor:default;">Next: Locked</span>`;
  } else {
    nextWrap.innerHTML = `<a href="dashboard.html" class="btn btn-outline">Back to Trail &rarr;</a>`;
  }
}

// ---- Complete button ----

function initCompleteButton(uid, lessonId, progress) {
  const btn       = document.getElementById('completeBtn');
  const completed = !!progress[lessonId];

  if (completed) {
    btn.textContent = 'Completed';
    btn.disabled    = true;
    btn.classList.add('btn-muted');
    btn.classList.remove('btn-success');
    return;
  }

  btn.addEventListener('click', function () {
    btn.disabled    = true;
    btn.textContent = 'Saving...';

    db.collection('users')
      .doc(uid)
      .collection('progress')
      .doc(lessonId)
      .set({
        completed:   true,
        completedAt: firebase.firestore.FieldValue.serverTimestamp()
      })
      .then(function () {
        btn.textContent = 'Completed';
        btn.classList.add('btn-muted');
        btn.classList.remove('btn-success');

        // Refresh sidebar to show new completion dot
        var updatedProgress = Object.assign({}, progress);
        updatedProgress[lessonId] = true;
        renderSidebar(lessonId, updatedProgress);

        // Enable next lesson if available
        const next = getNextLesson(lessonId);
        if (next) {
          const nextLink = document.getElementById('nextLessonWrap');
          if (nextLink) {
            nextLink.innerHTML = `<a href="lesson.html?id=${next.id}" class="btn btn-outline">${escapeHtml(next.title)} &rarr;</a>`;
          }
        }
      })
      .catch(function (err) {
        console.error('Failed to save progress:', err);
        btn.disabled    = false;
        btn.textContent = 'Mark Complete';
      });
  });
}

// ---- Utility ----

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
