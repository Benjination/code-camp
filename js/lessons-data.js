/**
 * lessons-data.js
 *
 * Static lesson content and metadata.
 * Add new lessons here as the course grows.
 *
 * Each lesson object:
 *   id        {string}   — unique slug used in URLs and Firestore
 *   title     {string}   — display title
 *   subtitle  {string}   — short tagline
 *   module    {number}   — module group number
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
 */

'use strict';

const MODULES = [
  {
    id:    'module-01',
    title: 'Module 1 — Getting Started'
  },
  {
    id:    'module-02',
    title: 'Module 2 — Variables and Data Types'
  },
  {
    id:    'module-03',
    title: 'Module 3 — Control Flow'
  }
];

const LESSONS = [

  // ============================
  // MODULE 1
  // ============================

  {
    id:       'lesson-01',
    title:    'What is C?',
    subtitle: 'The language at the bottom of everything',
    module:   1,
    order:    1,
    locked:   false,
    sections: [
      {
        type: 'text',
        content: `
          <h2>A Language Built at a Campfire</h2>
          <p>
            C is a general-purpose programming language created in the early 1970s by
            <strong>Dennis Ritchie</strong> at Bell Laboratories. It was developed alongside
            the Unix operating system and quickly became one of the most influential
            languages ever written.
          </p>
          <p>
            If you've ever used an operating system — Linux, macOS, Windows — you've
            been running code that is either written in C or descended from it. The
            Python interpreter is written in C. The Linux kernel is written in C.
            Your smartphone's hardware drivers are likely written in C.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'C was created in 1972. That makes it older than most of the people who learn it. Yet it still powers the world\'s most critical software today.'
      },
      {
        type: 'text',
        content: `
          <h2>Why Learn C?</h2>
          <p>Learning C gives you a ground-level understanding of how computers actually work:</p>
          <ul>
            <li><strong>Memory management</strong> — you control exactly how memory is allocated and freed.</li>
            <li><strong>Speed</strong> — C compiles to fast, efficient machine code with very little overhead.</li>
            <li><strong>Portability</strong> — C runs on virtually every processor architecture that exists.</li>
            <li><strong>Foundation</strong> — understanding C makes every other language easier to learn.</li>
          </ul>
          <p>
            Many high-level languages like Python, Ruby, and JavaScript hide the details of memory
            and execution from you. C hides nothing. That can feel difficult at first, but it makes
            you a sharper, more deliberate programmer.
          </p>
        `
      },
      {
        type: 'text',
        content: `
          <h2>A First Glimpse</h2>
          <p>
            Here is the simplest C program you can write. Don't worry about understanding
            every part yet — we'll break it all down in the next lesson. For now, just get
            a feel for what C looks like.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'hello.c',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>

<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    <span class="code-function">printf</span>(<span class="code-string">"Hello, World!\\n"</span>);
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'Every C program has a <code>main()</code> function. It is the entry point — the first thing that runs when your program starts.'
      },
      {
        type: 'text',
        content: `
          <h2>What You'll Need</h2>
          <p>To write and run C programs, you need two things:</p>
          <ul>
            <li>
              <strong>A compiler</strong> — The most common is <strong>GCC</strong> (GNU Compiler Collection).
              On macOS, install Xcode Command Line Tools. On Linux, use your package manager.
              On Windows, use WSL or MinGW.
            </li>
            <li>
              <strong>A text editor or IDE</strong> — VS Code, Vim, CLion, or any editor you prefer.
            </li>
          </ul>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal',
        content: `<span class="code-comment"># Check if GCC is installed</span>
gcc --version

<span class="code-comment"># Compile a C file</span>
gcc hello.c -o hello

<span class="code-comment"># Run the output</span>
./hello`
      },
      {
        type:    'callout',
        style:   'warning',
        label:   'Watch Out',
        content: 'C is case-sensitive. <code>Main</code>, <code>MAIN</code>, and <code>main</code> are three different things. The entry point must be lowercase <code>main</code>.'
      },
      {
        type:     'checkpoint',
        question: 'Who created the C programming language?',
        options:  [
          'Linus Torvalds',
          'Dennis Ritchie',
          'Bjarne Stroustrup',
          'Brian Kernighan'
        ],
        answer: 1
      }
    ]
  },

  {
    id:       'lesson-02',
    title:    'Your First Program',
    subtitle: 'Hello, World — and what it all means',
    module:   1,
    order:    2,
    locked:   true,
    sections: []
  },

  {
    id:       'lesson-03',
    title:    'How C Code is Compiled',
    subtitle: 'From source to machine',
    module:   1,
    order:    3,
    locked:   true,
    sections: []
  },

  {
    id:       'lesson-04',
    title:    'Comments and Whitespace',
    subtitle: 'Writing code for humans',
    module:   1,
    order:    4,
    locked:   true,
    sections: []
  },

  // ============================
  // MODULE 2
  // ============================

  {
    id:       'lesson-05',
    title:    'Variables and Types',
    subtitle: 'Storing data in C',
    module:   2,
    order:    1,
    locked:   true,
    sections: []
  },

  {
    id:       'lesson-06',
    title:    'Integer Types',
    subtitle: 'int, short, long, and friends',
    module:   2,
    order:    2,
    locked:   true,
    sections: []
  },

  {
    id:       'lesson-07',
    title:    'Floating-Point and Char',
    subtitle: 'Decimals, characters, and the ASCII table',
    module:   2,
    order:    3,
    locked:   true,
    sections: []
  },

  // ============================
  // MODULE 3
  // ============================

  {
    id:       'lesson-08',
    title:    'If, Else, and Conditions',
    subtitle: 'Making decisions in code',
    module:   3,
    order:    1,
    locked:   true,
    sections: []
  },

  {
    id:       'lesson-09',
    title:    'Loops: while and for',
    subtitle: 'Doing things more than once',
    module:   3,
    order:    2,
    locked:   true,
    sections: []
  }

];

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
  const idx = LESSONS.findIndex(function (l) { return l.id === id; });
  return idx > 0 ? LESSONS[idx - 1] : null;
}

/**
 * Get the lesson that comes after the given lesson ID in order.
 */
function getNextLesson(id) {
  const idx = LESSONS.findIndex(function (l) { return l.id === id; });
  return idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
}
