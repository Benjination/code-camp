/**
 * c-programming.js
 *
 * Course: C Programming
 * Modules 1–3 (Getting Started, Variables and Data Types, Control Flow)
 *
 * Pushes module metadata and lesson objects into the global MODULES and
 * LESSONS arrays defined in lessons-data.js, which must load first.
 */

'use strict';

// ── Modules ───────────────────────────────────────────────────────────────────

MODULES.push(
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
);

// ── Lessons ───────────────────────────────────────────────────────────────────

LESSONS.push(

  // ============================
  // MODULE 1 — Getting Started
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
    sections: [
      {
        type: 'text',
        content: `
          <h2>The Hello, World! Tradition</h2>
          <p>
            By convention, the first program anyone writes in a new language prints
            <em>"Hello, World!"</em> to the screen. It's a simple program, but writing
            it yourself — from an empty file to a running binary — teaches you the
            entire toolchain in one go.
          </p>
          <p>
            Here is what a Hello, World! program looks like in C. Every line serves a
            specific purpose. Let's break it down.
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
        type: 'text',
        content: `
          <h2>Line by Line</h2>

          <p><strong><code>#include &lt;stdio.h&gt;</code></strong></p>
          <p>
            This is a <em>preprocessor directive</em>. It tells the compiler to include
            the Standard Input/Output library before compiling. Without it, functions
            like <code>printf</code> are unknown to the compiler.
            The <code>#</code> at the start means this line is processed before the rest
            of your code.
          </p>

          <p><strong><code>int main() { ... }</code></strong></p>
          <p>
            Every C program must have a function called <code>main</code>. This is the
            <em>entry point</em> — the very first code that runs when your program
            starts. The <code>int</code> before it means the function will return an
            integer when it's done. The curly braces <code>{ }</code> wrap all the
            code that belongs inside <code>main</code>.
          </p>

          <p><strong><code>printf("Hello, World!\\n");</code></strong></p>
          <p>
            <code>printf</code> stands for <em>print formatted</em>. It outputs text
            to the terminal. The text lives inside double quotes. The <code>\\n</code>
            at the end is an <em>escape sequence</em> — it means "newline", moving the
            cursor to the next line after printing.
          </p>

          <p><strong><code>return 0;</code></strong></p>
          <p>
            This sends the integer <code>0</code> back to the operating system when
            <code>main</code> finishes. By convention, returning <code>0</code> means
            the program ran successfully. Any non-zero value signals an error.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'warning',
        label:   'Watch Out',
        content: 'Every statement in C ends with a semicolon <code>;</code>. Forgetting one is one of the most common beginner mistakes. The compiler will stop and show an error.'
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'The <code>\\n</code> inside a string literal is an <em>escape sequence</em>. The backslash signals that the next character has a special meaning. <code>\\n</code> = newline, <code>\\t</code> = tab, <code>\\\\</code> = a literal backslash.'
      },
      {
        type: 'text',
        content: `
          <h2>Compiling and Running</h2>
          <p>
            Writing code is only half the job. C is a <em>compiled</em> language — your
            source code must be translated into machine code before the computer can
            run it. The compiler you'll use is <strong>GCC</strong>.
          </p>
          <p>
            The process looks like this:
          </p>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal',
        content: `<span class="code-comment"># Step 1: Create your source file</span>
touch hello.c

<span class="code-comment"># Step 2: Open it and write your code</span>
nano hello.c

<span class="code-comment"># Step 3: Compile it</span>
gcc hello.c

<span class="code-comment"># Step 4: Run the output binary</span>
./a.out`
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'When you run <code>gcc hello.c</code> without any extra flags, GCC creates an output file called <code>a.out</code> by default. That\'s the compiled program. <code>./a.out</code> means "run the file named a.out in the current directory".'
      },
      {
        type:     'checkpoint',
        question: 'What does the \\n inside a printf string literal do?',
        options:  [
          'Prints the letter n',
          'Ends the program',
          'Moves the cursor to the next line',
          'Includes the stdio library'
        ],
        answer: 2
      },
      {
        type: 'text',
        content: `
          <h2>Your Turn — Write It Yourself</h2>
          <p>
            Use the terminal below to write, compile, and run your first C program.
            Follow these steps:
          </p>
          <ol>
            <li>Run <code>touch hello.c</code> to create the file.</li>
            <li>Run <code>nano hello.c</code> to open the editor. Type your program, then click <strong>Write Out &amp; Close</strong> (or press <kbd>Ctrl+X</kbd>).</li>
            <li>Run <code>gcc hello.c</code> to compile.</li>
            <li>Run <code>./a.out</code> to see your program run.</li>
          </ol>
        `
      },
      {
        type:   'terminal',
        config: {
          startDir: '/home/camper',
          files:    {}
        }
      }
    ]
  },

  {
    id:       'lesson-03',
    title:    'How C Code is Compiled',
    subtitle: 'From source to machine',
    module:   1,
    order:    3,
    locked:   true,
    sections: [
      {
        type: 'text',
        content: `
          <h2>What Actually Happens When You Run gcc?</h2>
          <p>
            In the last lesson you ran <code>gcc hello.c</code> and got a file called
            <code>a.out</code>. That looked like one step, but GCC actually ran your
            code through <strong>four separate stages</strong> before producing that
            binary. Understanding those stages will make you a much better debugger —
            because different errors come from different stages.
          </p>
          <p>The four stages are:</p>
          <ol>
            <li><strong>Preprocessing</strong> — expand macros and <code>#include</code> directives</li>
            <li><strong>Compilation</strong> — translate C source into assembly code</li>
            <li><strong>Assembly</strong> — translate assembly into machine code (object file)</li>
            <li><strong>Linking</strong> — combine object files and libraries into a final executable</li>
          </ol>
        `
      },
      {
        type: 'text',
        content: `
          <h2>Stage 1: The Preprocessor</h2>
          <p>
            Before the compiler sees a single line of your code, the
            <em>preprocessor</em> runs through it and handles every line that starts
            with <code>#</code>. These are called <strong>preprocessor directives</strong>.
          </p>
          <p>
            The most important one you've seen is <code>#include &lt;stdio.h&gt;</code>.
            The preprocessor finds the <code>stdio.h</code> header file on your system
            and <em>copies its entire contents</em> into your source file, right where
            that line was. By the time the compiler sees your code,
            <code>#include</code> is gone — replaced by hundreds of lines from the
            standard library.
          </p>
          <p>
            The preprocessor also handles <code>#define</code> macros (constants and
            simple text substitutions) and conditional compilation directives like
            <code>#ifdef</code>. We'll cover those in a later module.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'You can see the preprocessor\'s output yourself. Run <code>gcc -E hello.c</code> and GCC will print the expanded source to your terminal instead of compiling it. It\'s a lot of text — most of it is from stdio.h.'
      },
      {
        type: 'text',
        content: `
          <h2>Stage 2: The Compiler</h2>
          <p>
            After preprocessing, the actual <em>compiler</em> translates your C code
            into <strong>assembly language</strong> — a human-readable representation
            of the CPU instructions that will eventually run. Every line of C typically
            maps to several assembly instructions.
          </p>
          <p>
            This is also the stage where most <strong>syntax errors</strong> are caught.
            Forgot a semicolon? Misspelled a keyword? The compiler sees it here and
            stops with an error message.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal — example compiler error',
        content: `<span class="code-comment"># If you forget a semicolon after return 0, GCC reports something like:</span>
hello.c:5:1: error: expected ';' before '}' token
    5 | }
      | ^
      | ;`
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'GCC error messages always follow the format <code>filename:line:column: error: message</code>. The line number is your best friend — go straight to that line first.'
      },
      {
        type: 'text',
        content: `
          <h2>Stage 3: The Assembler</h2>
          <p>
            The assembler takes the assembly code from stage 2 and converts it into
            <strong>machine code</strong> — the raw binary instructions that a CPU
            executes. The result is stored in an <strong>object file</strong>, which
            by convention ends in <code>.o</code>.
          </p>
          <p>
            An object file is almost a finished program, but it has gaps. It contains
            machine code for your functions, but any references to functions from other
            files or libraries — like <code>printf</code> — are still unresolved
            placeholders.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal',
        content: `<span class="code-comment"># Compile to an object file only (stop before linking)</span>
gcc -c hello.c

<span class="code-comment"># This produces hello.o instead of a.out</span>
ls`
      },
      {
        type: 'text',
        content: `
          <h2>Stage 4: The Linker</h2>
          <p>
            The <em>linker</em> is the final stage. It takes one or more object files
            and connects all the unresolved references — filling in the gaps left by
            the assembler. When your code calls <code>printf</code>, the linker finds
            <code>printf</code>'s actual machine code inside the C standard library
            (<code>libc</code>) and hooks it up.
          </p>
          <p>
            The output of the linker is the final <strong>executable</strong> — the
            binary you actually run. By default GCC names it <code>a.out</code>.
          </p>
          <p>
            When you work on larger projects split across multiple <code>.c</code>
            files, you'll compile each one to its own <code>.o</code> file and then
            hand all of them to the linker in one go. The linker stitches them
            together into a single program.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'warning',
        label:   'Watch Out',
        content: '<strong>Linker errors</strong> look different from compiler errors. You\'ll see messages like <code>undefined reference to \'someFunction\'</code>. This means the linker could not find the machine code for a function your program calls. Usually it means you forgot to include a library or to compile one of your source files.'
      },
      {
        type: 'text',
        content: `
          <h2>Naming Your Output with -o</h2>
          <p>
            So far you've let GCC default to <code>a.out</code> as the output name.
            That works fine for practice, but on a real project you'll want a
            meaningful name. Use the <code>-o</code> flag to specify it.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal',
        content: `<span class="code-comment"># Without -o: output is always a.out</span>
gcc hello.c
./a.out

<span class="code-comment"># With -o: output has the name you choose</span>
gcc hello.c -o hello
./hello

<span class="code-comment"># Both are identical programs — only the filename differs</span>`
      },
      {
        type: 'text',
        content: `
          <h2>Turning On All Warnings with -Wall</h2>
          <p>
            GCC can silently compile code that will cause bugs at runtime —
            uninitialized variables, unused parameters, suspicious comparisons, and
            more. The <code>-Wall</code> flag tells GCC to warn you about all of these.
          </p>
          <p>
            Make it a habit. A clean compile with <code>-Wall</code> is a much better
            sign than a clean compile without it.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'bash',
        label:   'Terminal',
        content: `<span class="code-comment"># Recommended way to compile during development</span>
gcc -Wall hello.c -o hello`
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'Warnings are not errors — GCC will still produce an executable. But treat warnings as errors until you understand why they appeared. Unheeded warnings are where bugs hide.'
      },
      {
        type:     'checkpoint',
        question: 'Which stage of compilation catches syntax errors like a missing semicolon?',
        options:  [
          'Preprocessing',
          'Compilation',
          'Assembly',
          'Linking'
        ],
        answer: 1
      },
      {
        type:     'checkpoint',
        question: 'What does the -o flag do when passed to gcc?',
        options:  [
          'Enables all compiler warnings',
          'Stops compilation after producing an object file',
          'Sets the name of the output executable',
          'Runs the preprocessor only'
        ],
        answer: 2
      },
      {
        type: 'text',
        content: `
          <h2>Your Turn — Watch the Stages</h2>
          <p>
            Use the terminal below to practice the compilation flags from this lesson.
            Try these steps:
          </p>
          <ol>
            <li>Create <code>hello.c</code> with <code>touch hello.c</code>, then open it with <code>nano hello.c</code> and write a valid Hello World program.</li>
            <li>Compile to an object file: <code>gcc -c hello.c</code> — then run <code>ls</code> to see <code>hello.o</code>.</li>
            <li>Compile with a custom name and warnings: <code>gcc -Wall hello.c -o hello</code>.</li>
            <li>Run your named binary: <code>./hello</code>.</li>
          </ol>
        `
      },
      {
        type:   'terminal',
        config: {
          startDir: '/home/camper',
          files:    {}
        }
      }
    ]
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
  // MODULE 2 — Variables and Data Types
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
  // MODULE 3 — Control Flow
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

);
