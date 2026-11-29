// ============================================================
// RGPV Study App — Answer Rechecker & Exam Verification Lab
// ============================================================

const EXAM_CHECKLISTS = {
  toc: [
    'DFA check: Does EVERY state have an outgoing arrow for EVERY symbol in Σ?',
    'DFA test: Did I trace at least 2 valid strings (accepted) and 2 invalid strings (rejected)?',
    'NFA → DFA: Did I take ε-closure properly for start state and after every transition?',
    'CNF check: Are ALL rules strictly A → BC (2 non-terminals) or A → a (1 terminal)? No ε or unit rules!',
    'PDA check: Did I clearly specify stack alphabet Γ, start stack symbol Z0, and acceptance mode?'
  ],
  dbms: [
    'ER Diagram: Entities in Rectangles, Attributes in Ellipses, Relationships in Diamonds, Weak Entities double-bordered?',
    'Candidate Key check: Does X⁺ actually cover ALL attributes of relation R, and is it minimal?',
    'Normalization check: In BCNF, is the LHS of EVERY non-trivial FD a superkey?',
    'Precedence Graph: Did I check RW, WR, and WW conflicts between DIFFERENT transactions on the SAME item?',
    'SQL check: Are aggregate filters using HAVING (after GROUP BY) instead of WHERE?'
  ],
  cyber: [
    'RSA check: Are p and q prime? Is gcd(e, φ(n)) = 1? Does (d × e) mod φ(n) equal 1?',
    'RSA round-trip: Did I verify that (Mᵉ mod n)ᵈ mod n returns the exact original M?',
    'Symmetric vs Asymmetric: AES/DES = Same key (fast); RSA/ECC = Public/Private pair.',
    'IT Act 2000: 43 (Access), 66 (Hacking), 66C (ID theft), 66D (Impersonation), 67 (Obscene), 72 (Breach).',
    'Web attacks: Parameterized queries fix SQLi; Output encoding/sanitization fixes XSS.'
  ],
  iwt: [
    'HTML check: Are all tags closed properly, and form inputs have name attributes?',
    'CSS Box Model: Total width (content-box) = width + padding(L+R) + border(L+R) + margin(L+R).',
    'PHP check: Does every line end with semicolon ; and session scripts start with session_start()?',
    'XML check: Single root element, case-sensitive matching tags, all attribute values quoted.',
    'JS validation: Prevents form submission by returning false or calling e.preventDefault().'
  ],
  linux: [
    'Shell script: First line is #!/bin/bash and NO spaces around = in variable assignment (N=5, not N = 5).',
    'Spacing in [ ]: Spaces MUST exist inside brackets: if [ $a -eq $b ]; then ... fi.',
    'Numeric vs String ops: Use -eq/-gt/-lt for numbers; = and != for strings.',
    'chmod check: 4=Read, 2=Write, 1=Execute. User | Group | Others order.',
    'grep/sed/awk: Check quotes and -i / -r / g flags properly.'
  ]
};

function renderVerifier() {
  const subj = APP.subjectByPage.verifier || 'toc';
  const tabsEl = document.getElementById('verifier-subject-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = APP_DATA.subjects.map(s =>
    `<button class="subject-tab ${s.id === subj ? 'active' : ''}"
      style="${s.id === subj ? `background:${s.color}` : ''}"
      onclick="switchVerifierSubject('${s.id}')">${s.icon} ${s.name}</button>`
  ).join('');

  const host = document.getElementById('verifier-workspace');
  if (!host) return;

  let toolHTML = '';
  if (subj === 'toc') toolHTML = buildTOCVerifierHTML();
  else if (subj === 'dbms') toolHTML = buildDBMSVerifierHTML();
  else if (subj === 'cyber') toolHTML = buildCyberVerifierHTML();
  else if (subj === 'linux') toolHTML = buildLinuxVerifierHTML();
  else if (subj === 'iwt') toolHTML = buildIWTVerifierHTML();

  const checks = EXAM_CHECKLISTS[subj] || [];
  const checklistHTML = `
    <div class="verifier-card" style="margin-top:20px">
      <h3>✅ Pre-Submit Exam Confidence Checklist</h3>
      <p class="verifier-sub">Tick off these sanity checks before finalizing your answer in the exam:</p>
      <div class="checklist-items">
        ${checks.map((c, idx) => `
          <label class="checklist-row">
            <input type="checkbox" onchange="this.parentElement.classList.toggle('checked', this.checked)">
            <span>${escapeHtml(c)}</span>
          </label>`).join('')}
      </div>
    </div>`;

  host.innerHTML = toolHTML + checklistHTML;

  // Trigger initial run for immediate clarity
  if (subj === 'toc') { runDFATest(); checkCFGGrammar(); }
  if (subj === 'dbms') { runDBMSClosure(); runScheduleCheck(); }
  if (subj === 'cyber') { runRSAVerify(); }
  if (subj === 'linux') { syncChmodFromBoxes(); }
  if (subj === 'iwt') { runIWTVerify(); }
}

