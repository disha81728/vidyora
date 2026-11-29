// ============================================================
// RGPV Study App — Code Playground (IWT Live Sandbox + Linux Terminal)
// ============================================================

const IWT_PRESETS = {
  form: {
    name: 'HTML5 Form + JS Validation (PYQ)',
    html: `<div class="box">
  <h2>RGPV Student Registration</h2>
  <form id="regForm">
    <input type="text" id="name" placeholder="Full Name" />
    <input type="email" id="email" placeholder="Email Address" />
    <button type="submit">Register</button>
  </form>
  <p id="msg"></p>
</div>`,
    css: `body { font-family: sans-serif; background: #f4f6ff; padding: 20px; }
.box { max-width: 320px; margin: auto; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
input, button { width: 100%; padding: 10px; margin: 8px 0; box-sizing: border-box; border-radius: 6px; border: 1px solid #ccc; }
button { background: #6C63FF; color: white; border: none; font-weight: bold; cursor: pointer; }`,
    js: `document.getElementById('regForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg');
  if (!name || !email.includes('@')) {
    msg.style.color = 'crimson';
    msg.textContent = '❌ Please enter valid name and email!';
  } else {
    msg.style.color = 'green';
    msg.textContent = '✅ Validated & submitted for ' + name + '!';
  }
});`
  },
  boxmodel: {
    name: 'CSS Box Model + Flexbox',
    html: `<div class="flex-row">
  <div class="card">Box 1<br><small>Padding 20px</small></div>
  <div class="card highlight">Box 2<br><small>Margin 12px</small></div>
</div>`,
    css: `.flex-row { display: flex; gap: 12px; justify-content: center; padding: 20px; font-family: sans-serif; }
.card { background: #6C63FF; color: white; padding: 20px; border: 4px solid #43C6AC; margin: 12px; border-radius: 10px; text-align: center; }
.highlight { background: #FF6584; }`,
    js: `console.log("Flexbox + Box Model loaded!");`
  },
  dom: {
    name: 'JS DOM & Event Handling',
    html: `<h3>DOM Playground</h3>
<p id="target">Click the button to update DOM dynamically!</p>
<button id="btn">Change Style &amp; Text</button>`,
    css: `body { font-family: sans-serif; padding: 20px; }
button { padding: 10px 16px; background: #11998E; color: white; border: none; border-radius: 8px; cursor: pointer; }`,
    js: `let count = 0;
document.getElementById('btn').addEventListener('click', () => {
  count++;
  const p = document.getElementById('target');
  p.textContent = 'Updated via DOM (' + count + ' times)!';
  p.style.color = count % 2 ? '#6C63FF' : '#FF6584';
  p.style.fontWeight = 'bold';
});`
  }
};

const LINUX_SCRIPTS = {
  prime: {
    name: 'Check Prime Number (PYQ)',
    input: '17',
    code: `#!/bin/bash
echo "Enter number:"
read N
FLAG=0
for (( i=2; i<=N/2; i++ )); do
  if [ $((N%i)) -eq 0 ]; then
    FLAG=1
    break
  fi
done
if [ $FLAG -eq 0 ] && [ $N -gt 1 ]; then
  echo "$N is Prime"
else
  echo "$N is Not Prime"
fi`
  },
  factorial: {
    name: 'Factorial of N (PYQ)',
    input: '5',
    code: `#!/bin/bash
echo "Enter number:"
read N
FACT=1
for (( i=1; i<=N; i++ )); do
  FACT=$((FACT*i))
done
echo "Factorial of $N = $FACT"`
  },
  fibonacci: {
    name: 'Fibonacci Series (PYQ)',
    input: '7',
    code: `#!/bin/bash
echo "Enter terms:"
read N
A=0; B=1
echo -n "$A $B "
for (( i=3; i<=N; i++ )); do
  C=$((A+B))
  echo -n "$C "
  A=$B; B=$C
done
echo ""`
  },
  wcfile: {
    name: 'Count Lines, Words & Chars',
    input: 'students.txt',
    code: `#!/bin/bash
echo "Enter filename:"
read FILE
echo "Lines: $(wc -l < $FILE)"
echo "Words: $(wc -w < $FILE)"
echo "Chars: $(wc -c < $FILE)"`
  }
};

