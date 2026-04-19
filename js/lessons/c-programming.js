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
    sections: [
      {
        type: 'text',
        content: `
          <h2>Code Is Read More Than It Is Written</h2>
          <p>
            When you write a program, you write it once. But you — and everyone else
            who works with it — will <em>read</em> that code dozens of times over its
            lifetime. Debugging it, extending it, revisiting it six months later when
            you've forgotten what you were thinking.
          </p>
          <p>
            C doesn't care about readable code. The compiler will happily accept
            a single unbroken line of cryptic symbols as long as it parses correctly.
            But your future self, and anyone else who reads your code, will care
            deeply. <strong>Comments and whitespace are the tools that keep code
            human-readable.</strong>
          </p>
        `
      },
      {
        type: 'text',
        content: `
          <h2>Single-Line Comments</h2>
          <p>
            A single-line comment starts with <code>//</code> and continues to the
            end of that line. The compiler ignores everything after the <code>//</code>.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'comments.c',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>

<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    <span class="code-comment">// Print a greeting to the screen</span>
    <span class="code-function">printf</span>(<span class="code-string">"Hello, camper!\\n"</span>);

    <span class="code-function">printf</span>(<span class="code-string">"The trail begins here.\\n"</span>); <span class="code-comment">// inline comment</span>

    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'You can put a <code>//</code> comment on its own line or at the end of a line of code. Both are common. Use whichever fits better.'
      },
      {
        type: 'text',
        content: `
          <h2>Multi-Line Comments</h2>
          <p>
            When you need to write a longer explanation — or temporarily disable a
            block of code — use a <strong>multi-line comment</strong>. It starts with
            <code>/*</code> and ends with <code>*/</code>. Everything between those
            markers is ignored by the compiler, no matter how many lines it spans.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'multi-comment.c',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>

<span class="code-comment">/*
 * This program greets the user.
 * Written at the campfire, April 2026.
 *
 * Compile with:   gcc -Wall comments.c -o greet
 * Run with:       ./greet
 */</span>
<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    <span class="code-function">printf</span>(<span class="code-string">"Hello, camper!\\n"</span>);
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`
      },
      {
        type:    'callout',
        style:   'warning',
        label:   'Watch Out',
        content: 'Multi-line comments do <strong>not</strong> nest. If you write <code>/* outer /* inner */ text */</code>, the comment ends at the first <code>*/</code>, and <code>text */</code> will cause a compile error. When commenting out code that already contains <code>/* */</code> comments, use <code>//</code> on each line instead.'
      },
      {
        type: 'text',
        content: `
          <h2>What Makes a Good Comment?</h2>
          <p>
            The most common mistake new programmers make with comments is
            <em>describing what the code does</em> rather than <em>why it does it</em>.
            The code itself already tells you <em>what</em> is happening — a good
            comment explains the reasoning behind a decision.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'good vs. bad comments',
        content: `<span class="code-comment">// ✗ Restates the code — adds no value</span>
x = x + 1; <span class="code-comment">// add 1 to x</span>

<span class="code-comment">// ✓ Explains the reason — actually useful</span>
x = x + 1; <span class="code-comment">// offset by 1 because array indices start at 0</span>

<span class="code-comment">// ✓ Flags a non-obvious constraint</span>
<span class="code-comment">// buffer must be at least 256 bytes — smaller sizes cause truncation</span>
<span class="code-function">snprintf</span>(buf, <span class="code-number">256</span>, <span class="code-string">"%s"</span>, input);`
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'Brian Kernighan, co-creator of C, put it well: <em>"Don\'t comment bad code — rewrite it."</em> If a comment is needed to explain a confusing piece of code, first ask whether the code itself can be made clearer.'
      },
      {
        type: 'text',
        content: `
          <h2>Whitespace: Invisible, But Powerful</h2>
          <p>
            <strong>Whitespace</strong> is the collective name for spaces, tabs, and
            blank lines in your source code. To the C compiler, all whitespace outside
            of strings and character literals is completely invisible — a function
            could be written on one line or spread across a hundred, and the compiled
            output would be identical.
          </p>
          <p>
            But to a human reader, whitespace is the difference between a tidy trail
            and a tangled thicket. Compare these two programs, which compile to
            exactly the same binary:
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'hard to read',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>
<span class="code-keyword">int</span> <span class="code-function">main</span>(){<span class="code-function">printf</span>(<span class="code-string">"Trail report:\\n"</span>);<span class="code-function">printf</span>(<span class="code-string">"All clear.\\n"</span>);<span class="code-keyword">return</span> <span class="code-number">0</span>;}`
      },
      {
        type:    'code',
        lang:    'c',
        label:   'easy to read',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>

<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    <span class="code-function">printf</span>(<span class="code-string">"Trail report:\\n"</span>);
    <span class="code-function">printf</span>(<span class="code-string">"All clear.\\n"</span>);
    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`
      },
      {
        type: 'text',
        content: `
          <h2>Indentation</h2>
          <p>
            Inside every pair of curly braces <code>{ }</code>, the code is
            <strong>indented</strong> by one level to show that it belongs inside
            that block. The standard in C is either <strong>4 spaces</strong> or
            a <strong>single tab character</strong> per level. The most important
            rule: <em>be consistent</em>. Never mix spaces and tabs in the same
            project.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'indentation levels',
        content: `<span class="code-keyword">int</span> <span class="code-function">main</span>() {               <span class="code-comment">// level 0</span>
    <span class="code-keyword">if</span> (<span class="code-number">1</span>) {             <span class="code-comment">// level 1 — 4 spaces</span>
        <span class="code-function">printf</span>(<span class="code-string">"deep\\n"</span>); <span class="code-comment">// level 2 — 8 spaces</span>
    }
    <span class="code-keyword">return</span> <span class="code-number">0</span>;          <span class="code-comment">// level 1 — 4 spaces</span>
}`
      },
      {
        type: 'text',
        content: `
          <h2>Blank Lines</h2>
          <p>
            Just like paragraphs break up a block of text into readable chunks,
            <strong>blank lines</strong> break your code into logical sections.
            Use them to separate:
          </p>
          <ul>
            <li>Variable declarations from the rest of the code</li>
            <li>Distinct steps inside a function</li>
            <li>One function from the next when you have multiple functions</li>
          </ul>
          <p>
            One or two blank lines is usually enough. More than that starts to feel
            wasteful and makes you scroll farther than you need to.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'A blank line before a comment lets the comment breathe and signals a new thought: <em>"the following block does something conceptually different."</em>'
      },
      {
        type: 'text',
        content: `
          <h2>Spacing Around Operators</h2>
          <p>
            Putting a single space on each side of an operator makes expressions much
            easier to scan at a glance. Compare:
          </p>
          <ul>
            <li><code>x=a+b*c-d;</code> — hard to parse visually</li>
            <li><code>x = a + b * c - d;</code> — immediately readable</li>
          </ul>
          <p>
            The same applies to the space before the opening parenthesis of an
            <code>if</code> or <code>while</code> statement: <code>if (condition)</code>
            rather than <code>if(condition)</code>. Function calls are the exception —
            it's conventional to write <code>printf("...")</code> without a space
            before the parenthesis.
          </p>
        `
      },
      {
        type:     'checkpoint',
        question: 'Which of the following correctly starts a single-line comment in C?',
        options:  [
          '<!-- this is a comment -->',
          '# this is a comment',
          '// this is a comment',
          '** this is a comment'
        ],
        answer: 2
      },
      {
        type:     'checkpoint',
        question: 'You write /* start /* nested */ end */ in your C code. What happens?',
        options:  [
          'Both comments are ignored correctly',
          'The compiler ignores everything from /* start to */ end */',
          'The comment ends at the first */ — leaving "end */" as code, causing an error',
          'The compiler ignores the inner comment but keeps the outer one'
        ],
        answer: 2
      },
      {
        type: 'text',
        content: `
          <h2>Your Turn — Annotate a Program</h2>
          <p>
            Use the terminal below to practice writing clean, commented C code.
          </p>
          <ol>
            <li>Create a file: <code>touch notes.c</code></li>
            <li>Open it with <code>nano notes.c</code> and write a program that prints three lines of text. Add a multi-line comment at the top describing what it does, and a single-line comment above each <code>printf</code>.</li>
            <li>Compile it: <code>gcc -Wall notes.c -o notes</code></li>
            <li>Run it: <code>./notes</code></li>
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
    id:       'lesson-m1-final',
    title:    'Module 1 — Final Challenge',
    subtitle: 'Test everything you\'ve learned',
    module:   1,
    order:    5,
    locked:   true,
    sections: [
      {
        type: 'text',
        content: `
          <h2>Time to Earn Your Trail Badge</h2>
          <p>
            You've made it through Module 1. Before heading deeper into the woods,
            let's make sure everything has sunk in. This challenge asks you to
            apply every skill from the module in one go:
          </p>
          <ul>
            <li>Understanding what C is and why it exists</li>
            <li>Writing a complete C program from scratch</li>
            <li>Compiling it with <code>gcc</code> — with flags</li>
            <li>Adding comments and clean whitespace</li>
          </ul>
          <p>
            Complete the assignment below, then use the
            <strong>Practice Questions</strong> button to review every checkpoint
            question from the module.
          </p>
        `
      },
      {
        type: 'assignment',
        brief: `
          Inside the <code>project/</code> directory, create a file called
          <code>main.c</code>. Your program must satisfy all of the checks below.
          When every check is green, you can mark the lesson complete.
        `,
        checks: [
          {
            type:  'file-exists',
            path:  '/home/camper/project/main.c',
            label: 'Created main.c inside the project/ directory'
          },
          {
            type:  'file-contains',
            path:  '/home/camper/project/main.c',
            regex: '/\\*[\\s\\S]*?\\*/',
            label: 'Has a multi-line /* */ comment header'
          },
          {
            type:  'file-contains',
            path:  '/home/camper/project/main.c',
            regex: 'int\\s+main\\s*\\(',
            label: 'Defines a main() function'
          },
          {
            type:  'file-contains',
            path:  '/home/camper/project/main.c',
            regex: 'return\\s+0',
            label: 'main() returns 0'
          },
          {
            type:  'file-count',
            path:  '/home/camper/project/main.c',
            regex: 'printf\\s*\\(',
            min:   2,
            label: 'Has at least two printf() calls'
          },
          {
            type:  'file-contains',
            path:  '/home/camper/project/main.c',
            regex: '//',
            label: 'Has at least one single-line // comment'
          },
          {
            type:  'executable-exists',
            path:  '/home/camper/project/trailbadge',
            label: 'Compiled and named the binary trailbadge'
          }
        ]
      },
      {
        type:   'terminal',
        config: {
          startDir: '/home/camper',
          files: {
            '/home/camper/project': { type: 'dir' }
          }
        }
      },
      {
        type: 'module-quiz',
        questions: [
          {
            question: 'Who created the C programming language?',
            options: [
              'Linus Torvalds',
              'Dennis Ritchie',
              'Bjarne Stroustrup',
              'Brian Kernighan'
            ],
            answer: 1
          },
          {
            question: 'What does \\n inside a printf string literal do?',
            options: [
              'Prints the letter n',
              'Ends the program',
              'Moves the cursor to the next line',
              'Includes the stdio library'
            ],
            answer: 2
          },
          {
            question: 'Which stage of compilation catches syntax errors like a missing semicolon?',
            options: [
              'Preprocessing',
              'Compilation',
              'Assembly',
              'Linking'
            ],
            answer: 1
          },
          {
            question: 'What does the -o flag do when passed to gcc?',
            options: [
              'Enables all compiler warnings',
              'Stops compilation after producing an object file',
              'Sets the name of the output executable',
              'Runs the preprocessor only'
            ],
            answer: 2
          },
          {
            question: 'Which of the following correctly starts a single-line comment in C?',
            options: [
              '<!-- this is a comment -->',
              '# this is a comment',
              '// this is a comment',
              '** this is a comment'
            ],
            answer: 2
          },
          {
            question: 'You write /* start /* nested */ end */ in your C code. What happens?',
            options: [
              'Both comments are ignored correctly',
              'The compiler ignores everything from /* start to end */',
              'The comment ends at the first */ — leaving "end */" as code, causing an error',
              'The compiler ignores the inner comment but keeps the outer one'
            ],
            answer: 2
          }
        ]
      }
    ]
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
    sections: [
      {
        type: 'text',
        content: `
          <h2>What Is a Variable?</h2>
          <p>
            A variable is a named location in memory that holds a value. When you
            declare a variable in C, you are asking the operating system to set aside
            a specific number of bytes in memory and give that spot a name so you can
            refer to it in your code.
          </p>
          <p>
            Every variable in C has two things that never change after it is declared:
            its <strong>name</strong> and its <strong>type</strong>. The type tells the
            compiler how many bytes to reserve and how to interpret the bits stored
            there — as a whole number, a decimal, a character, or something else.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'Unlike Python or JavaScript, C requires you to declare a variable\'s type before you use it. The compiler needs to know the type at compile time — it will not figure it out for you at runtime.'
      },
      {
        type: 'text',
        content: `
          <h2>Declaring a Variable</h2>
          <p>
            A declaration follows this pattern:
          </p>
          <pre><code>type name;</code></pre>
          <p>
            You can also declare and <em>initialize</em> a variable in one line:
          </p>
          <pre><code>type name = value;</code></pre>
          <p>
            Here are the four most common types you will use in early C programs:
          </p>
          <ul>
            <li><code>int</code> — a whole number (positive or negative). Usually 4 bytes.</li>
            <li><code>float</code> — a decimal number, single precision. 4 bytes.</li>
            <li><code>double</code> — a decimal number, double precision. 8 bytes.</li>
            <li><code>char</code> — a single character, stored as an integer. 1 byte.</li>
          </ul>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'variables.c',
        content: `<span class="code-preproc">#include</span> <span class="code-string">&lt;stdio.h&gt;</span>

<span class="code-keyword">int</span> <span class="code-function">main</span>() {
    <span class="code-comment">// Declaration only — value is undefined until assigned</span>
    <span class="code-keyword">int</span> age;
    age = <span class="code-number">25</span>;

    <span class="code-comment">// Declaration with initialization</span>
    <span class="code-keyword">double</span> temperature = <span class="code-number">98.6</span>;
    <span class="code-keyword">char</span>   grade       = <span class="code-string">'A'</span>;
    <span class="code-keyword">int</span>    score       = <span class="code-number">0</span>;

    <span class="code-function">printf</span>(<span class="code-string">"Age:         %d\\n"</span>, age);
    <span class="code-function">printf</span>(<span class="code-string">"Temperature: %f\\n"</span>, temperature);
    <span class="code-function">printf</span>(<span class="code-string">"Grade:       %c\\n"</span>, grade);
    <span class="code-function">printf</span>(<span class="code-string">"Score:       %d\\n"</span>, score);

    <span class="code-keyword">return</span> <span class="code-number">0</span>;
}`
      },
      {
        type:    'callout',
        style:   'warning',
        label:   'Watch Out',
        content: 'An uninitialized variable in C does not start at zero. It contains whatever bytes happened to be sitting in that memory location. Always initialize your variables before reading them.'
      },
      {
        type: 'text',
        content: `
          <h2>Format Specifiers</h2>
          <p>
            When you use <code>printf</code> to print a variable, you need a
            <strong>format specifier</strong> in your string — a placeholder that tells
            <code>printf</code> what type of value to expect and how to display it.
          </p>
          <table style="width:100%; border-collapse:collapse; font-size:0.9rem; margin: 0.75rem 0;">
            <thead>
              <tr style="background:rgba(196,81,15,0.15); text-align:left;">
                <th style="padding:0.5rem 0.75rem; border-bottom:1px solid var(--border-color);">Specifier</th>
                <th style="padding:0.5rem 0.75rem; border-bottom:1px solid var(--border-color);">Type</th>
                <th style="padding:0.5rem 0.75rem; border-bottom:1px solid var(--border-color);">Example output</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:0.45rem 0.75rem;"><code>%d</code></td><td style="padding:0.45rem 0.75rem;"><code>int</code></td><td style="padding:0.45rem 0.75rem;"><code>42</code></td></tr>
              <tr style="background:rgba(255,255,255,0.03);"><td style="padding:0.45rem 0.75rem;"><code>%f</code></td><td style="padding:0.45rem 0.75rem;"><code>float</code> / <code>double</code></td><td style="padding:0.45rem 0.75rem;"><code>3.140000</code></td></tr>
              <tr><td style="padding:0.45rem 0.75rem;"><code>%c</code></td><td style="padding:0.45rem 0.75rem;"><code>char</code></td><td style="padding:0.45rem 0.75rem;"><code>A</code></td></tr>
              <tr style="background:rgba(255,255,255,0.03);"><td style="padding:0.45rem 0.75rem;"><code>%s</code></td><td style="padding:0.45rem 0.75rem;">string (char array)</td><td style="padding:0.45rem 0.75rem;"><code>hello</code></td></tr>
              <tr><td style="padding:0.45rem 0.75rem;"><code>%lf</code></td><td style="padding:0.45rem 0.75rem;"><code>double</code> (with <code>scanf</code>)</td><td style="padding:0.45rem 0.75rem;">—</td></tr>
            </tbody>
          </table>
          <p>
            Using the wrong specifier for a type is <strong>undefined behavior</strong>
            in C — the program may print garbage, crash, or silently corrupt memory.
            Match your specifiers carefully.
          </p>
        `
      },
      {
        type:     'checkpoint',
        question: 'What format specifier is used to print an int with printf?',
        options:  ['%f', '%c', '%d', '%s'],
        answer:   2
      },
      {
        type: 'text',
        content: `
          <h2>Naming Rules</h2>
          <p>Variable names in C must follow these rules:</p>
          <ul>
            <li>Can contain letters, digits, and underscores only.</li>
            <li>Must <strong>start</strong> with a letter or underscore — not a digit.</li>
            <li>Are <strong>case-sensitive</strong>: <code>Score</code> and <code>score</code> are different variables.</li>
            <li>Cannot be a reserved keyword such as <code>int</code>, <code>return</code>, or <code>while</code>.</li>
          </ul>
          <p>
            By convention, C programmers use <strong>snake_case</strong> for variable
            names — all lowercase with underscores between words:
            <code>player_score</code>, <code>total_count</code>, <code>max_temp</code>.
          </p>
        `
      },
      {
        type:    'callout',
        style:   'tip',
        label:   'Trail Tip',
        content: 'Choose names that describe what the variable holds. <code>x</code> tells you nothing; <code>player_health</code> tells you everything. Your future self will thank you.'
      },
      {
        type: 'text',
        content: `
          <h2>Constants with <code>const</code></h2>
          <p>
            If a value should never change after it is set, mark it with the
            <code>const</code> keyword. The compiler will refuse to compile any line
            that tries to modify it, catching accidental changes before they become
            bugs.
          </p>
        `
      },
      {
        type:    'code',
        lang:    'c',
        label:   'constants.c',
        content: `<span class="code-keyword">const</span> <span class="code-keyword">double</span> PI        = <span class="code-number">3.14159</span>;
<span class="code-keyword">const</span> <span class="code-keyword">int</span>    MAX_LIVES = <span class="code-number">3</span>;

<span class="code-comment">// PI = 3.0;  &lt;-- compiler error: assignment of read-only variable</span>`
      },
      {
        type:    'callout',
        style:   'fire',
        label:   'Campfire Note',
        content: 'By convention, constant names are written in <strong>ALL_CAPS</strong> with underscores. This immediately signals to anyone reading the code that the value is fixed.'
      },
      {
        type: 'text',
        content: `
          <h2>Try It Yourself</h2>
          <p>
            Use the terminal below to practice declaring and printing variables.
            Try creating an <code>int</code>, a <code>double</code>, and a
            <code>char</code>, then print them with the correct format specifiers.
          </p>
        `
      },
      {
        type:   'terminal',
        config: {
          startDir: '/home/camper',
          files:    {}
        }
      },
      {
        type:     'checkpoint',
        question: 'Which of these is a valid variable name in C?',
        options:  ['2ndPlace', 'second-place', 'second_place', 'int'],
        answer:   2
      }
    ]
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
