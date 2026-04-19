/**
 * lessons-data.js
 *
 * Course registry — shared data structures and helper functions.
 * Do NOT add lesson content here.
 *
 * To add a new course:
 *   1. Create  js/lessons/<course-name>.js
 *      That file calls MODULES.push(...) and LESSONS.push(...).
 *   2. Add a <script src="js/lessons/<course-name>.js"> tag to
 *      dashboard.html and lesson.html (after this file's script tag).
 *
 * Lesson object shape:
 *   id        {string}   — unique slug used in URLs and Firestore
 *   title     {string}   — display title
 *   subtitle  {string}   — short tagline
 *   module    {number}   — module group number (global, not per-course)
 *   order     {number}   — position within module
 *   locked    {boolean}  — whether lesson requires prior completion
 *   sections  {Array}    — content blocks rendered by lesson.js
 *
 * Section types:
 *   { type: 'text',       content: '<p>...</p>' }
 *   { type: 'code',       lang: 'c', label: 'example.c', content: '...' }
 *   { type: 'callout',    style: 'fire|tip|warning', label: '...', content: '...' }
 *   { type: 'checkpoint', question: '...', options: [...], answer: 0 }
 *   { type: 'heading',    text: '...' }
 *   { type: 'terminal',   config: { startDir, files } }
 */

'use strict';

// Populated by each course file loaded after this one.
var MODULES = [];
var LESSONS  = [];

/**
 * Get a lesson object by its ID.
 */
function getLessonById(id) {
  return LESSONS.find(function (l) { return l.id === id; }) || null;
}

/**
 * Get all lessons belonging to a given module number.
 */
function getLessonsByModule(moduleNum) {
  return LESSONS.filter(function (l) { return l.module === moduleNum; });
}

/**
 * Get the lesson that comes before the given lesson ID in order.
 */
function getPrevLesson(id) {
  var idx = LESSONS.findIndex(function (l) { return l.id === id; });
  return idx > 0 ? LESSONS[idx - 1] : null;
}

/**
 * Get the lesson that comes after the given lesson ID in order.
 */
function getNextLesson(id) {
  var idx = LESSONS.findIndex(function (l) { return l.id === id; });
  return idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
}