const VFS = {
  cwd: '/home/disha',
  dirs: new Set(['/', '/home', '/home/disha', '/home/disha/scripts', '/etc', '/var', '/var/log']),
  files: {
    '/home/disha/notes.txt': { content: 'RGPV 5th Sem Subjects:\nTOC CS-501\nDBMS CS-502\nCyber CS-503\nIWT CS-504\nLinux CS-505', perm: '-rw-r--r--' },
    '/home/disha/students.txt': { content: '101 Disha CSE 9.1\n102 Aarav CSE 8.4\n103 Meera IT 8.8\n104 Kabir CSE 7.9', perm: '-rw-r--r--' },
    '/home/disha/scripts/hello.sh': { content: '#!/bin/bash\necho "Hello RGPV Linux Lab!"', perm: '-rwxr-xr-x' }
  }
};

let PLAYGROUND_TAB = 'iwt';

function renderPlayground() {
  switchPlaygroundTab(PLAYGROUND_TAB);
}

function switchPlaygroundTab(tab) {
  PLAYGROUND_TAB = tab;
  document.querySelectorAll('#pg-mode-tabs .subject-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.pg === tab);
  });
  document.getElementById('pg-iwt-panel').style.display = tab === 'iwt' ? 'block' : 'none';
  document.getElementById('pg-linux-panel').style.display = tab === 'linux' ? 'block' : 'none';

  if (tab === 'iwt' && !document.getElementById('pg-html').value) loadIWTPreset('form');
  if (tab === 'linux' && !document.getElementById('bash-code').value) loadLinuxScript('prime');
}

function loadIWTPreset(key) {
  const p = IWT_PRESETS[key];
  if (!p) return;
  document.getElementById('pg-html').value = p.html;
  document.getElementById('pg-css').value = p.css;
  document.getElementById('pg-js').value = p.js;
  runIWTPlayground();
}

function runIWTPlayground() {
  const html = document.getElementById('pg-html').value;
  const css = document.getElementById('pg-css').value;
  const js = document.getElementById('pg-js').value;
  const frame = document.getElementById('pg-preview');
  const consoleEl = document.getElementById('pg-console');
  if (consoleEl) consoleEl.textContent = 'Running...';

  const doc = `<!DOCTYPE html><html><head><style>${css}</style></head><body>${html}
    <script>
      (function(){
        const log = (...args) => parent.postMessage({type:'pg-log', msg: args.join(' ')}, '*');
        console.log = log;
        window.onerror = (m) => parent.postMessage({type:'pg-err', msg: String(m)}, '*');
        try { ${js} } catch(err) { parent.postMessage({type:'pg-err', msg: err.message}, '*'); }
      })();
    <\/script></body></html>`;
  frame.srcdoc = doc;
  if (consoleEl) consoleEl.textContent = '✅ Output updated live';
}

window.addEventListener('message', (e) => {
  if (!e.data || (e.data.type !== 'pg-log' && e.data.type !== 'pg-err')) return;
  const el = document.getElementById('pg-console');
  if (el) el.textContent = (e.data.type === 'pg-err' ? '❌ Error: ' : '▶ ') + e.data.msg;
});

// ---------------- LINUX TERMINAL SIMULATOR ----------------
function resolvePath(p) {
  if (!p || p === '~') return '/home/disha';
  if (p.startsWith('/')) return p.replace(/\/+$/, '') || '/';
  if (p === '..') {
    if (VFS.cwd === '/') return '/';
    return VFS.cwd.split('/').slice(0, -1).join('/') || '/';
  }
  if (p === '.') return VFS.cwd;
  return (VFS.cwd === '/' ? '' : VFS.cwd) + '/' + p;
}