function switchVerifierSubject(subj) {
  APP.subjectByPage.verifier = subj;
  renderVerifier();
}

// ---------------- TOC VERIFIERS ----------------
function buildTOCVerifierHTML() {
  return `
    <div class="verifier-grid">
      <div class="verifier-card">
        <h3>⚙️ DFA String Trace Verifier</h3>
        <p class="verifier-sub">Verify whether a string is accepted/rejected step-by-step.</p>
        <label class="v-label">Choose Standard RGPV DFA Preset:</label>
        <select id="dfa-preset" class="v-input" onchange="runDFATest()">
          <option value="div3">Binary number divisible by 3 (RGPV PYQ!)</option>
          <option value="ends01">Strings over {0,1} ending with "01"</option>
          <option value="even0">Strings over {0,1} with EVEN number of 0s</option>
        </select>
        <label class="v-label">Test Input String (0s and 1s):</label>
        <div style="display:flex;gap:8px">
          <input id="dfa-input" class="v-input" value="110" placeholder="e.g. 110" oninput="runDFATest()">
          <button class="btn btn-primary" onclick="runDFATest()">Verify</button>
        </div>
        <div id="dfa-result" class="v-output"></div>
      </div>

      <div class="verifier-card">
        <h3>📐 CNF / GNF Grammar Checker</h3>
        <p class="verifier-sub">Paste your converted CFG productions to verify normal form rules.</p>
        <label class="v-label">Target Normal Form:</label>
        <select id="cfg-mode" class="v-input" onchange="checkCFGGrammar()">
          <option value="CNF">CNF (A → BC or A → a)</option>
          <option value="GNF">GNF (A → aα, terminal first)</option>
        </select>
        <label class="v-label">Productions (uppercase=non-terminal, lowercase=terminal):</label>
        <textarea id="cfg-rules" class="v-input" rows="4">S -> AB | a
A -> BC | b
B -> a
C -> b</textarea>
        <button class="btn btn-primary" style="margin-top:8px" onclick="checkCFGGrammar()">Check Grammar</button>
        <div id="cfg-result" class="v-output"></div>
      </div>
    </div>`;
}

