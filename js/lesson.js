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
  window._currentUid = user.uid;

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
  Promise.all([loadUserProgress(user.uid), loadUserBadges(user.uid)])
    .then(function (results) {
      var progress = results[0];
      var badges   = results[1];
      renderSidebar(lessonId, progress);
      renderSidebarBadges(badges);
      renderLessonContent(lesson);
      renderNavBar(lesson, progress);
      initCompleteButton(user.uid, lessonId, progress);
    })
    .catch(function (err) {
      console.error('Failed to load progress:', err);
      renderSidebar(lessonId, {});
      renderSidebarBadges({});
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

// ---- Sidebar badges strip ----

function renderSidebarBadges(earned) {
  var container = document.getElementById('sidebarBadges');
  if (!container) { return; }

  var earnedBadges = BADGES.filter(function (b) { return earned[b.id]; });
  if (!earnedBadges.length) {
    container.innerHTML = '<div class="sidebar-badges-empty">No badges yet — keep hiking!</div>';
    return;
  }

  var html = earnedBadges.map(function (b) {
    return '<div class="sidebar-badge-item" title="' + b.name + '">' +
      '<img src="' + b.image + '" alt="' + b.name + '" class="sidebar-badge-img">' +
      '</div>';
  }).join('');

  container.innerHTML = '<div class="sidebar-badge-row">' + html + '</div>';
}

// ---- Badge earning ----

function awardBadge(uid, badgeId) {
  if (!uid || !badgeId) { return; }
  saveBadge(uid, badgeId)
    .then(function () { showBadgeToast(badgeId); })
    .catch(function (err) { console.error('Failed to save badge:', err); });
}

function showBadgeToast(badgeId) {
  var badge = getBadgeById(badgeId);
  if (!badge) { return; }

  var toast = document.createElement('div');
  toast.className = 'badge-toast';
  toast.innerHTML =
    '<img src="' + badge.image + '" alt="" class="badge-toast-img">' +
    '<div class="badge-toast-text">' +
      '<div class="badge-toast-label">Badge Earned!</div>' +
      '<div class="badge-toast-name">' + badge.name + '</div>' +
    '</div>';
  document.body.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      toast.classList.add('badge-toast-show');
    });
  });

  // Auto-dismiss after 4 s
  setTimeout(function () {
    toast.classList.remove('badge-toast-show');
    setTimeout(function () {
      if (toast.parentNode) { toast.parentNode.removeChild(toast); }
    }, 400);
  }, 4000);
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
  window._termInstances = {};
  container.querySelectorAll('.mock-terminal-wrap').forEach(function (el) {
    try {
      var cfg = JSON.parse(el.dataset.termcfg || '{}');
      window._termInstances[el.id] = new TerminalInstance(cfg, el.id);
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

  // Wire up assignment verify button
  container.querySelectorAll('.assignment-verify-btn').forEach(function (btn) {
    btn.addEventListener('click', handleVerifyClick);
  });

  // Wire up module-quiz reveal button
  container.querySelectorAll('.module-quiz-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.closest('.module-quiz-wrap').querySelector('.module-quiz-panel');
      var showing = panel.style.display !== 'none';
      panel.style.display = showing ? 'none' : 'block';
      btn.textContent = showing ? 'Start Practice Questions' : 'Hide Questions';
    });
  });

  // Wire up module-quiz answer buttons
  container.querySelectorAll('.mq-option').forEach(function (btn) {
    btn.addEventListener('click', handleQuizOptionClick);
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

    case 'assignment':
      return renderAssignment(section);

    case 'module-quiz': {
      var mqid = 'mq-' + Math.random().toString(36).slice(2);
      var questionsHtml = (section.questions || []).map(function (q, i) {
        var optsHtml = q.options.map(function (opt, j) {
          return '<button class="mq-option" data-qi="' + i + '" data-index="' + j + '" data-answer="' + q.answer + '">' + escapeHtml(opt) + '</button>';
        }).join('');
        return '<div class="mq-question" data-qi="' + i + '">' +
          '<p class="mq-q-text"><strong>Q' + (i + 1) + '.</strong> ' + escapeHtml(q.question) + '</p>' +
          '<div class="mq-options">' + optsHtml + '</div>' +
          '<div class="mq-feedback"></div>' +
          '</div>';
      }).join('');
      return '<div class="module-quiz-wrap" id="' + mqid + '">' +
        '<div class="module-quiz-header">' +
        '<div class="module-quiz-label">Module Review</div>' +
        '<h3>Practice Questions</h3>' +
        '<p>Work through every checkpoint question from this module. Answers are not saved — use this to check your understanding.</p>' +
        '<button class="module-quiz-btn">Start Practice Questions</button>' +
        '</div>' +
        '<div class="module-quiz-panel" style="display:none;">' +
        questionsHtml +
        '<div class="mq-score" style="display:none;"></div>' +
        '</div>' +
        '</div>';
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

function renderAssignment(section) {
  var checksHtml = (section.checks || []).map(function (c, i) {
    return '<div class="assign-check" data-check-idx="' + i + '">' +
      '<span class="assign-check-icon">&#9711;</span>' +
      '<span class="assign-check-label">' + escapeHtml(c.label) + '</span>' +
      '</div>';
  }).join('');

  return '<div class="assignment-wrap">' +
    '<div class="assignment-label">Assignment</div>' +
    '<div class="assignment-brief">' + (section.brief || '') + '</div>' +
    '<div class="assign-checks">' + checksHtml + '</div>' +
    '<button class="assignment-verify-btn">Verify My Work</button>' +
    '<div class="assignment-result" style="display:none;"></div>' +
    '</div>';
}

function handleVerifyClick(e) {
  var btn     = e.currentTarget;
  var wrap    = btn.closest('.assignment-wrap');
  // Find the assignment section data by matching the check labels in the DOM
  // Walk LESSONS to find a section whose check labels match
  var checks  = null;
  LESSONS.forEach(function (lesson) {
    (lesson.sections || []).forEach(function (sec) {
      if (sec.type === 'assignment') { checks = sec.checks; }
    });
  });
  if (!checks) { return; }

  var allPassed = true;
  checks.forEach(function (check, i) {
    var checkEl = wrap.querySelector('[data-check-idx="' + i + '"]');
    var icon    = checkEl.querySelector('.assign-check-icon');
    var passed  = runCheck(check);
    if (passed) {
      icon.innerHTML = '&#10003;';
      checkEl.classList.add('assign-passed');
      checkEl.classList.remove('assign-failed');
    } else {
      icon.innerHTML = '&#10007;';
      checkEl.classList.add('assign-failed');
      checkEl.classList.remove('assign-passed');
      allPassed = false;
    }
  });

  var resultEl = wrap.querySelector('.assignment-result');
  resultEl.style.display = 'block';
  if (allPassed) {
    resultEl.className   = 'assignment-result assignment-result-pass';
    resultEl.textContent = 'All checks passed! You can now mark this lesson complete.';
    window._lessonAssignmentPassed = true;

    // Award Backpack badge immediately when all checks pass
    if (window._currentUid) {
      awardBadge(window._currentUid, 'backpack');
    }
  } else {
    resultEl.className   = 'assignment-result assignment-result-fail';
    resultEl.textContent = 'Some checks did not pass. Review the items above and try again.';
  }
}

function runCheck(check) {
  var instances = window._termInstances || {};
  var keys      = Object.keys(instances);

  switch (check.type) {
    case 'file-exists':
      return keys.some(function (k) {
        var fs = instances[k].fs;
        return fs[check.path] && fs[check.path].type === 'file';
      });

    case 'file-contains':
      return keys.some(function (k) {
        var fs   = instances[k].fs;
        var node = fs[check.path];
        if (!node || node.type !== 'file') { return false; }
        return new RegExp(check.regex).test(node.content);
      });

    case 'file-count':
      return keys.some(function (k) {
        var fs      = instances[k].fs;
        var node    = fs[check.path];
        if (!node || node.type !== 'file') { return false; }
        var matches = node.content.match(new RegExp(check.regex, 'g'));
        return matches && matches.length >= (check.min || 1);
      });

    case 'executable-exists':
      return keys.some(function (k) {
        var fs = instances[k].fs;
        return fs[check.path] && fs[check.path].executable === true;
      });

    default:
      return false;
  }
}

function handleQuizOptionClick(e) {
  var btn    = e.currentTarget;
  var panel  = btn.closest('.module-quiz-panel');
  var qWrap  = btn.closest('.mq-question');
  var chosen = parseInt(btn.dataset.index, 10);
  var answer = parseInt(btn.dataset.answer, 10);

  // Disable all options in this question
  qWrap.querySelectorAll('.mq-option').forEach(function (b) { b.disabled = true; });

  var feedback = qWrap.querySelector('.mq-feedback');
  if (chosen === answer) {
    btn.classList.add('correct');
    feedback.textContent = 'Correct!';
    feedback.style.color = 'var(--moss)';
    qWrap.dataset.gotCorrect = '1';
  } else {
    btn.classList.add('incorrect');
    qWrap.querySelectorAll('.mq-option')[answer].classList.add('correct');
    feedback.textContent = 'Not quite — correct answer highlighted.';
    feedback.style.color = '#B91C1C';
    qWrap.dataset.gotCorrect = '0';
  }

  // Check if all questions are answered; if so show the score
  var allQuestions = panel.querySelectorAll('.mq-question');
  var allDone = true;
  var correctCount = 0;
  allQuestions.forEach(function (q) {
    if (!('gotCorrect' in q.dataset)) {
      allDone = false;
    } else if (q.dataset.gotCorrect === '1') {
      correctCount++;
    }
  });

  if (allDone) {
    var scoreEl = panel.querySelector('.mq-score');
    var total   = allQuestions.length;
    var msg = correctCount + ' / ' + total + ' correct';
    if (correctCount === total)          msg += ' — Perfect score! Trail badge earned.';
    else if (correctCount >= total - 1)  msg += ' — Almost perfect. Great work!';
    else if (correctCount >= Math.ceil(total * 0.6)) msg += ' — Good effort. Review any you missed.';
    else                                 msg += ' — Head back over the lessons and try again.';
    scoreEl.textContent = msg;
    scoreEl.className = 'mq-score ' + (correctCount === total ? 'mq-score-perfect' : '');
    scoreEl.style.display = 'block';

    // Award Lantern badge for finishing the practice questions
    if (window._currentUid) {
      awardBadge(window._currentUid, 'lantern');
    }
  }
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
    // If this lesson has an assignment, require it to be verified first
    if (document.querySelector('.assignment-wrap') && !window._lessonAssignmentPassed) {
      var orig = btn.textContent;
      btn.textContent = 'Complete the assignment first';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = orig;
        btn.disabled    = false;
      }, 2000);
      return;
    }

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