function execSingleCmd(raw, stdinText) {
  const parts = raw.trim().match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) || [];
  if (!parts.length) return '';
  const cmd = parts[0];
  const args = parts.slice(1).map(a => a.replace(/^["']|["']$/g, ''));

  switch (cmd) {
    case 'help':
      return 'Supported: ls, ls -la, pwd, cd, cat, echo, touch, mkdir, rm, wc, grep, sed, awk, chmod, ps, whoami, uname, date, clear | pipes (|)';
    case 'pwd':
      return VFS.cwd;
    case 'whoami':
      return 'disha';
    case 'uname':
      return args.includes('-a') ? 'Linux rgpv-lab 6.5.0-generic x86_64 GNU/Linux' : 'Linux';
    case 'date':
      return new Date().toString();
    case 'ps':
      return '  PID TTY          TIME CMD\n 1001 pts/0    00:00:00 bash\n 1042 pts/0    00:00:00 rgpv-study\n 1099 pts/0    00:00:00 ps';
    case 'echo':
      return args.join(' ');
    case 'ls': {
      const detailed = args.some(a => a.includes('l'));
      const prefix = VFS.cwd === '/' ? '/' : VFS.cwd + '/';
      const items = [];
      VFS.dirs.forEach(d => {
        if (d !== VFS.cwd && d.startsWith(prefix)) {
          const rest = d.slice(prefix.length);
          if (!rest.includes('/')) items.push({ name: rest + '/', perm: 'drwxr-xr-x', size: 4096 });
        }
      });
      Object.keys(VFS.files).forEach(f => {
        if (f.startsWith(prefix)) {
          const rest = f.slice(prefix.length);
          if (!rest.includes('/')) items.push({ name: rest, perm: VFS.files[f].perm, size: VFS.files[f].content.length });
        }
      });
      if (!detailed) return items.map(i => i.name).join('   ') || '(empty)';
      return items.map(i => `${i.perm} 1 disha students ${String(i.size).padStart(5)} ${i.name}`).join('\n');
    }
    case 'cd': {
      const target = resolvePath(args[0]);
      if (VFS.dirs.has(target)) { VFS.cwd = target; return ''; }
      return `bash: cd: ${args[0]}: No such directory`;
    }
    case 'mkdir': {
      if (!args[0]) return 'mkdir: missing operand';
      const target = resolvePath(args[0]);
      VFS.dirs.add(target);
      return '';
    }
    case 'touch': {
      if (!args[0]) return 'touch: missing file operand';
      const target = resolvePath(args[0]);
      if (!VFS.files[target]) VFS.files[target] = { content: '', perm: '-rw-r--r--' };
      return '';
    }
    case 'rm': {
      const fArg = args.find(a => !a.startsWith('-'));
      if (!fArg) return 'rm: missing operand';
      const target = resolvePath(fArg);
      if (VFS.files[target]) { delete VFS.files[target]; return ''; }
      return `rm: cannot remove '${fArg}': No such file`;
    }
    case 'cat': {
      if (!args[0]) return stdinText ?? '';
      const target = resolvePath(args[0]);
      return VFS.files[target] ? VFS.files[target].content : `cat: ${args[0]}: No such file`;
    }
    case 'chmod': {
      if (args.length < 2) return 'Usage: chmod <mode> <file>';
      const target = resolvePath(args[1]);
      if (!VFS.files[target]) return `chmod: ${args[1]}: No such file`;
      if (/^[0-7]{3}$/.test(args[0])) {
        const map = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'];
        VFS.files[target].perm = '-' + [...args[0]].map(d => map[parseInt(d)]).join('');
        return `Updated ${args[1]} → ${VFS.files[target].perm}`;
      }
      return 'Try numeric mode like chmod 755 file';
    }
    case 'wc': {
      const flag = args.find(a => a.startsWith('-'));
      const fileArg = args.find(a => !a.startsWith('-'));
      const text = fileArg ? (VFS.files[resolvePath(fileArg)]?.content ?? '') : (stdinText ?? '');
      const lines = text ? text.split('\n').length : 0;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const chars = text.length;
      if (flag === '-l') return String(lines);
      if (flag === '-w') return String(words);
      if (flag === '-c') return String(chars);
      return `  ${lines}   ${words}  ${chars} ${fileArg || ''}`;
    }
    case 'grep': {
      const ci = args.includes('-i');
      const nonFlags = args.filter(a => !a.startsWith('-'));
      const pat = nonFlags[0] || '';
      const text = nonFlags[1] ? (VFS.files[resolvePath(nonFlags[1])]?.content ?? '') : (stdinText ?? '');
      const re = new RegExp(pat, ci ? 'i' : '');
      return text.split('\n').filter(l => re.test(l)).join('\n');
    }
    case 'sed': {
      const expr = args[0] || '';
      const fileArg = args[1];
      const text = fileArg ? (VFS.files[resolvePath(fileArg)]?.content ?? '') : (stdinText ?? '');
      const m = expr.match(/^s\/([^/]+)\/([^/]*)\/(g?)$/);
      if (!m) return 'Usage: sed "s/old/new/g" file';
      return text.replace(new RegExp(m[1], m[3]), m[2]);
    }
    case 'awk': {
      const expr = args[0] || '';
      const fileArg = args[1];
      const text = fileArg ? (VFS.files[resolvePath(fileArg)]?.content ?? '') : (stdinText ?? '');
      const colMatch = expr.match(/\$(\d+)/);
      const col = colMatch ? parseInt(colMatch[1]) - 1 : 0;
      return text.split('\n').map(l => l.trim().split(/\s+/)[col] || '').join('\n');
    }
    default:
      return `${cmd}: command not found (type 'help' for supported commands)`;
  }
}

function runLinuxCmd(cmdLine) {
  const inputEl = document.getElementById('term-input');
  const outEl = document.getElementById('term-output');
  const line = (cmdLine !== undefined ? cmdLine : inputEl.value).trim();
  if (!line) return;
  if (cmdLine === undefined) inputEl.value = '';

  if (line === 'clear') { outEl.innerHTML = ''; return; }

  const stages = line.split('|').map(s => s.trim());
  let output = null;
  for (const s of stages) {
    output = execSingleCmd(s, output);
  }

  outEl.innerHTML += `<div class="term-cmd"><span class="term-prompt">disha@rgpv:${VFS.cwd}$</span> ${escapeHtml(line)}</div>` +
    (output ? `<pre class="term-res">${escapeHtml(output)}</pre>` : '');
  outEl.scrollTop = outEl.scrollHeight;
}

function loadLinuxScript(key) {
  const s = LINUX_SCRIPTS[key];
  if (!s) return;
  document.getElementById('bash-code').value = s.code;
  document.getElementById('bash-input').value = s.input;
  runBashPreset(key);
}

function runBashPreset() {
  const code = document.getElementById('bash-code').value;
  const inp = (document.getElementById('bash-input').value || '').trim();
  const outEl = document.getElementById('bash-output');
  let output = '';

  if (code.includes('FLAG=0') && code.includes('N%i')) {
    const n = parseInt(inp);
    if (isNaN(n)) output = 'Enter a valid integer input!';
    else {
      let prime = n > 1;
      for (let i = 2; i <= Math.floor(n / 2); i++) if (n % i === 0) { prime = false; break; }
      output = `Enter number:\n> ${n}\n${n} is ${prime ? 'Prime' : 'Not Prime'}`;
    }
  } else if (code.includes('FACT=1')) {
    const n = parseInt(inp);
    if (isNaN(n) || n < 0) output = 'Enter a non-negative integer!';
    else {
      let f = 1;
      for (let i = 1; i <= n; i++) f *= i;
      output = `Enter number:\n> ${n}\nFactorial of ${n} = ${f}`;
    }
  } else if (code.includes('A=0; B=1')) {
    const n = parseInt(inp);
    if (isNaN(n) || n < 1) output = 'Enter positive terms count!';
    else {
      let a = 0, b = 1, res = n === 1 ? ['0'] : ['0', '1'];
      for (let i = 3; i <= n; i++) { const c = a + b; res.push(String(c)); a = b; b = c; }
      output = `Enter terms:\n> ${n}\n${res.join(' ')}`;
    }
  } else if (code.includes('wc -l')) {
    const target = resolvePath(inp || 'students.txt');
    const txt = VFS.files[target]?.content;
    if (txt === undefined) output = `File not found in virtual FS: ${inp} (try students.txt or notes.txt)`;
    else {
      const l = txt.split('\n').length;
      const w = txt.trim().split(/\s+/).length;
      const c = txt.length;
      output = `Enter filename:\n> ${inp}\nLines: ${l}\nWords: ${w}\nChars: ${c}`;
    }
  } else {
    // Generic echo interpreter for custom lines
    output = code.split('\n')
      .filter(l => l.trim().startsWith('echo'))
      .map(l => l.replace(/^.*echo\s+(-n\s+)?["']?|["']?$/g, ''))
      .join('\n') || 'Script syntax checked! Use one of the lab templates or terminal above.';
  }

  outEl.textContent = output;
}
