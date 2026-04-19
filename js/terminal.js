/**
 * terminal.js
 *
 * Self-contained mock terminal component.
 * Usage: new TerminalInstance(config, containerId)
 *
 * config {object}
 *   startDir {string}  — initial working directory (default: /home/camper)
 *   files    {object}  — map of filename -> content to pre-populate (relative to startDir)
 *
 * The container element must exist in the DOM before calling the constructor.
 * TerminalInstance renders its own HTML into the container.
 */

'use strict';

function TerminalInstance(config, containerId) {
  var self      = this;
  this.el       = document.getElementById(containerId);
  this.cwd      = config.startDir || '/home/camper';
  this.fs       = {};
  this.cmdHistory  = [];
  this.histIdx     = -1;

  this._initFS(config);
  this.el.innerHTML = this._shellHTML();

  // Element refs
  this.outputEl  = this.el.querySelector('.t-output');
  this.inputEl   = this.el.querySelector('.t-input');
  this.promptEl  = this.el.querySelector('.t-prompt-text');
  this.nanoWrap  = this.el.querySelector('.nano-wrap');

  // Events
  this.inputEl.addEventListener('keydown', function (e) { self._onKeyDown(e); });
  this.el.addEventListener('click', function () {
    // Only steal focus back to the command input when nano is not open
    if (self.nanoWrap.style.display === 'none' || self.nanoWrap.style.display === '') {
      self.inputEl.focus();
    }
  });

  // Initial output
  this._print('Type <strong>help</strong> to see available commands.');
  this._updatePrompt();
}

// ── Filesystem ──────────────────────────────────────────────────────────────

TerminalInstance.prototype._initFS = function (config) {
  var self = this;
  ['/home/camper', '/home', '/'].forEach(function (d) {
    self.fs[d] = { type: 'dir' };
  });
  var files = config.files || {};
  Object.keys(files).forEach(function (name) {
    var fullPath = self._resolve(name);
    var entry    = files[name];
    if (entry && entry.type === 'dir') {
      self.fs[fullPath] = { type: 'dir' };
    } else {
      self.fs[fullPath] = { type: 'file', content: (entry && typeof entry === 'string' ? entry : (entry && entry.content) || '') };
    }
  });
};

TerminalInstance.prototype._resolve = function (path) {
  if (!path) return this.cwd;
  if (path === '~') return '/home/camper';
  if (path.charAt(0) === '/') {
    return this._normalize(path);
  }
  return this._normalize(this.cwd + '/' + path);
};

TerminalInstance.prototype._normalize = function (path) {
  var parts    = path.split('/').filter(Boolean);
  var resolved = [];
  parts.forEach(function (p) {
    if (p === '..') { resolved.pop(); }
    else if (p !== '.') { resolved.push(p); }
  });
  return '/' + resolved.join('/');
};

TerminalInstance.prototype._dirname = function (path) {
  var parts = path.split('/');
  parts.pop();
  return parts.join('/') || '/';
};

TerminalInstance.prototype._basename = function (path) {
  return path.split('/').pop();
};

TerminalInstance.prototype._listDir = function (path) {
  var self   = this;
  var prefix = path === '/' ? '/' : path + '/';
  var result = [];
  Object.keys(self.fs).forEach(function (k) {
    if (k === path) return;
    if (k.indexOf(prefix) === 0) {
      var rest = k.slice(prefix.length);
      if (rest && rest.indexOf('/') === -1) {
        result.push({ name: rest, type: self.fs[k].type });
      }
    }
  });
  return result.sort(function (a, b) { return a.name.localeCompare(b.name); });
};

TerminalInstance.prototype._cwdDisplay = function () {
  if (this.cwd === '/home/camper') return '~';
  if (this.cwd.indexOf('/home/camper/') === 0) return '~' + this.cwd.slice('/home/camper'.length);
  return this.cwd;
};

// ── Rendering ────────────────────────────────────────────────────────────────