function runDFATest() {
  const preset = document.getElementById('dfa-preset')?.value;
  const input = (document.getElementById('dfa-input')?.value || '').trim();
  const out = document.getElementById('dfa-result');
  if (!out) return;

  if (!/^[01]*$/.test(input)) {
    out.innerHTML = `<span class="v-fail">❌ Enter only binary symbols 0 and 1.</span>`;
    return;
  }

  const DFAS = {
    div3: {
      start: 'q0', accept: new Set(['q0']),
      trans: { q0: { '0': 'q0', '1': 'q1' }, q1: { '0': 'q2', '1': 'q0' }, q2: { '0': 'q1', '1': 'q2' } },
      note: (s) => s ? `Decimal(${s}) = ${parseInt(s, 2)} → ${parseInt(s, 2)} % 3 = ${parseInt(s, 2) % 3}` : 'Empty string (0 % 3 = 0)'
    },
    ends01: {
      start: 'q0', accept: new Set(['q2']),
      trans: { q0: { '0': 'q1', '1': 'q0' }, q1: { '0': 'q1', '1': 'q2' }, q2: { '0': 'q1', '1': 'q0' } },
      note: (s) => `Ends with "01"? ${s.endsWith('01') ? 'Yes' : 'No'}`
    },
    even0: {
      start: 'qEven', accept: new Set(['qEven']),
      trans: { qEven: { '0': 'qOdd', '1': 'qEven' }, qOdd: { '0': 'qEven', '1': 'qOdd' } },
      note: (s) => `Zero count = ${(s.match(/0/g) || []).length}`
    }
  };

  const dfa = DFAS[preset];
  let state = dfa.start;
  const trace = [state];
  for (const ch of input) {
    const next = dfa.trans[state][ch];
    trace.push(`--(${ch})--> ${next}`);
    state = next;
  }
  const ok = dfa.accept.has(state);
  out.innerHTML = `
    <div class="${ok ? 'v-pass' : 'v-fail'}">
      <strong>${ok ? '✅ ACCEPTED' : '❌ REJECTED'}</strong> (Final State: ${state})
    </div>
    <div class="v-trace">Trace: ${trace.join(' ')}</div>
    <div style="font-size:0.78rem;color:var(--text2);margin-top:4px">Sanity check: ${dfa.note(input)}</div>`;
}