TerminalInstance.prototype._shellHTML = function () {
  return [
    '<div class="t-chrome">',
    '  <div class="t-bar">',
    '    <span class="t-dot t-dot-red"></span>',
    '    <span class="t-dot t-dot-yellow"></span>',
    '    <span class="t-dot t-dot-green"></span>',
    '    <span class="t-bar-title">bash \u2014 camper@codecamp</span>',
    '  </div>',
    '  <div class="t-body">',
    '    <div class="t-output"></div>',
    '    <div class="t-input-row">',
    '      <span class="t-prompt-text"></span>',
    '      <input class="t-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">',
    '    </div>',
    '  </div>',
    '</div>',
    '<div class="nano-wrap" style="display:none;">',
    '  <div class="nano-chrome">',
    '    <div class="nano-top-bar">GNU nano &nbsp;&nbsp; <span class="nano-filename"></span></div>',
    '    <textarea class="nano-editor" spellcheck="false"></textarea>',
    '    <div class="nano-bottom-bar nano-save-btn">',
    '      <span><kbd>Ctrl+X</kbd> &nbsp;Write Out &amp; Close</span>',
    '      <span class="nano-save-hint">or click here to save</span>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('\n');
};

TerminalInstance.prototype._updatePrompt = function () {
  this.promptEl.textContent = 'camper@codecamp:' + this._cwdDisplay() + '$ ';
};

TerminalInstance.prototype._print = function (html, cls) {
  var line       = document.createElement('div');
  line.className = 't-line' + (cls ? ' ' + cls : '');
  line.innerHTML = html;
  this.outputEl.appendChild(line);
  this.outputEl.scrollTop = this.outputEl.scrollHeight;
};

TerminalInstance.prototype._echoCmd = function (cmd) {
  var promptText = 'camper@codecamp:' + this._cwdDisplay() + '$ ';
  this._print(
    '<span class="t-prompt-echo">' + this._esc(promptText) + '</span>' + this._esc(cmd)
  );
};

TerminalInstance.prototype._esc = function (str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

// ── Tab completion ────────────────────────────────────────────────────────────

TerminalInstance.prototype._doTabComplete = function () {
  var val   = this.inputEl.value;
  var parts = val.split(' ');
  var frag  = parts[parts.length - 1];  // the word being typed

  // Collect candidates: files and dirs in cwd
  var children = this._listDir(this.cwd);
  var names    = children.map(function (c) {
    return c.type === 'dir' ? c.name + '/' : c.name;
  });

  // Filter to names that start with the fragment
  var matches = names.filter(function (n) {
    return n.indexOf(frag) === 0;
  });

  if (matches.length === 0) {
    // No match — do nothing (no bell needed)
    return;
  }

  if (matches.length === 1) {
    // Unique match — complete it
    parts[parts.length - 1] = matches[0];
    this.inputEl.value = parts.join(' ');
  } else {
    // Multiple matches — find common prefix and show options
    var common = matches[0];
    for (var i = 1; i < matches.length; i++) {
      var m = matches[i];
      var j = 0;
      while (j < common.length && j < m.length && common[j] === m[j]) j++;
      common = common.slice(0, j);
    }
    if (common.length > frag.length) {
      // Complete up to the common prefix
      parts[parts.length - 1] = common;
      this.inputEl.value = parts.join(' ');
    } else {
      // Already at common prefix — print the options
      this._print(matches.join('  '));
      this._updatePrompt();
    }
  }
};

// ── Input handling ────────────────────────────────────────────────────────────

TerminalInstance.prototype._onKeyDown = function (e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    this._doTabComplete();
  } else if (e.key === 'Enter') {
    var cmd = this.inputEl.value.trim();
    this.inputEl.value = '';
    if (cmd) {
      this.cmdHistory.unshift(cmd);
      this.histIdx = -1;
      this._echoCmd(cmd);
      this._execute(cmd);
    }
    e.preventDefault();
  } else if (e.key === 'ArrowUp') {
    this.histIdx = Math.min(this.histIdx + 1, this.cmdHistory.length - 1);
    if (this.cmdHistory[this.histIdx] !== undefined) {
      this.inputEl.value = this.cmdHistory[this.histIdx];
    }
    e.preventDefault();
  } else if (e.key === 'ArrowDown') {
    this.histIdx = Math.max(this.histIdx - 1, -1);
    this.inputEl.value = this.histIdx >= 0 ? (this.cmdHistory[this.histIdx] || '') : '';
    e.preventDefault();
  }
};

// ── Command dispatch ──────────────────────────────────────────────────────────

TerminalInstance.prototype._execute = function (raw) {
  var parts = raw.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) || [];
  var cmd   = parts[0] || '';
  var args  = parts.slice(1).map(function (a) {
    return a.replace(/^['"]|['"]$/g, '');
  });

  switch (cmd) {
    case 'help':  this._cmdHelp();         break;
    case 'ls':    this._cmdLs(args[0]);    break;
    case 'pwd':   this._print(this._esc(this.cwd)); break;
    case 'cd':    this._cmdCd(args[0]);    break;
    case 'touch': this._cmdTouch(args[0]); break;
    case 'nano':  this._cmdNano(args[0]);  break;
    case 'rm':    this._cmdRm(args[0]);    break;
    case 'gcc':   this._cmdGcc(args);      break;
    case 'clear': this.outputEl.innerHTML = ''; break;
    default:
      if (cmd.indexOf('./') === 0) {
        this._cmdRun(cmd.slice(2));
      } else if (cmd) {
        this._print(
          '<span class="t-err">' + this._esc(cmd) +
          ': command not found. Type <strong>help</strong> for a list.</span>'
        );
      }
  }
};

// ── Commands ──────────────────────────────────────────────────────────────────

TerminalInstance.prototype._cmdHelp = function () {
  this._print([
    '<span class="t-hdr">Available commands</span>',
    '  <span class="t-cmd">ls</span>               List files in current directory',
    '  <span class="t-cmd">pwd</span>              Print current directory path',
    '  <span class="t-cmd">cd &lt;folder&gt;</span>      Change directory (.. goes up)',
    '  <span class="t-cmd">touch &lt;file&gt;</span>    Create a new empty file',
    '  <span class="t-cmd">nano &lt;file&gt;</span>     Open a file in the editor',
    '  <span class="t-cmd">rm &lt;file&gt;</span>       Delete a file',
    '  <span class="t-cmd">gcc &lt;file.c&gt;</span>    Compile a C source file (add -o name, -c, -Wall)',
    '  <span class="t-cmd">./a.out</span>          Run the compiled program',
    '  <span class="t-cmd">clear</span>            Clear the terminal',
    '  <span class="t-cmd">help</span>             Show this list',
  ].join('<br>'));
};

TerminalInstance.prototype._cmdLs = function (target) {
  var path = target ? this._resolve(target) : this.cwd;
  var node = this.fs[path];

  if (!node) {
    this._print('<span class="t-err">ls: ' + this._esc(target) + ': No such file or directory</span>');
    return;
  }
  if (node.type === 'file') {
    this._print(this._esc(this._basename(path)));
    return;
  }
  var children = this._listDir(path);
  if (children.length === 0) return;

  var html = children.map(function (c) {
    return c.type === 'dir'
      ? '<span class="t-dir">' + c.name + '/</span>'
      : (c.name.slice(-2) === '.c' ? '<span class="t-src">' + c.name + '</span>'
        : c.name.slice(-2) === '.o' ? '<span class="t-muted">' + c.name + '</span>'
        : c.name);
  }).join('  ');

  this._print(html);
};

TerminalInstance.prototype._cmdCd = function (target) {
  if (!target || target === '~') {
    this.cwd = '/home/camper';
    this._updatePrompt();
    return;
  }
  var path = this._resolve(target);
  var node = this.fs[path];
  if (!node) {
    this._print('<span class="t-err">cd: ' + this._esc(target) + ': No such file or directory</span>');
    return;
  }
  if (node.type !== 'dir') {
    this._print('<span class="t-err">cd: ' + this._esc(target) + ': Not a directory</span>');
    return;
  }
  this.cwd = path;
  this._updatePrompt();
};

TerminalInstance.prototype._cmdTouch = function (name) {
  if (!name) {
    this._print('<span class="t-err">touch: missing file operand</span>');
    return;
  }
  var path = this._resolve(name);
  var dir  = this._dirname(path);

  if (!this.fs[dir] || this.fs[dir].type !== 'dir') {
    this._print('<span class="t-err">touch: cannot create \'' + this._esc(name) + '\': No such directory</span>');
    return;
  }
  if (!this.fs[path]) {
    this.fs[path] = { type: 'file', content: '' };
  }
  // touch produces no output on success
};

TerminalInstance.prototype._cmdRm = function (name) {
  if (!name) {
    this._print('<span class="t-err">rm: missing operand</span>');
    return;
  }
  var path = this._resolve(name);
  var node = this.fs[path];
  if (!node) {
    this._print('<span class="t-err">rm: ' + this._esc(name) + ': No such file or directory</span>');
    return;
  }
  if (node.type === 'dir') {
    this._print('<span class="t-err">rm: ' + this._esc(name) + ': is a directory</span>');
    return;
  }
  delete this.fs[path];
  // rm produces no output on success
};

TerminalInstance.prototype._cmdNano = function (name) {
  var self = this;
  if (!name) {
    this._print('<span class="t-err">nano: missing filename</span>');
    return;
  }
  var path = this._resolve(name);

  if (!this.fs[path]) {
    // nano creates files that don't exist yet
    var dir = this._dirname(path);
    if (!this.fs[dir] || this.fs[dir].type !== 'dir') {
      this._print('<span class="t-err">nano: ' + this._esc(name) + ': No such directory</span>');
      return;
    }
    this.fs[path] = { type: 'file', content: '' };
  }

  if (this.fs[path].type === 'dir') {
    this._print('<span class="t-err">nano: ' + this._esc(name) + ': Is a directory</span>');
    return;
  }

  // Open nano overlay
  var filenameEl = this.nanoWrap.querySelector('.nano-filename');
  var editor     = this.nanoWrap.querySelector('.nano-editor');
  var saveBtn    = this.nanoWrap.querySelector('.nano-save-btn');

  filenameEl.textContent    = this._basename(path);
  editor.value              = this.fs[path].content;
  this.nanoWrap.style.display = 'block';
  this._nanoCurrentPath = path;
  // Stop clicks inside nano from bubbling to the terminal's focus-input handler
  this.nanoWrap.onclick = function (e) { e.stopPropagation(); };
  editor.focus();

  // Undo stack for this nano session
  var undoStack = [editor.value];

  function pushUndo() {
    var top = undoStack[undoStack.length - 1];
    if (editor.value !== top) {
      undoStack.push(editor.value);
      if (undoStack.length > 200) { undoStack.shift(); }
    }
  }

  // Snapshot before every key that modifies content
  editor.oninput = function () { pushUndo(); };

  // Ctrl+X or Cmd+S to save; Tab to indent; Ctrl/Cmd+Z to undo
  editor.onkeydown = function (e) {
    if ((e.ctrlKey && e.key === 'x') || (e.metaKey && e.key === 's')) {
      e.preventDefault();
      self._nanoSave();

    } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      if (undoStack.length > 1) {
        undoStack.pop();                       // discard current state
        var prev = undoStack[undoStack.length - 1];
        var pos  = editor.selectionStart;
        editor.value = prev;
        // restore cursor as close as possible
        editor.selectionStart = editor.selectionEnd = Math.min(pos, prev.length);
      }

    } else if (e.key === 'Tab') {
      e.preventDefault();
      var start = editor.selectionStart;
      var end   = editor.selectionEnd;
      var val   = editor.value;

      // Multi-line selection: indent every line that the selection touches
      if (end > start && val.slice(start, end).indexOf('\n') !== -1) {
        // Find the start of the first selected line
        var lineStart = val.lastIndexOf('\n', start - 1) + 1;
        var before    = val.slice(0, lineStart);
        var selected  = val.slice(lineStart, end);
        var after     = val.slice(end);
        var indented  = selected.replace(/(^|\n)/g, '$1    ');
        editor.value  = before + indented + after;
        // Keep the same lines highlighted
        editor.selectionStart = lineStart;
        editor.selectionEnd   = lineStart + indented.length;
      } else {
        // Single cursor or inline selection: insert 4 spaces
        editor.value = val.slice(0, start) + '    ' + val.slice(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
      }
      pushUndo();
    }
  };

  // Click bottom bar to save
  saveBtn.onclick = function () { self._nanoSave(); };
};

TerminalInstance.prototype._nanoSave = function () {
  var editor  = this.nanoWrap.querySelector('.nano-editor');
  var content = editor.value;
  this.fs[this._nanoCurrentPath].content = content;
  this.nanoWrap.style.display = 'none';
  this._print(
    '<span class="t-ok">Wrote ' + this._esc(this._basename(this._nanoCurrentPath)) + '</span>'
  );
  this._updatePrompt();
  this.inputEl.focus();
};

TerminalInstance.prototype._cmdGcc = function (args) {
  var self       = this;
  var filename   = null;
  var outputName = null;
  var flagC      = false;   // -c  → compile to object file only
  var flagWall   = false;   // -Wall → show all warnings (no-op here, already verbose)

  for (var i = 0; i < args.length; i++) {
    if (args[i] === '-c')    { flagC = true; }
    else if (args[i] === '-Wall') { flagWall = true; }
    else if (args[i] === '-o') { outputName = args[i + 1]; i++; }
    else if (args[i].slice(-2) === '.c') { filename = args[i]; }
  }

  if (!filename) {
    this._print('<span class="t-err">gcc: no input files</span>');
    return;
  }

  var path = this._resolve(filename);
  var node = this.fs[path];

  if (!node) {
    this._print('<span class="t-err">gcc: ' + this._esc(filename) + ': No such file or directory</span>');
    return;
  }

  var code = node.content;
  var lint = this._gccLint(code, filename);

  lint.warnings.forEach(function (w) {
    self._print('<span class="t-warn">' + self._esc(w) + '</span>');
  });
  lint.errors.forEach(function (e) {
    self._print('<span class="t-err">' + self._esc(e) + '</span>');
  });

  if (lint.errors.length) return;

  if (flagC) {
    // -c flag: produce a .o object file, not an executable
    var objName = filename.replace(/\.c$/, '.o');
    this.fs[this.cwd + '/' + objName] = { type: 'file', content: code, executable: false };
    this._print('<span class="t-ok">' + this._esc(filename) + ': compiled to ' + this._esc(objName) + '</span>');
  } else {
    // Normal compile: produce executable
    var exeName = outputName || 'a.out';
    this.fs[this.cwd + '/' + exeName] = { type: 'file', content: code, executable: true };
    var runHint = './' + exeName;
    this._print('<span class="t-ok">' + this._esc(filename) + ': compiled successfully. Run with ' + this._esc(runHint) + '</span>');
  }
};

TerminalInstance.prototype._gccLint = function (code, filename) {
  var warnings = [];
  var errors   = [];
  var base     = filename || 'program.c';

  if (!code.trim()) {
    errors.push(base + ': error: no source code found in file');
    return { warnings: warnings, errors: errors };
  }

  // Missing main
  if (!/\bmain\s*\(/.test(code)) {
    errors.push(base + ':1:1: error: undefined reference to \'main\'');
  }

  // Unbalanced braces
  var open  = (code.match(/\{/g) || []).length;
  var close = (code.match(/\}/g) || []).length;
  if (open > close) {
    errors.push(base + ':' + code.split('\n').length + ': error: expected \'}\' at end of input');
  } else if (close > open) {
    errors.push(base + ': error: expected declaration before \'}\' token');
  }

  // printf without stdio.h
  if (/\bprintf\s*\(/.test(code) && !/\bstdio\.h\b/.test(code)) {
    var printfLine = -1;
    code.split('\n').forEach(function (l, i) {
      if (printfLine < 0 && /\bprintf\s*\(/.test(l)) printfLine = i + 1;
    });
    warnings.push(base + ':' + printfLine + ': warning: implicit declaration of function \'printf\' [-Wimplicit-function-declaration]');
  }

  return { warnings: warnings, errors: errors };
};

TerminalInstance.prototype._cmdRun = function (name) {
  var runPath = this.cwd + '/' + name;
  var node    = this.fs[runPath];

  if (!node || !node.executable) {
    this._print(
      '<span class="t-err">bash: ./' + this._esc(name) + ': No such file or directory</span>' +
      '<br><span class="t-muted">Hint: run <strong>gcc yourfile.c</strong> first to compile.</span>'
    );
    return;
  }

  var output = this._simulateOutput(node.content);
  if (output === null) {
    this._print('<span class="t-muted">(program exited with no output)</span>');
    this._print('<span class="t-muted">Hint: make sure your code has <strong>printf("...");</strong> with double quotes.</span>');
  } else {
    var self = this;
    output.split('\n').forEach(function (line) {
      self._print(self._esc(line));
    });
  }
};

TerminalInstance.prototype._simulateOutput = function (code) {
  // Parse variable declarations and assignments to substitute real values.
  var vars = {};

  // Declare with optional init: int / long / short / unsigned variants
  code.replace(/(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:long\s+long|long\s+int|long|short\s+int|short|unsigned\s+int|unsigned|int)\s+(\w+)\s*(?:=\s*(-?[\d]+(?:[eE][+\-]?\d+)?))?\s*;/g, function (_, name, val) {
    vars[name] = { type: 'int', value: val !== undefined ? Math.trunc(Number(val)) : 0 };
  });
  // float
  code.replace(/(?:const\s+)?float\s+(\w+)\s*(?:=\s*(-?[\d.]+(?:[eE][+\-]?\d+)?))?\s*;/g, function (_, name, val) {
    vars[name] = { type: 'float', value: val !== undefined ? Number(val) : 0 };
  });
  // double
  code.replace(/(?:const\s+)?double\s+(\w+)\s*(?:=\s*(-?[\d.]+(?:[eE][+\-]?\d+)?))?\s*;/g, function (_, name, val) {
    vars[name] = { type: 'double', value: val !== undefined ? Number(val) : 0 };
  });
  // char array / pointer string: char name[N] = "..." or char *name = "..."
  code.replace(/(?:const\s+)?char\s+(\w+)\s*(?:\[\d*\]|\*)\s*=\s*"([^"]*)"\s*;/g, function (_, name, val) {
    vars[name] = { type: 'string', value: val };
  });
  // char single character
  code.replace(/(?:const\s+)?char\s+(\w+)\s*=\s*'(\\?.)';\s*/g, function (_, name, val) {
    var ch = val === '\\n' ? '\n' : val === '\\t' ? '\t' : val === '\\\\' ? '\\' : val === "\\'" ? "'" : val;
    vars[name] = { type: 'char', value: ch };
  });
  // Assignment-only (after a bare declaration): age = 43;
  code.replace(/\b(\w+)\s*=\s*(-?[\d.]+(?:[eE][+\-]?\d+)?)\s*;/g, function (_, name, val) {
    if (vars[name]) {
      vars[name].value = vars[name].type === 'int' ? Math.trunc(Number(val)) : Number(val);
    }
  });

  // Evaluate a printf argument: variable name, numeric/string/char literal, or simple a op b
  function evalArg(arg) {
    arg = arg.trim();
    if (vars.hasOwnProperty(arg)) return vars[arg].value;
    if (arg !== '' && !isNaN(arg)) return Number(arg);
    var strLit = arg.match(/^"([^"]*)"$/);
    if (strLit) return strLit[1];
    var charLit = arg.match(/^'(\\?.)'$/);
    if (charLit) {
      var c = charLit[1];
      if (c === '\\n') return 10; if (c === '\\t') return 9; if (c === '\\0') return 0;
      return c.charCodeAt(0);
    }
    // Simple binary: a + b, a - b, a * b, a / b
    var arith = arg.match(/^(\w+)\s*([\+\-\*\/\%])\s*(\w+)$/);
    if (arith) {
      var a = vars.hasOwnProperty(arith[1]) ? vars[arith[1]].value : Number(arith[1]);
      var b = vars.hasOwnProperty(arith[3]) ? vars[arith[3]].value : Number(arith[3]);
      switch (arith[2]) {
        case '+': return a + b; case '-': return a - b;
        case '*': return a * b; case '/': return a / b; case '%': return a % b;
      }
    }
    return arg;
  }

  // Format a value according to a printf conversion character
  function applySpec(spec, conv, val) {
    var precMatch = spec.match(/\.(\d+)/);
    var prec = precMatch ? parseInt(precMatch[1]) : 6;
    switch (conv) {
      case 'd': case 'i': return String(Math.trunc(Number(val)));
      case 'u': return String((Math.trunc(Number(val)) >>> 0));
      case 'o': return (Math.trunc(Number(val)) >>> 0).toString(8);
      case 'x': return (Math.trunc(Number(val)) >>> 0).toString(16);
      case 'X': return (Math.trunc(Number(val)) >>> 0).toString(16).toUpperCase();
      case 'f': case 'F': return Number(val).toFixed(prec);
      case 'e': return Number(val).toExponential(prec);
      case 'E': return Number(val).toExponential(prec).toUpperCase();
      case 'g': case 'G': {
        var n = Number(val), sigFigs = prec || 6;
        var r = parseFloat(n.toPrecision(sigFigs)).toString();
        return conv === 'G' ? r.toUpperCase() : r;
      }
      case 'c': {
        var n = Number(val);
        return isNaN(n) ? String(val).charAt(0) : String.fromCharCode(n);
      }
      case 's': return String(val);
      case 'p': return '0x' + (Math.abs(Math.trunc(Number(val))) >>> 0).toString(16);
      default:  return spec;
    }
  }

  // Walk the code character-by-character, find each printf call, extract format
  // string and arguments, then simulate output.
  var output = '';
  var i = 0, len = code.length;

  while (i < len) {
    var pIdx = code.indexOf('printf', i);
    if (pIdx === -1) break;
    // Skip if identifier character precedes (e.g. "fprintf")
    if (pIdx > 0 && /\w/.test(code[pIdx - 1])) { i = pIdx + 6; continue; }

    var paren = code.indexOf('(', pIdx + 6);
    if (paren === -1) break;
    var j = paren + 1;
    while (j < len && /\s/.test(code[j])) j++;  // skip whitespace

    if (code[j] !== '"') { i = pIdx + 6; continue; }  // no format string literal

    // Parse format string (respecting escape sequences)
    var fmtStart = j + 1, fmtEnd = fmtStart;
    while (fmtEnd < len) {
      if (code[fmtEnd] === '\\') { fmtEnd += 2; continue; }
      if (code[fmtEnd] === '"') break;
      fmtEnd++;
    }
    var fmt = code.slice(fmtStart, fmtEnd);
    j = fmtEnd + 1; // past closing quote

    // Collect raw argument text until the matching closing paren
    var depth = 1, argsRaw = '';
    while (j < len && depth > 0) {
      var ch = code[j];
      if      (ch === '(') { depth++; argsRaw += ch; }
      else if (ch === ')') { depth--; if (depth > 0) argsRaw += ch; }
      else if (ch === '"') {
        argsRaw += ch; j++;
        while (j < len && code[j] !== '"') { if (code[j] === '\\') { argsRaw += code[j]; j++; } argsRaw += code[j]; j++; }
        argsRaw += code[j]; // closing "
      } else if (ch === "'") {
        argsRaw += ch; j++;
        while (j < len && code[j] !== "'") { if (code[j] === '\\') { argsRaw += code[j]; j++; } argsRaw += code[j]; j++; }
        argsRaw += code[j]; // closing '
      } else {
        argsRaw += ch;
      }
      j++;
    }
    i = j;

    // Split argsRaw into individual arguments (strip leading comma)
    var args = [];
    var argStr = argsRaw.replace(/^\s*,\s*/, '');
    if (argStr.trim()) {
      var current = '', d2 = 0;
      for (var k = 0; k < argStr.length; k++) {
        var c = argStr[k];
        if (c === '(' || c === '[') d2++;
        else if (c === ')' || c === ']') d2--;
        else if (c === ',' && d2 === 0) { args.push(current.trim()); current = ''; continue; }
        current += c;
      }
      if (current.trim()) args.push(current.trim());
    }

    // Replace format specifiers with evaluated argument values
    var argIdx = 0;
    var str = fmt.replace(/%[-+ #0]*\d*(?:\.\d+)?(?:hh|h|ll|l|L)?([diouxXeEfFgGcsp%])/g, function (spec, conv) {
      if (conv === '%') return '%';
      var arg = args[argIdx++];
      if (arg === undefined) return spec;
      return applySpec(spec, conv, evalArg(arg));
    });

    // Process escape sequences in format string
    str = str.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\r/g, '').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    output += str;
  }

  if (output.endsWith('\n')) output = output.slice(0, -1);
  return output || null;
};