function checkCFGGrammar() {
  const mode = document.getElementById('cfg-mode')?.value || 'CNF';
  const raw = document.getElementById('cfg-rules')?.value || '';
  const out = document.getElementById('cfg-result');
  if (!out) return;

  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  const errors = [];
  let count = 0;

  lines.forEach(line => {
    const parts = line.split('->');
    if (parts.length !== 2) { errors.push(`Invalid syntax: "${line}" (use A -> BC)`); return; }
    const lhs = parts[0].trim();
    if (!/^[A-Z][0-9']*$/.test(lhs)) { errors.push(`LHS "${lhs}" must be a single non-terminal`); }
    const alts = parts[1].split('|').map(a => a.trim()).filter(Boolean);
    alts.forEach(rhs => {
      count++;
      if (rhs === 'ε' || rhs === 'eps' || rhs === '^') {
        if (lhs !== 'S') errors.push(`${lhs} → ${rhs}: ε-production not allowed in ${mode} (except S → ε if needed)`);
        return;
      }
      if (mode === 'CNF') {
        const isTwoNT = /^[A-Z]{2}$/.test(rhs);
        const isOneT = /^[a-z0-9]$/.test(rhs);
        if (!isTwoNT && !isOneT) {
          errors.push(`${lhs} → ${rhs}: Violates CNF (must be 2 Non-Terminals OR 1 terminal)`);
        }
      } else {
        const isGNF = /^[a-z0-9][A-Z]*$/.test(rhs);
        if (!isGNF) {
          errors.push(`${lhs} → ${rhs}: Violates GNF (must start with 1 terminal followed by 0+ Non-Terminals)`);
        }
      }
    });
  });

  if (!count) { out.innerHTML = `<span class="v-fail">Enter productions above.</span>`; return; }
  if (!errors.length) {
    out.innerHTML = `<div class="v-pass">✅ Valid ${mode}! All ${count} production(s) strictly follow ${mode} rules.</div>`;
  } else {
    out.innerHTML = `<div class="v-fail">❌ Found ${errors.length} issue(s):<ul style="margin:6px 0 0 18px">${errors.map(e => `<li>${escapeHtml(e)}</li>`).join('')}</ul></div>`;
  }
}

// ---------------- DBMS VERIFIERS ----------------
function buildDBMSVerifierHTML() {
  return `
    <div class="verifier-grid">
      <div class="verifier-card">
        <h3>🔑 Closure (X⁺), Candidate Keys & Normal Form</h3>
        <p class="verifier-sub">Verify attribute closures, candidate keys, and BCNF/3NF/2NF checks!</p>
        <label class="v-label">Relation Attributes (comma-separated):</label>
        <input id="dbms-attrs" class="v-input" value="A,B,C,D,E">
        <label class="v-label">Functional Dependencies (separated by ; or newline):</label>
        <input id="dbms-fds" class="v-input" value="A->BC; CD->E; B->D; E->A">
        <label class="v-label">Find Closure of Attribute(s):</label>
        <div style="display:flex;gap:8px">
          <input id="dbms-target" class="v-input" value="A">
          <button class="btn btn-primary" onclick="runDBMSClosure()">Verify</button>
        </div>
        <div id="dbms-closure-out" class="v-output"></div>
      </div>

      <div class="verifier-card">
        <h3>🔄 Conflict Serializability & Precedence Graph</h3>
        <p class="verifier-sub">Enter schedule ops like <code>R1(X) W2(X) W1(X)</code> to detect cycles.</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          <button class="chip" onclick="document.getElementById('sched-input').value='R1(X) R2(X) W1(X) W2(X)';runScheduleCheck()">Cycle Preset</button>
          <button class="chip" onclick="document.getElementById('sched-input').value='R1(X) W1(X) R2(X) W2(X) R1(Y) W1(Y)';runScheduleCheck()">Serializable Preset</button>
        </div>
        <div style="display:flex;gap:8px">
          <input id="sched-input" class="v-input" value="R1(X) W2(X) R2(Y) W1(Y)">
          <button class="btn btn-primary" onclick="runScheduleCheck()">Check</button>
        </div>
        <div id="sched-out" class="v-output"></div>
      </div>
    </div>`;
}

function computeClosure(seedSet, fds) {
  const res = new Set(seedSet);
  const steps = [`Start: {${[...res].sort().join(', ')}}`];
  let changed = true;
  while (changed) {
    changed = false;
    for (const fd of fds) {
      if (fd.lhs.every(a => res.has(a))) {
        const added = [];
        for (const r of fd.rhs) {
          if (!res.has(r)) { res.add(r); added.push(r); changed = true; }
        }
        if (added.length) {
          steps.push(`Apply ${fd.lhs.join('')} → ${fd.rhs.join('')}: add {${added.join(', ')}} ⇒ {${[...res].sort().join(', ')}}`);
        }
      }
    }
  }
  return { closure: res, steps };
}

function runDBMSClosure() {
  const attrsRaw = document.getElementById('dbms-attrs')?.value || '';
  const fdsRaw = document.getElementById('dbms-fds')?.value || '';
  const targetRaw = document.getElementById('dbms-target')?.value || '';
  const out = document.getElementById('dbms-closure-out');
  if (!out) return;

  const attrs = [...new Set(attrsRaw.split(/[,\s]+/).map(s => s.trim().toUpperCase()).filter(Boolean))];
  const fds = fdsRaw.split(/[;\n]+/).map(s => s.trim()).filter(Boolean).map(line => {
    const [l, r] = line.split('->').map(x => (x || '').replace(/[^A-Za-z]/g, '').toUpperCase());
    return { lhs: [...l], rhs: [...r] };
  }).filter(f => f.lhs.length && f.rhs.length);

  const seed = [...targetRaw.replace(/[^A-Za-z]/g, '').toUpperCase()];
  if (!attrs.length || !seed.length) { out.innerHTML = `<span class="v-fail">Provide attributes and target.</span>`; return; }

  const { closure, steps } = computeClosure(seed, fds);
  const isSuper = attrs.every(a => closure.has(a));

  // Find candidate keys (if attrs <= 8, exact power set BFS by size)
  const candKeys = [];
  if (attrs.length <= 10) {
    const subsets = [[]];
    for (const a of attrs) {
      const len = subsets.length;
      for (let i = 0; i < len; i++) subsets.push([...subsets[i], a]);
    }
    subsets.sort((a, b) => a.length - b.length);
    for (const sub of subsets) {
      if (!sub.length) continue;
      if (candKeys.some(ck => ck.every(k => sub.includes(k)))) continue;
      const cl = computeClosure(sub, fds).closure;
      if (attrs.every(a => cl.has(a))) candKeys.push(sub);
    }
  }

  // Normal form check
  const primeAttrs = new Set(candKeys.flat());
  let violatesBCNF = [], violates3NF = [], violates2NF = [];
  fds.forEach(fd => {
    const trivial = fd.rhs.every(r => fd.lhs.includes(r));
    if (trivial) return;
    const lhsCl = computeClosure(fd.lhs, fds).closure;
    const lhsIsSuper = attrs.every(a => lhsCl.has(a));
    if (!lhsIsSuper) {
      violatesBCNF.push(`${fd.lhs.join('')}→${fd.rhs.join('')}`);
      const rhsNonPrime = fd.rhs.filter(r => !primeAttrs.has(r));
      if (rhsNonPrime.length) {
        violates3NF.push(`${fd.lhs.join('')}→${fd.rhs.join('')}`);
        const isProperSubsetOfCK = candKeys.some(ck => fd.lhs.length < ck.length && fd.lhs.every(a => ck.includes(a)));
        if (isProperSubsetOfCK) violates2NF.push(`${fd.lhs.join('')}→${fd.rhs.join('')}`);
      }
    }
  });

  const highestNF = !violatesBCNF.length ? 'BCNF' : !violates3NF.length ? '3NF' : !violates2NF.length ? '2NF' : '1NF';

  out.innerHTML = `
    <div class="v-pass"><strong>(${seed.join('')})⁺ = { ${[...closure].sort().join(', ')} }</strong> ${isSuper ? '— Superkey ✓' : ''}</div>
    <div class="v-trace">${steps.map(s => `• ${escapeHtml(s)}`).join('<br>')}</div>
    <div style="margin-top:8px;font-size:0.84rem">
      <strong>Candidate Keys:</strong> ${candKeys.length ? candKeys.map(c => `{${c.join('')}}`).join(', ') : 'None found'}<br>
      <strong>Highest Normal Form:</strong> <span class="badge badge-year">${highestNF}</span>
      ${violatesBCNF.length ? `<div style="color:var(--warning);font-size:0.78rem;margin-top:4px">BCNF violations: ${violatesBCNF.join(', ')}</div>` : ''}
    </div>`;
}

function runScheduleCheck() {
  const raw = document.getElementById('sched-input')?.value || '';
  const out = document.getElementById('sched-out');
  if (!out) return;

  const ops = [];
  const regex = /([RWrw])\s*(\d+)\s*\(\s*([A-Za-z0-9_]+)\s*\)/g;
  let m;
  while ((m = regex.exec(raw)) !== null) {
    ops.push({ type: m[1].toUpperCase(), tx: 'T' + m[2], item: m[3].toUpperCase(), idx: ops.length });
  }
  if (ops.length < 2) {
    out.innerHTML = `<span class="v-fail">Enter operations like R1(X) W2(X) W1(X)</span>`;
    return;
  }

  const txs = [...new Set(ops.map(o => o.tx))];
  const edges = new Map();
  txs.forEach(t => edges.set(t, new Set()));
  const conflicts = [];

  for (let i = 0; i < ops.length; i++) {
    for (let j = i + 1; j < ops.length; j++) {
      const a = ops[i], b = ops[j];
      if (a.tx !== b.tx && a.item === b.item && (a.type === 'W' || b.type === 'W')) {
        edges.get(a.tx).add(b.tx);
        conflicts.push(`${a.tx} → ${b.tx} (${a.type}${a.tx.slice(1)}(${a.item}) before ${b.type}${b.tx.slice(1)}(${b.item}))`);
      }
    }
  }

  // Topological sort to check cycle
  const indeg = new Map(txs.map(t => [t, 0]));
  edges.forEach(tos => tos.forEach(to => indeg.set(to, (indeg.get(to) || 0) + 1)));
  const q = txs.filter(t => indeg.get(t) === 0);
  const order = [];
  while (q.length) {
    const u = q.shift();
    order.push(u);
    edges.get(u).forEach(v => {
      indeg.set(v, indeg.get(v) - 1);
      if (indeg.get(v) === 0) q.push(v);
    });
  }
  const serializable = order.length === txs.length;

  // Draw mini SVG precedence graph
  const n = txs.length;
  const cx = 160, cy = 80, r = 52;
  const pos = {};
  txs.forEach((t, idx) => {
    const ang = (2 * Math.PI * idx / n) - Math.PI / 2;
    pos[t] = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
  });
  let svgEdges = '';
  edges.forEach((tos, from) => {
    tos.forEach(to => {
      const p1 = pos[from], p2 = pos[to];
      svgEdges += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${serializable ? '#a5d6ff' : '#ff7b72'}" stroke-width="2" marker-end="url(#arrow)"/>`;
    });
  });
  const svgNodes = txs.map(t => `
    <circle cx="${pos[t].x}" cy="${pos[t].y}" r="16" fill="#ea2845"/>
    <text x="${pos[t].x}" y="${pos[t].y + 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="bold">${t}</text>`).join('');

  out.innerHTML = `
    <div class="${serializable ? 'v-pass' : 'v-fail'}">
      <strong>${serializable ? '✅ Conflict Serializable!' : '❌ Cycle Detected — NOT Conflict Serializable!'}</strong>
      ${serializable ? `<div style="font-size:0.8rem">Equivalent Serial Order: <strong>${order.join(' → ')}</strong></div>` : ''}
    </div>
    <svg width="320" height="160" viewBox="0 0 320 160" style="display:block;margin:8px auto;background:var(--soot);border:1px solid var(--seam);border-radius:14px">
      <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="20" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="${serializable ? '#a5d6ff' : '#ff7b72'}"/></marker></defs>
      ${svgEdges}${svgNodes}
    </svg>
    <div class="v-trace">${conflicts.length ? conflicts.slice(0, 6).join('<br>') : 'No conflicting operations.'}</div>`;
}

// ---------------- CYBER VERIFIER ----------------
function buildCyberVerifierHTML() {
  return `
    <div class="verifier-card">
      <h3>🔐 RSA Numerical Verifier (Step-by-Step)</h3>
      <p class="verifier-sub">Enter p, q, e, and plaintext number M to verify your hand calculation!</p>
      <div class="rsa-inputs">
        <div><label class="v-label">Prime p</label><input type="number" id="rsa-p" class="v-input" value="5" oninput="runRSAVerify()"></div>
        <div><label class="v-label">Prime q</label><input type="number" id="rsa-q" class="v-input" value="11" oninput="runRSAVerify()"></div>
        <div><label class="v-label">Public e</label><input type="number" id="rsa-e" class="v-input" value="3" oninput="runRSAVerify()"></div>
        <div><label class="v-label">Message M (&lt; n)</label><input type="number" id="rsa-m" class="v-input" value="9" oninput="runRSAVerify()"></div>
      </div>
      <button class="btn btn-primary" style="margin-top:10px" onclick="runRSAVerify()">Calculate &amp; Verify</button>
      <div id="rsa-out" class="v-output"></div>
    </div>`;
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) if (num % i === 0) return false;
  return true;
}
function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function modPow(base, exp, mod) {
  let res = 1n, b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod);
  while (e > 0n) {
    if (e % 2n === 1n) res = (res * b) % m;
    b = (b * b) % m;
    e /= 2n;
  }
  return Number(res);
}

function runRSAVerify() {
  const p = parseInt(document.getElementById('rsa-p')?.value);
  const q = parseInt(document.getElementById('rsa-q')?.value);
  const e = parseInt(document.getElementById('rsa-e')?.value);
  const M = parseInt(document.getElementById('rsa-m')?.value);
  const out = document.getElementById('rsa-out');
  if (!out) return;

  if (!isPrime(p) || !isPrime(q) || p === q) {
    out.innerHTML = `<span class="v-fail">❌ p and q must be two distinct prime numbers!</span>`;
    return;
  }
  const n = p * q;
  const phi = (p - 1) * (q - 1);
  if (e <= 1 || e >= phi || gcd(e, phi) !== 1) {
    out.innerHTML = `<span class="v-fail">❌ Invalid e! Must satisfy 1 &lt; e &lt; ${phi} and gcd(e, ${phi}) = 1.</span>`;
    return;
  }
  if (isNaN(M) || M < 0 || M >= n) {
    out.innerHTML = `<span class="v-fail">❌ Message M must satisfy 0 ≤ M &lt; n (${n}).</span>`;
    return;
  }

  let d = 1;
  while ((d * e) % phi !== 1) d++;
  const C = modPow(M, e, n);
  const dec = modPow(C, d, n);

  out.innerHTML = `
    <div class="v-pass">✅ Valid RSA Keys &amp; Verified Round-Trip: ${M} → ${C} → ${dec}</div>
    <div class="v-trace">
      1. <strong>n = p × q</strong> = ${p} × ${q} = <strong>${n}</strong><br>
      2. <strong>φ(n) = (p-1)(q-1)</strong> = ${p - 1} × ${q - 1} = <strong>${phi}</strong><br>
      3. <strong>Public Key (e, n)</strong> = <strong>(${e}, ${n})</strong> [gcd(${e}, ${phi}) = 1 ✓]<br>
      4. <strong>Private Key d</strong>: (${d} × ${e}) mod ${phi} = ${(d * e) % phi} ⇒ <strong>(${d}, ${n})</strong><br>
      5. <strong>Encryption:</strong> C = ${M}^${e} mod ${n} = <strong>${C}</strong><br>
      6. <strong>Decryption Check:</strong> M = ${C}^${d} mod ${n} = <strong>${dec}</strong> ${dec === M ? '✓ Matches original M!' : ''}
    </div>`;
}

// ---------------- LINUX VERIFIER ----------------
function buildLinuxVerifierHTML() {
  return `
    <div class="verifier-card">
      <h3>🐧 Interactive chmod Permission Verifier</h3>
      <p class="verifier-sub">Click permissions OR type numeric mode (e.g. 755, 644) to recheck your Linux permission answers.</p>
      <div class="chmod-grid">
        ${['User (Owner)', 'Group', 'Others'].map((role, rIdx) => `
          <div class="chmod-col">
            <div style="font-weight:700;margin-bottom:8px">${role}</div>
            <label><input type="checkbox" id="cm-${rIdx}-4" ${[true,true,true][rIdx] ? 'checked' : ''} onchange="syncChmodFromBoxes()"> Read (4)</label>
            <label><input type="checkbox" id="cm-${rIdx}-2" ${[true,false,false][rIdx] ? 'checked' : ''} onchange="syncChmodFromBoxes()"> Write (2)</label>
            <label><input type="checkbox" id="cm-${rIdx}-1" ${[true,true,true][rIdx] ? 'checked' : ''} onchange="syncChmodFromBoxes()"> Execute (1)</label>
          </div>`).join('')}
      </div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:14px;flex-wrap:wrap">
        <label style="font-size:0.85rem">Numeric: <input id="chmod-num" class="v-input" style="width:90px;display:inline-block" value="755" maxlength="3" oninput="syncChmodFromNum()"></label>
        <div id="chmod-out" class="v-output" style="flex:1;margin-top:0"></div>
      </div>
    </div>`;
}

function syncChmodFromBoxes() {
  let num = '', sym = '-';
  for (let r = 0; r < 3; r++) {
    let val = 0;
    [4, 2, 1].forEach((bit, bIdx) => {
      const ch = document.getElementById(`cm-${r}-${bit}`)?.checked;
      if (ch) val += bit;
      sym += ch ? ['r', 'w', 'x'][bIdx] : '-';
    });
    num += val;
  }
  const numEl = document.getElementById('chmod-num');
  if (numEl) numEl.value = num;
  const out = document.getElementById('chmod-out');
  if (out) out.innerHTML = `<span class="v-pass"><strong>chmod ${num} file</strong>  →  <code>${sym}</code></span>`;
}

function syncChmodFromNum() {
  const val = (document.getElementById('chmod-num')?.value || '').trim();
  if (!/^[0-7]{3}$/.test(val)) return;
  for (let r = 0; r < 3; r++) {
    const d = parseInt(val[r]);
    document.getElementById(`cm-${r}-4`).checked = Boolean(d & 4);
    document.getElementById(`cm-${r}-2`).checked = Boolean(d & 2);
    document.getElementById(`cm-${r}-1`).checked = Boolean(d & 1);
  }
  syncChmodFromBoxes();
}

// ---------------- IWT VERIFIER ----------------
function buildIWTVerifierHTML() {
  return `
    <div class="verifier-grid">
      <div class="verifier-card">
        <h3>📦 CSS Box Model Size Calculator</h3>
        <p class="verifier-sub">Verify rendered element width under <code>content-box</code> vs <code>border-box</code>.</p>
        <div class="rsa-inputs">
          <div><label class="v-label">width (px)</label><input type="number" id="bm-w" class="v-input" value="200" oninput="runIWTVerify()"></div>
          <div><label class="v-label">padding (px)</label><input type="number" id="bm-p" class="v-input" value="20" oninput="runIWTVerify()"></div>
          <div><label class="v-label">border (px)</label><input type="number" id="bm-b" class="v-input" value="5" oninput="runIWTVerify()"></div>
          <div><label class="v-label">margin (px)</label><input type="number" id="bm-m" class="v-input" value="10" oninput="runIWTVerify()"></div>
        </div>
        <div id="bm-out" class="v-output"></div>
      </div>

      <div class="verifier-card">
        <h3>🎯 CSS Specificity Verifier</h3>
        <p class="verifier-sub">Compare selectors like <code>#nav .item > a:hover</code></p>
        <input id="spec-sel" class="v-input" value="#header .nav-list li.active a:hover" oninput="runIWTVerify()">
        <div id="spec-out" class="v-output"></div>
      </div>
    </div>`;
}

function runIWTVerify() {
  const w = parseInt(document.getElementById('bm-w')?.value) || 0;
  const p = parseInt(document.getElementById('bm-p')?.value) || 0;
  const b = parseInt(document.getElementById('bm-b')?.value) || 0;
  const m = parseInt(document.getElementById('bm-m')?.value) || 0;
  const bmOut = document.getElementById('bm-out');
  if (bmOut) {
    const contentBoxW = w + 2 * p + 2 * b;
    const totalWithMargin = contentBoxW + 2 * m;
    bmOut.innerHTML = `
      <div class="v-trace">
        <strong>content-box</strong> visible box width: ${w} + 2(${p}) + 2(${b}) = <strong>${contentBoxW}px</strong> (+ ${2 * m}px margin = ${totalWithMargin}px)<br>
        <strong>border-box</strong> visible box width: <strong>${w}px</strong> (content shrinks to ${Math.max(0, w - 2 * p - 2 * b)}px)
      </div>`;
  }

  const sel = (document.getElementById('spec-sel')?.value || '').trim();
  const specOut = document.getElementById('spec-out');
  if (specOut) {
    const ids = (sel.match(/#[A-Za-z0-9_-]+/g) || []).length;
    const classes = (sel.match(/\.[A-Za-z0-9_-]+|\[[^\]]+\]|:[A-Za-z0-9_-]+/g) || []).length;
    const cleaned = sel.replace(/#[A-Za-z0-9_-]+|\.[A-Za-z0-9_-]+|\[[^\]]+\]|::?[A-Za-z0-9_-]+/g, ' ');
    const elems = (cleaned.match(/\b[A-Za-z][A-Za-z0-9]*\b/g) || []).length;
    specOut.innerHTML = `<div class="v-pass">Specificity Score: <strong>(0, ${ids}, ${classes}, ${elems})</strong> → IDs: ${ids}, Class/Attr/Pseudo: ${classes}, Elements: ${elems}</div>`;
  }
}
