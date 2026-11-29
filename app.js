// ============================================================
// RGPV Study App — Main Application Logic (v2 Complete)
// ============================================================

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const APP = {
  currentPage: 'dashboard',
  subjectByPage: {
    notes: 'toc',
    quiz: 'toc',
    pyq: 'toc',
    flashcards: 'all',
    tricks: 'all',
    mindmaps: 'toc',
    verifier: 'toc'
  },
  currentUnit: 0,
  currentTopic: 0,
  notesFullUnit: false,
  studiedNotes: JSON.parse(localStorage.getItem('rgpv_studied_notes') || '{}'),
  currentQuizIdx: 0,
  currentFlashcardIdx: 0,
  flashcardFlipped: false,
  fcDueOnly: false,
  quizScore: 0,
  quizAnswered: false,
  timerInterval: null,
  timerSeconds: 25 * 60,
  timerRunning: false,
  timerMode: 'focus',
  timerSession: 0,
  bookmarks: JSON.parse(localStorage.getItem('rgpv_bookmarks') || '[]'),
  progress: JSON.parse(localStorage.getItem('rgpv_progress') || '{}'),
  quizHistory: JSON.parse(localStorage.getItem('rgpv_quiz_history') || '{}'),
  personalNotes: JSON.parse(localStorage.getItem('rgpv_notes') || '[]'),
  srs: JSON.parse(localStorage.getItem('rgpv_srs') || '{}'),
  theme: localStorage.getItem('rgpv_theme') || 'dark',
  sessions: JSON.parse(localStorage.getItem('rgpv_sessions') || '[]'),

  topics: [
    { id: 'toc-dfa', subject: 'toc', name: 'DFA & NFA basics' },
    { id: 'toc-ndfa-dfa', subject: 'toc', name: 'NFA → DFA conversion' },
    { id: 'toc-minimization', subject: 'toc', name: 'DFA Minimization' },
    { id: 'toc-moore-mealy', subject: 'toc', name: 'Moore & Mealy Machines' },
    { id: 'toc-regex', subject: 'toc', name: 'Regular Expressions & Arden\'s Theorem' },
    { id: 'toc-pumping', subject: 'toc', name: 'Pumping Lemma' },
    { id: 'toc-cfg', subject: 'toc', name: 'CFG & Chomsky Hierarchy' },
    { id: 'toc-cnf-gnf', subject: 'toc', name: 'CNF & GNF Conversion' },
    { id: 'toc-pda', subject: 'toc', name: 'Pushdown Automata (PDA)' },
    { id: 'toc-tm', subject: 'toc', name: 'Turing Machines & Computability' },

    { id: 'dbms-arch', subject: 'dbms', name: '3-Schema Architecture' },
    { id: 'dbms-er', subject: 'dbms', name: 'ER Model & ER Diagrams' },
    { id: 'dbms-relational', subject: 'dbms', name: 'Relational Algebra (σ, π, ⋈)' },
    { id: 'dbms-sql', subject: 'dbms', name: 'SQL — DDL, DML, DCL, TCL' },
    { id: 'dbms-normalization', subject: 'dbms', name: 'Normalization (1NF to BCNF)' },
    { id: 'dbms-fd', subject: 'dbms', name: 'Functional Dependencies & Armstrong\'s Axioms' },
    { id: 'dbms-acid', subject: 'dbms', name: 'ACID Properties' },
    { id: 'dbms-concurrency', subject: 'dbms', name: 'Concurrency Control (2PL)' },
    { id: 'dbms-serializability', subject: 'dbms', name: 'Serializability & Precedence Graph' },
    { id: 'dbms-btree', subject: 'dbms', name: 'B-Tree & B+ Tree Indexing' },

    { id: 'cyber-cia', subject: 'cyber', name: 'CIA Triad & Security Concepts' },
    { id: 'cyber-malware', subject: 'cyber', name: 'Malware Types (Virus, Worm, Trojan)' },
    { id: 'cyber-crypto', subject: 'cyber', name: 'Cryptography (Symmetric/Asymmetric)' },
    { id: 'cyber-rsa', subject: 'cyber', name: 'RSA Algorithm' },
    { id: 'cyber-hash', subject: 'cyber', name: 'Hash Functions (MD5, SHA)' },
    { id: 'cyber-attacks', subject: 'cyber', name: 'Cyber Attacks (Phishing, XSS, SQLi, DDoS)' },
    { id: 'cyber-firewall', subject: 'cyber', name: 'Firewalls & IDS' },
    { id: 'cyber-itact', subject: 'cyber', name: 'IT Act 2000 & Cyber Laws' },

    { id: 'iwt-http', subject: 'iwt', name: 'HTTP Protocol & Web Basics' },
    { id: 'iwt-html5', subject: 'iwt', name: 'HTML5 & Semantic Tags' },
    { id: 'iwt-css', subject: 'iwt', name: 'CSS3 (Box Model, Selectors, Flexbox)' },
    { id: 'iwt-js', subject: 'iwt', name: 'JavaScript & DOM Manipulation' },
    { id: 'iwt-ajax', subject: 'iwt', name: 'AJAX & JSON' },
    { id: 'iwt-php', subject: 'iwt', name: 'PHP Basics & MySQL CRUD' },
    { id: 'iwt-session', subject: 'iwt', name: 'Sessions & Cookies in PHP' },
    { id: 'iwt-xml', subject: 'iwt', name: 'XML, DTD & XPath' },

    { id: 'linux-arch', subject: 'linux', name: 'Linux Architecture' },
    { id: 'linux-filesystem', subject: 'linux', name: 'File System & Hierarchy' },
    { id: 'linux-commands', subject: 'linux', name: 'Essential Commands (ls, cp, mv, grep, sed, awk)' },
    { id: 'linux-permissions', subject: 'linux', name: 'File Permissions & chmod' },
    { id: 'linux-process', subject: 'linux', name: 'Process Management (ps, kill, top)' },
    { id: 'linux-scripting', subject: 'linux', name: 'Shell Scripting (if, for, while, case)' },
    { id: 'linux-users', subject: 'linux', name: 'User Management & ACL' },
    { id: 'linux-scripts', subject: 'linux', name: 'Lab Scripts (Prime, Factorial, Fibonacci)' }
  ]
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 350);
    }
  }, 600);

  applyTheme();
  initHeroStars();
  renderDashboard();
  renderProgress();
  renderFlashcards();
  renderQuiz();
  startQuiz(APP.subjectByPage.quiz);
  renderPYQ();
  renderTricks();
  renderNotes();
  renderBookmarks();
  renderPersonalNotes();
  if (typeof renderMindMaps === 'function') renderMindMaps();
  if (typeof renderVerifier === 'function') renderVerifier();
  if (typeof renderPlayground === 'function') renderPlayground();
  updateCountdown();
  initPomodoro();
  renderAnalytics();
  attachEvents();

  // Support PWA shortcut hash deep-links (e.g. #quiz, #verifier)
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    navigate(hash);
  }
});

// ============================================================
// NAVIGATION
// ============================================================
function closeMobileDrawer() {
  document.getElementById('mobile-drawer')?.classList.remove('open');
}

function closeToolsMenu() {
  document.getElementById('tools-menu')?.classList.remove('open');
}

function navigate(page, extra = {}) {
  closeToolsMenu();
  closeMobileDrawer();

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link-btn').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.mobile-bottom-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mnav === page);
  });

  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  document.querySelectorAll(`.nav-link-btn[data-page="${page}"]`).forEach(el => {
    el.classList.add('active');
  });

  APP.currentPage = page;

  const titles = {
    dashboard: 'RGPV 5th Sem CSE — Study Hub',
    notes: '📖 Shivani Notes — RGPV 5th Sem',
    mindmaps: '🗺️ Mind Maps & Visuals — RGPV 5th Sem',
    flashcards: '🃏 Flashcards (SRS) — RGPV 5th Sem',
    quiz: '🧪 Practice Quiz — RGPV 5th Sem',
    pyq: '📋 PYQ Bank + Answers — RGPV 5th Sem',
    tricks: '🧠 Memory Tricks — RGPV 5th Sem',
    verifier: '🔍 Answer Rechecker — RGPV 5th Sem',
    playground: '💻 IWT & Linux Lab — RGPV 5th Sem',
    timer: '⏱ Pomodoro Timer — RGPV 5th Sem',
    progress: '✅ Progress Tracker — RGPV 5th Sem',
    analytics: '📊 Analytics & Weak Areas — RGPV 5th Sem',
    personal: '📝 My Notes — RGPV 5th Sem',
    bookmarks: '🔖 Bookmarks — RGPV 5th Sem',
    countdown: '⏳ Exam Countdown — RGPV 5th Sem',
    search: '🔍 Search Results — RGPV 5th Sem'
  };
  document.title = titles[page] || 'RGPV 5th Sem CSE Study App';

  if (extra.subject) {
    if (page === 'notes') {
      APP.subjectByPage.notes = extra.subject;
      APP.currentUnit = extra.unit ?? 0;
      APP.currentTopic = extra.topic ?? 0;
      renderNotes();
    } else if (page === 'quiz') {
      APP.subjectByPage.quiz = extra.subject;
      renderQuiz();
      startQuiz(extra.subject);
    } else if (page === 'flashcards') {
      APP.subjectByPage.flashcards = extra.subject;
      APP.currentFlashcardIdx = 0;
      renderFlashcards();
    } else if (page === 'pyq') {
      APP.subjectByPage.pyq = extra.subject;
      renderPYQ();
    } else if (page === 'tricks') {
      APP.subjectByPage.tricks = extra.subject;
      renderTricks();
    } else if (page === 'mindmaps' && typeof switchMindMapSubject === 'function') {
      switchMindMapSubject(extra.subject);
    } else if (page === 'verifier' && typeof switchVerifierSubject === 'function') {
      switchVerifierSubject(extra.subject);
    }
  } else {
    if (page === 'analytics') renderAnalytics();
    if (page === 'mindmaps' && typeof renderMindMaps === 'function') renderMindMaps();
    if (page === 'verifier' && typeof renderVerifier === 'function') renderVerifier();
    if (page === 'playground' && typeof renderPlayground === 'function') renderPlayground();
  }

  closeMobileDrawer();
  window.scrollTo(0, 0);
}

// ============================================================
// THEME
// ============================================================
function toggleTheme() {
  APP.theme = APP.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('rgpv_theme', APP.theme);
  applyTheme();
  renderAnalytics(); // redraw radar with updated text colors
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', APP.theme === 'light' ? 'light' : '');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = APP.theme === 'dark' ? '☀️' : '🌙';
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  const totalTopics = APP.topics.length;
  const doneTopics = Object.values(APP.progress).filter(Boolean).length;
  const totalQuizzes = Object.values(APP.quizHistory).reduce((a, b) => a + (b.attempts || 0), 0);
  const avgScore = (() => {
    const vals = Object.values(APP.quizHistory).filter(h => h.attempts > 0).map(h => h.bestScore);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  })();
  const dueCount = getDueFlashcards().length;

  document.getElementById('stat-topics').textContent = `${doneTopics}/${totalTopics}`;
  document.getElementById('stat-quizzes').textContent = totalQuizzes;
  document.getElementById('stat-score').textContent = avgScore + '%';
  document.getElementById('stat-sessions').textContent = APP.sessions.length;
  const dueEl = document.getElementById('stat-due');
  if (dueEl) dueEl.textContent = dueCount;

  const badge = document.getElementById('fc-due-badge');
  if (badge) {
    badge.textContent = dueCount;
    badge.style.display = dueCount > 0 ? 'inline-block' : 'none';
  }

  const container = document.getElementById('subject-cards');
  if (!container) return;
  container.innerHTML = APP_DATA.subjects.map(s => {
    const subjectTopics = APP.topics.filter(t => t.subject === s.id);
    const doneSub = subjectTopics.filter(t => APP.progress[t.id]).length;
    const pct = Math.round((doneSub / subjectTopics.length) * 100);
    return `
      <div class="subject-card" onclick="navigate('notes',{subject:'${s.id}'})">
        <div>
          <div class="subject-card-code">${s.icon} { ${s.code} }</div>
          <div class="subject-card-title">${s.name}</div>
          <div class="subject-card-full">${s.fullName}</div>
        </div>
        <div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="progress-label">${doneSub}/${subjectTopics.length} topics (${pct}%)</div>
          <div class="subject-actions">
            <span class="chip" onclick="event.stopPropagation();navigate('notes',{subject:'${s.id}'})">Notes</span>
            <span class="chip" onclick="event.stopPropagation();navigate('mindmaps',{subject:'${s.id}'})">Map</span>
            <span class="chip" onclick="event.stopPropagation();navigate('quiz',{subject:'${s.id}'})">Quiz</span>
            <span class="chip" onclick="event.stopPropagation();navigate('pyq',{subject:'${s.id}'})">PYQ</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
// NOTES (Topic-by-Topic Shivani & Textbook Reader)
// ============================================================
function getUnitTopics(unit) {
  if (!unit) return [];
  if (Array.isArray(unit.topics) && unit.topics.length) return unit.topics;
  return [{ title: unit.title, marks: '', content: unit.content || '' }];
}

function renderNotes() {
  const subj = APP.subjectByPage.notes;
  const subjectTabs = document.getElementById('notes-subject-tabs');
  subjectTabs.innerHTML = APP_DATA.subjects.map(s =>
    `<button class="subject-tab ${s.id === subj ? 'active' : ''}"
      style="${s.id === subj ? `background:${s.color}` : ''}"
      onclick="switchNotesSubject('${s.id}')">${s.icon} ${s.name}</button>`
  ).join('');
  renderNoteContent(subj, APP.currentUnit, APP.currentTopic);
}

function switchNotesSubject(subjectId) {
  APP.subjectByPage.notes = subjectId;
  APP.currentUnit = 0;
  APP.currentTopic = 0;
  renderNotes();
}

function toggleNotesViewMode() {
  APP.notesFullUnit = !APP.notesFullUnit;
  renderNoteContent(APP.subjectByPage.notes, APP.currentUnit, APP.currentTopic);
}

function toggleNoteStudied(subjectId, unitIdx, topicIdx) {
  const key = `${subjectId}-${unitIdx}-${topicIdx}`;
  APP.studiedNotes[key] = !APP.studiedNotes[key];
  localStorage.setItem('rgpv_studied_notes', JSON.stringify(APP.studiedNotes));
  renderNoteContent(subjectId, unitIdx, topicIdx);
}

function renderNoteContent(subjectId, unitIdx, topicIdx = 0) {
  APP.subjectByPage.notes = subjectId;
  APP.currentUnit = unitIdx;
  const units = APP_DATA.notes[subjectId] || [];
  const subject = APP_DATA.subjects.find(s => s.id === subjectId);
  const unit = units[unitIdx];
  const topics = getUnitTopics(unit);
  const safeTopicIdx = Math.min(Math.max(0, topicIdx), Math.max(0, topics.length - 1));
  APP.currentTopic = safeTopicIdx;

  // Build Unit + Topic Accordion in left panel
  const unitList = document.getElementById('unit-list');
  unitList.innerHTML = units.map((u, uIdx) => {
    const uTopics = getUnitTopics(u);
    const isExpanded = uIdx === unitIdx;
    const doneInUnit = uTopics.filter((_, tIdx) => APP.studiedNotes[`${subjectId}-${uIdx}-${tIdx}`]).length;
    return `
      <div class="unit-group ${isExpanded ? 'expanded' : ''}">
        <button class="unit-btn ${isExpanded ? 'active' : ''}" onclick="renderNoteContent('${subjectId}',${uIdx},0)">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <span>Unit ${u.unit}: ${escapeHtml(u.title)}</span>
            <span class="unit-count-pill">${doneInUnit}/${uTopics.length}</span>
          </div>
        </button>
        ${isExpanded ? `
          <div class="topic-sublist">
            ${uTopics.map((t, tIdx) => {
              const isStudied = !!APP.studiedNotes[`${subjectId}-${uIdx}-${tIdx}`];
              const isCurr = !APP.notesFullUnit && tIdx === safeTopicIdx;
              return `
                <button class="topic-subbtn ${isCurr ? 'active' : ''}" onclick="renderNoteContent('${subjectId}',${uIdx},${tIdx})">
                  <span class="topic-sub-status">${isStudied ? '✅' : '•'}</span>
                  <span class="topic-sub-title">${escapeHtml(t.title)}</span>
                </button>`;
            }).join('')}
          </div>` : ''}
      </div>`;
  }).join('');

  const noteArea = document.getElementById('note-display');
  if (!unit || !topics.length) { noteArea.innerHTML = '<p>No content available.</p>'; return; }

  const activeTopic = topics[safeTopicIdx];
  const bookmarkId = APP.notesFullUnit ? `note-${subjectId}-${unitIdx}` : `note-${subjectId}-${unitIdx}-${safeTopicIdx}`;
  const bookmarkTitle = APP.notesFullUnit ? `Unit ${unit.unit}: ${unit.title}` : activeTopic.title;
  const isBookmarked = APP.bookmarks.some(b => b.id === bookmarkId);
  const studiedKey = `${subjectId}-${unitIdx}-${safeTopicIdx}`;
  const isStudied = !!APP.studiedNotes[studiedKey];

  // Prev / Next topic across unit boundaries
  let prevTarget = null, nextTarget = null;
  if (safeTopicIdx > 0) prevTarget = { u: unitIdx, t: safeTopicIdx - 1, label: '← Previous Topic' };
  else if (unitIdx > 0) {
    const prevTopics = getUnitTopics(units[unitIdx - 1]);
    prevTarget = { u: unitIdx - 1, t: prevTopics.length - 1, label: `← Unit ${units[unitIdx - 1].unit}` };
  }
  if (safeTopicIdx < topics.length - 1) nextTarget = { u: unitIdx, t: safeTopicIdx + 1, label: 'Next Topic →' };
  else if (unitIdx < units.length - 1) nextTarget = { u: unitIdx + 1, t: 0, label: `Next: Unit ${units[unitIdx + 1].unit} →` };

  const bodyHtml = APP.notesFullUnit
    ? topics.map((t, i) => `
        <div class="full-unit-topic">
          <div class="full-unit-topic-head">
            <h3>${escapeHtml(t.title)}</h3>
            ${t.marks ? `<span class="badge badge-marks">${escapeHtml(t.marks)}</span>` : ''}
          </div>
          ${parseMarkdown(t.content)}
        </div>${i < topics.length - 1 ? '<hr>' : ''}`).join('')
    : parseMarkdown(activeTopic.content);

  noteArea.innerHTML = `
    <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:14px;gap:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:220px">
        <div style="font-size:0.75rem;color:var(--text2);margin-bottom:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span>${subject.icon} ${subject.name} (${subject.code}) • Unit ${unit.unit} of ${units.length}</span>
          ${!APP.notesFullUnit && activeTopic.marks ? `<span class="badge badge-marks">⭐ ${escapeHtml(activeTopic.marks)}</span>` : ''}
        </div>
        <h2 style="font-size:1.25rem;font-weight:800">${escapeHtml(APP.notesFullUnit ? `Unit ${unit.unit}: ${unit.title}` : activeTopic.title)}</h2>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn-icon" id="note-bm-btn" title="Bookmark">
          ${isBookmarked ? '🔖' : '🏷️'}
        </button>
        <button class="btn btn-ghost" onclick="toggleNotesViewMode()">
          ${APP.notesFullUnit ? '📖 Single Topic' : '📚 Full Unit'}
        </button>
        <button class="btn btn-ghost" onclick="navigate('mindmaps',{subject:'${subjectId}'})">🗺️ Mind Map</button>
        <button class="btn btn-ghost" onclick="navigate('verifier',{subject:'${subjectId}'})">🔍 Recheck</button>
        <button class="btn btn-ghost" onclick="navigate('quiz',{subject:'${subjectId}'})">🧪 Quiz</button>
      </div>
    </div>
    <div id="note-toc-bar"></div>
    <div class="markdown-body" id="note-markdown-body">${bodyHtml}</div>
    <div class="note-unit-nav">
      ${prevTarget ? `<button class="btn btn-ghost" onclick="renderNoteContent('${subjectId}',${prevTarget.u},${prevTarget.t})">${prevTarget.label}</button>` : '<span></span>'}
      ${!APP.notesFullUnit ? `<button class="btn ${isStudied ? 'btn-success' : 'btn-ghost'}" onclick="toggleNoteStudied('${subjectId}',${unitIdx},${safeTopicIdx})">${isStudied ? '✅ Topic Studied' : '☑️ Mark Topic Studied'}</button>` : ''}
      ${nextTarget ? `<button class="btn btn-primary" onclick="renderNoteContent('${subjectId}',${nextTarget.u},${nextTarget.t})">${nextTarget.label}</button>` : `<button class="btn btn-success" onclick="navigate('quiz',{subject:'${subjectId}'})">Take ${subject.name} Quiz →</button>`}
    </div>
  `;

  // Auto-build quick section jump pills from <h3> headings
  const mdBody = document.getElementById('note-markdown-body');
  const tocBar = document.getElementById('note-toc-bar');
  const headings = mdBody ? [...mdBody.querySelectorAll('h3')] : [];
  if (tocBar && headings.length > 1) {
    tocBar.className = 'note-toc-bar';
    tocBar.innerHTML = `<span class="note-toc-label">Jump to:</span>` +
      headings.map((h, i) => {
        h.id = `note-sec-${i}`;
        return `<button class="note-toc-pill" onclick="document.getElementById('note-sec-${i}').scrollIntoView({behavior:'smooth',block:'start'})">${escapeHtml(h.textContent)}</button>`;
      }).join('');
  }

  document.getElementById('note-bm-btn')?.addEventListener('click', (e) => {
    toggleBookmark(bookmarkId, bookmarkTitle, subjectId, e.currentTarget);
  });
}

function parseMarkdown(text) {
  const codeBlocks = [];
  const inlineCodes = [];

  let safe = String(text || '').replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trimEnd())}</code></pre>`);
    return `\n@@CODEBLOCK_${idx}@@\n`;
  });

  safe = safe.replace(/`([^`]+)`/g, (_, code) => {
    const idx = inlineCodes.length;
    inlineCodes.push(`<code>${escapeHtml(code)}</code>`);
    return `@@INLINECODE_${idx}@@`;
  });

  safe = safe
    .replace(/^---$/gm, '<hr>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>')
    .replace(/^#{4}\s(.+)$/gm, '<h4>$1</h4>')
    .replace(/^#{3}\s(.+)$/gm, '<h3>$1</h3>')
    .replace(/^#{2}\s(.+)$/gm, '<h2>$1</h2>')
    .replace(/^#{1}\s(.+)$/gm, '<h1>$1</h1>')
    .replace(/^\|\s(.+)/gm, (line) => {
      const cells = line.split('|').filter(c => c.trim() !== '');
      return cells.map(c => `<td>${c.trim()}</td>`).join('');
    })
    .replace(/(<td>.*<\/td>\n?)+/g, match => {
      const rows = match.trim().split('\n').filter(r => r.includes('<td>'));
      return '<table>' + rows.map((r, i) => {
        if (r.includes('---')) return '';
        return i === 0 ? `<tr>${r.replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>')}</tr>` : `<tr>${r}</tr>`;
      }).join('') + '</table>';
    })
    .replace(/^[ \t]*- (.+)$/gm, '<ul><li>$1</li></ul>')
    .replace(/<\/ul>\n<ul>/g, '\n')
    .replace(/^[ \t]*\d+\. (.+)$/gm, '<ol><li>$1</li></ol>')
    .replace(/<\/ol>\n<ol>/g, '\n')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/\n\n+/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/(?:<br>)*(<\/?(?:h[1-4]|ul|ol|li|table|tr|blockquote|pre|hr)[^>]*>)(?:<br>)*/g, '$1');

  safe = safe.replace(/@@INLINECODE_(\d+)@@/g, (_, i) => inlineCodes[Number(i)]);
  safe = safe.replace(/@@CODEBLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)]);
  return `<p>${safe}</p>`.replace(/<p>\s*(?:<br>)?\s*<\/p>/g, '');
}

// ============================================================
// FLASHCARDS + SM-2 SPACED REPETITION (SRS)
// ============================================================
function getCardKey(card) {
  return `${card.subject}::${card.q.slice(0, 45)}`;
}

function getDueFlashcards(cards = APP_DATA.flashcards) {
  const now = Date.now();
  return cards.filter(c => {
    const rec = APP.srs[getCardKey(c)];
    return !rec || (rec.nextReview || 0) <= now;
  });
}

function renderFlashcards() {
  const subj = APP.subjectByPage.flashcards;
  const subjectTabs = document.getElementById('fc-subject-tabs');
  subjectTabs.innerHTML = ['all', ...APP_DATA.subjects.map(s => s.id)].map(id => {
    const s = APP_DATA.subjects.find(sx => sx.id === id);
    const label = s ? `${s.icon} ${s.name}` : '🌟 All';
    const isActive = subj === id;
    return `<button class="subject-tab ${isActive ? 'active' : ''}"
      style="${isActive && s ? `background:${s.color}` : isActive ? 'background:var(--accent)' : ''}"
      onclick="filterFlashcards('${id}')">${label}</button>`;
  }).join('');

  const dueBtn = document.getElementById('fc-due-toggle');
  if (dueBtn) {
    dueBtn.textContent = `📅 Due Only: ${APP.fcDueOnly ? 'ON' : 'OFF'}`;
    dueBtn.className = APP.fcDueOnly ? 'btn btn-primary' : 'btn btn-ghost';
  }

  updateFlashcard();
  updateFlashcardCounter();
}

function toggleDueOnlyMode() {
  APP.fcDueOnly = !APP.fcDueOnly;
  APP.currentFlashcardIdx = 0;
  renderFlashcards();
}

function filterFlashcards(subjectId) {
  APP.subjectByPage.flashcards = subjectId;
  APP.currentFlashcardIdx = 0;
  APP.flashcardFlipped = false;
  renderFlashcards();
}

function getFilteredFlashcards() {
  const subj = APP.subjectByPage.flashcards;
  const base = subj === 'all' ? APP_DATA.flashcards : APP_DATA.flashcards.filter(f => f.subject === subj);
  if (!APP.fcDueOnly) return base;
  return getDueFlashcards(base);
}

function updateFlashcard() {
  const cards = getFilteredFlashcards();
  const qEl = document.querySelector('.card-question');
  const aEl = document.querySelector('.card-answer');
  const fc = document.getElementById('flashcard');
  fc.classList.remove('flipped');
  APP.flashcardFlipped = false;

  if (!cards.length) {
    qEl.textContent = '🎉 All cards in this filter are reviewed for now!';
    aEl.textContent = 'Switch "Due Only" to OFF to review all cards anytime.';
    document.getElementById('fc-subject-badge').textContent = 'SRS Caught Up ✓';
    return;
  }

  const card = cards[APP.currentFlashcardIdx % cards.length];
  qEl.textContent = card.q;
  aEl.textContent = card.a;

  const subj = APP_DATA.subjects.find(s => s.id === card.subject);
  const srsRec = APP.srs[getCardKey(card)];
  const dueText = !srsRec || srsRec.nextReview <= Date.now()
    ? 'Due now'
    : `Next in ${srsRec.interval}d`;

  document.getElementById('fc-subject-badge').textContent =
    `${subj ? `${subj.icon} ${subj.name}` : ''} • ${dueText}`;

  // Update SRS preview labels on rating buttons
  const curInt = srsRec?.interval || 0;
  const easyDays = curInt === 0 ? 3 : Math.max(3, Math.round(curInt * (srsRec?.ease || 2.5)));
  const medDays = curInt === 0 ? 1 : Math.max(1, Math.round(curInt * 1.4));
  document.getElementById('srs-btn-hard').textContent = '❌ Hard (Today)';
  document.getElementById('srs-btn-medium').textContent = `😅 Getting there (${medDays}d)`;
  document.getElementById('srs-btn-easy').textContent = `✅ Got it! (${easyDays}d)`;
}

function flipCard() {
  const fc = document.getElementById('flashcard');
  APP.flashcardFlipped = !APP.flashcardFlipped;
  fc.classList.toggle('flipped', APP.flashcardFlipped);
}

function nextCard(offset = 1) {
  const cards = getFilteredFlashcards();
  if (!cards.length) return;
  APP.currentFlashcardIdx = (APP.currentFlashcardIdx + offset + cards.length) % cards.length;
  APP.flashcardFlipped = false;
  updateFlashcard();
  updateFlashcardCounter();
}

function shuffleFlashcards() {
  const cards = getFilteredFlashcards();
  if (!cards.length) return;
  APP.currentFlashcardIdx = Math.floor(Math.random() * cards.length);
  APP.flashcardFlipped = false;
  updateFlashcard();
  updateFlashcardCounter();
  showToast('🔀 Shuffled!', 'info');
}

function updateFlashcardCounter() {
  const cards = getFilteredFlashcards();
  const idx = cards.length ? (APP.currentFlashcardIdx % cards.length) + 1 : 0;
  document.getElementById('fc-counter').textContent = `Card ${idx} of ${cards.length}`;
}

function rateCard(rating) {
  const cards = getFilteredFlashcards();
  if (!cards.length) return;
  const card = cards[APP.currentFlashcardIdx % cards.length];
  const key = getCardKey(card);
  const rec = APP.srs[key] || { interval: 0, ease: 2.5, reps: 0, nextReview: 0 };

  const DAY_MS = 24 * 60 * 60 * 1000;
  if (rating === 'hard') {
    rec.reps = 0;
    rec.interval = 0;
    rec.ease = Math.max(1.3, rec.ease - 0.2);
    rec.nextReview = Date.now() + 10 * 60 * 1000; // 10 min
    showToast('❌ Marked Hard — scheduled again today', 'info');
  } else if (rating === 'medium') {
    rec.reps += 1;
    rec.interval = rec.interval === 0 ? 1 : Math.max(1, Math.round(rec.interval * 1.4));
    rec.nextReview = Date.now() + rec.interval * DAY_MS;
    showToast(`😅 Scheduled in ${rec.interval} day(s)`, 'info');
  } else {
    rec.reps += 1;
    rec.ease = Math.min(3.0, rec.ease + 0.15);
    rec.interval = rec.interval === 0 ? 3 : Math.max(3, Math.round(rec.interval * rec.ease));
    rec.nextReview = Date.now() + rec.interval * DAY_MS;
    showToast(`✅ Mastered! Next review in ${rec.interval} days`, 'success');
  }

  APP.srs[key] = rec;
  localStorage.setItem('rgpv_srs', JSON.stringify(APP.srs));
  renderDashboard();
  if (APP.fcDueOnly) {
    APP.currentFlashcardIdx = 0;
    updateFlashcard();
    updateFlashcardCounter();
  } else {
    nextCard(1);
  }
}

// ============================================================
// QUIZ
// ============================================================
function renderQuiz() {
  const subj = APP.subjectByPage.quiz;
  const subjectTabs = document.getElementById('quiz-subject-tabs');
  subjectTabs.innerHTML = APP_DATA.subjects.map(s =>
    `<button class="subject-tab ${s.id === subj ? 'active' : ''}"
      style="${s.id === subj ? `background:${s.color}` : ''}"
      onclick="startQuiz('${s.id}')">${s.icon} ${s.name}</button>`
  ).join('');
}

function startQuiz(subjectId) {
  APP.subjectByPage.quiz = subjectId;
  APP.currentQuizIdx = 0;
  APP.quizScore = 0;
  APP.quizAnswered = false;

  document.querySelectorAll('#quiz-subject-tabs .subject-tab').forEach((t, i) => {
    const s = APP_DATA.subjects[i];
    if (!s) return;
    t.className = `subject-tab ${s.id === subjectId ? 'active' : ''}`;
    t.style.background = s.id === subjectId ? s.color : '';
  });

  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-question-area').style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  const questions = APP_DATA.quizzes[APP.subjectByPage.quiz] || [];
  const q = questions[APP.currentQuizIdx];
  if (!q) { showQuizResult(); return; }

  const total = questions.length;
  const pct = (APP.currentQuizIdx / total) * 100;

  document.getElementById('quiz-progress').style.width = pct + '%';
  document.getElementById('quiz-score-display').textContent = `${APP.quizScore}/${total}`;
  document.getElementById('quiz-q-num').textContent = `Question ${APP.currentQuizIdx + 1} of ${total}`;
  document.getElementById('quiz-question-text').textContent = q.q;

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = q.options.map((opt, i) =>
    `<button class="option" onclick="selectOption(${i})" data-idx="${i}">
      <span class="option-letter">${String.fromCharCode(65 + i)}</span>
      ${escapeHtml(opt)}
    </button>`
  ).join('');

  document.getElementById('quiz-explanation').className = 'explanation';
  document.getElementById('quiz-explanation').textContent = '';
  document.getElementById('quiz-next-btn').style.display = 'none';
  APP.quizAnswered = false;
}

function selectOption(idx) {
  if (APP.quizAnswered) return;
  const questions = APP_DATA.quizzes[APP.subjectByPage.quiz] || [];
  const q = questions[APP.currentQuizIdx];
  const options = document.querySelectorAll('#quiz-options .option');
  if (!q || !options[idx]) return;

  APP.quizAnswered = true;
  options.forEach(o => o.classList.add('disabled'));
  options[idx].classList.add(idx === q.ans ? 'correct' : 'wrong');
  if (idx !== q.ans && options[q.ans]) options[q.ans].classList.add('correct');

  if (idx === q.ans) APP.quizScore++;
  document.getElementById('quiz-score-display').textContent = `${APP.quizScore}/${questions.length}`;

  const expEl = document.getElementById('quiz-explanation');
  expEl.textContent = '💡 ' + q.explain;
  expEl.classList.add('show');

  document.getElementById('quiz-next-btn').style.display = 'inline-flex';
}

function nextQuestion() {
  const questions = APP_DATA.quizzes[APP.subjectByPage.quiz] || [];
  APP.currentQuizIdx++;
  if (APP.currentQuizIdx >= questions.length) showQuizResult();
  else renderQuestion();
}

function showQuizResult() {
  const subj = APP.subjectByPage.quiz;
  const questions = APP_DATA.quizzes[subj] || [];
  const total = questions.length;
  const pct = total ? Math.round((APP.quizScore / total) * 100) : 0;

  if (!APP.quizHistory[subj]) APP.quizHistory[subj] = { attempts: 0, bestScore: 0, lastScore: 0 };
  APP.quizHistory[subj].attempts++;
  APP.quizHistory[subj].lastScore = pct;
  APP.quizHistory[subj].bestScore = Math.max(APP.quizHistory[subj].bestScore, pct);
  localStorage.setItem('rgpv_quiz_history', JSON.stringify(APP.quizHistory));

  document.getElementById('quiz-progress').style.width = '100%';
  document.getElementById('quiz-question-area').style.display = 'none';
  const result = document.getElementById('quiz-result');
  result.style.display = 'block';

  const grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '👍 Good Job!' : pct >= 40 ? '📚 Keep Studying!' : '💪 More Practice Needed!';
  const color = pct >= 80 ? 'var(--success)' : pct >= 60 ? 'var(--accent)' : pct >= 40 ? 'var(--warning)' : 'var(--danger)';

  result.innerHTML = `
    <div class="quiz-result">
      <div style="font-size:3rem">🎯</div>
      <div class="result-score" style="color:${color}">${pct}%</div>
      <div class="result-grade">${grade}</div>
      <div style="color:var(--text2);margin-bottom:24px">You scored ${APP.quizScore} out of ${total}</div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="startQuiz('${subj}')">🔄 Retry Quiz</button>
        <button class="btn btn-ghost" onclick="navigate('flashcards',{subject:'${subj}'})">🃏 Review Flashcards</button>
        <button class="btn btn-ghost" onclick="navigate('pyq',{subject:'${subj}'})">📋 Practice PYQs</button>
      </div>
    </div>`;

  renderDashboard();
  renderAnalytics();
}

// ============================================================
// PYQ + FULL MODEL ANSWERS
// ============================================================
function renderPYQ() {
  const subj = APP.subjectByPage.pyq;
  const subjectTabs = document.getElementById('pyq-subject-tabs');
  subjectTabs.innerHTML = APP_DATA.subjects.map(s =>
    `<button class="subject-tab ${s.id === subj ? 'active' : ''}"
      style="${s.id === subj ? `background:${s.color}` : ''}"
      onclick="filterPYQ('${s.id}')">${s.icon} ${s.name}</button>`
  ).join('');

  renderPYQList(subj);
}

function filterPYQ(subjectId) {
  APP.subjectByPage.pyq = subjectId;
  renderPYQ();
}

function renderPYQList(subjectId) {
  const pyqs = APP_DATA.pyqs[subjectId] || [];
  const container = document.getElementById('pyq-list');
  if (!pyqs.length) {
    container.innerHTML = '<div class="empty-state"><div class="emoji">📋</div><h3>No PYQs available</h3><p>Select a subject above</p></div>';
    return;
  }

  container.innerHTML = pyqs.map((p, idx) => {
    const bmId = `pyq-${subjectId}-${idx}`;
    const isBm = APP.bookmarks.some(b => b.id === bmId);
    return `
    <div class="pyq-card">
      <div class="pyq-meta">
        <span class="badge badge-year">📅 ${escapeHtml(p.year)}</span>
        <span class="badge badge-marks">⭐ ${escapeHtml(p.marks)} marks</span>
      </div>
      <div class="pyq-question">Q${idx + 1}. ${escapeHtml(p.q)}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-ghost" style="font-size:0.78rem;padding:5px 12px"
          onclick="toggleHint(${idx})">💡 Show Hint</button>
        ${p.modelAnswer ? `<button class="btn btn-primary" style="font-size:0.78rem;padding:5px 12px"
          onclick="toggleModelAnswer(${idx})">📖 Model Answer</button>` : ''}
        <button class="btn btn-ghost pyq-bm-btn" data-sub="${subjectId}" data-idx="${idx}"
          style="font-size:0.78rem;padding:5px 12px">${isBm ? '🔖 Bookmarked' : '🏷️ Bookmark'}</button>
      </div>
      <div class="pyq-hint" id="hint-${idx}">${escapeHtml(p.hint)}</div>
      ${p.modelAnswer ? `<div class="pyq-model-answer markdown-body" id="model-ans-${idx}">${parseMarkdown(p.modelAnswer)}</div>` : ''}
    </div>`;
  }).join('');

  container.querySelectorAll('.pyq-bm-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = btn.dataset.sub;
      const i = Number(btn.dataset.idx);
      const q = APP_DATA.pyqs[s][i];
      toggleBookmark(`pyq-${s}-${i}`, `Q: ${q.q.substring(0, 50)}...`, s, null);
      const nowBm = APP.bookmarks.some(b => b.id === `pyq-${s}-${i}`);
      btn.textContent = nowBm ? '🔖 Bookmarked' : '🏷️ Bookmark';
    });
  });
}

function toggleHint(idx) {
  document.getElementById('hint-' + idx)?.classList.toggle('show');
}

function toggleModelAnswer(idx) {
  document.getElementById('model-ans-' + idx)?.classList.toggle('show');
}

// ============================================================
// TRICKS
// ============================================================
function renderTricks() {
  const subj = APP.subjectByPage.tricks;
  const subjectTabs = document.getElementById('tricks-subject-tabs');
  subjectTabs.innerHTML = ['all', ...APP_DATA.subjects.map(s => s.id)].map(id => {
    const s = APP_DATA.subjects.find(sx => sx.id === id);
    const label = s ? `${s.icon} ${s.name}` : '🌟 All';
    const isActive = subj === id;
    return `<button class="subject-tab ${isActive ? 'active' : ''}"
      style="${isActive && s ? `background:${s.color}` : isActive ? 'background:var(--accent)' : ''}"
      onclick="filterTricks('${id}')">${label}</button>`;
  }).join('');

  renderTricksList(subj);
}

function filterTricks(subjectId) {
  APP.subjectByPage.tricks = subjectId;
  renderTricks();
}

function renderTricksList(subjectId) {
  const tricks = subjectId === 'all' ? APP_DATA.tricks : APP_DATA.tricks.filter(t => t.subject === subjectId);
  const container = document.getElementById('tricks-grid');
  container.innerHTML = tricks.map(t => {
    const s = APP_DATA.subjects.find(sx => sx.id === t.subject);
    return `
    <div class="trick-card">
      <div class="trick-label">${s ? `${s.icon} ${s.name}` : ''}</div>
      <div class="trick-name">${escapeHtml(t.trick)}</div>
      <div class="trick-mnemonic">"${escapeHtml(t.mnemonic)}"</div>
      <div class="trick-detail">${escapeHtml(t.detail)}</div>
    </div>`;
  }).join('');
}

// ============================================================
// PROGRESS TRACKER
// ============================================================
function renderProgress() {
  const doneCount = Object.values(APP.progress).filter(Boolean).length;
  const total = APP.topics.length;
  const pct = Math.round((doneCount / total) * 100);

  document.getElementById('overall-pct').textContent = pct + '%';
  document.getElementById('overall-done').textContent = `${doneCount} of ${total} topics done`;
  document.getElementById('overall-bar').style.width = pct + '%';

  const container = document.getElementById('progress-topic-list');
  let html = '';
  APP_DATA.subjects.forEach(s => {
    const subTopics = APP.topics.filter(t => t.subject === s.id);
    const subDone = subTopics.filter(t => APP.progress[t.id]).length;
    html += `
      <div style="margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;font-weight:700;font-size:0.95rem">
          ${s.icon} ${s.name}
          <span style="font-size:0.75rem;color:var(--text2);font-weight:400">${subDone}/${subTopics.length}</span>
          <div class="progress-bar" style="flex:1;margin:0"><div class="progress-fill" style="width:${Math.round(subDone / subTopics.length * 100)}%;background:${s.color}"></div></div>
        </div>
        ${subTopics.map(t => `
          <div class="topic-item">
            <div class="topic-check ${APP.progress[t.id] ? 'done' : ''}" onclick="toggleTopic('${t.id}',this)">
              ${APP.progress[t.id] ? '✓' : ''}
            </div>
            <span class="topic-name ${APP.progress[t.id] ? 'done' : ''}" id="topic-name-${t.id}">${escapeHtml(t.name)}</span>
          </div>`).join('')}
      </div>`;
  });
  container.innerHTML = html;
}

function toggleTopic(id, el) {
  APP.progress[id] = !APP.progress[id];
  localStorage.setItem('rgpv_progress', JSON.stringify(APP.progress));
  el.classList.toggle('done');
  el.textContent = APP.progress[id] ? '✓' : '';
  const nameEl = document.getElementById('topic-name-' + id);
  if (nameEl) nameEl.className = `topic-name ${APP.progress[id] ? 'done' : ''}`;
  renderProgress();
  renderDashboard();
  renderAnalytics();
}

// ============================================================
// BOOKMARKS
// ============================================================
function toggleBookmark(id, title, subjectId, btn) {
  const existing = APP.bookmarks.findIndex(b => b.id === id);
  const s = APP_DATA.subjects.find(sx => sx.id === subjectId);
  if (existing >= 0) {
    APP.bookmarks.splice(existing, 1);
    if (btn) btn.textContent = '🏷️';
    showToast('Bookmark removed', 'info');
  } else {
    APP.bookmarks.push({ id, title, subjectId, icon: s ? s.icon : '📌', date: new Date().toLocaleDateString() });
    if (btn) btn.textContent = '🔖';
    showToast('Bookmarked! ✅', 'success');
  }
  localStorage.setItem('rgpv_bookmarks', JSON.stringify(APP.bookmarks));
  renderBookmarks();
  renderAnalytics();
}

function renderBookmarks() {
  const container = document.getElementById('bookmark-list');
  if (!APP.bookmarks.length) {
    container.innerHTML = '<div class="empty-state"><div class="emoji">🔖</div><h3>No bookmarks yet</h3><p>Bookmark notes and PYQs to find them quickly later</p></div>';
    return;
  }
  container.innerHTML = APP.bookmarks.map((b, idx) => `
    <div class="bookmark-item" onclick="openBookmark(${idx})">
      <span class="bookmark-icon">${b.icon}</span>
      <div class="bookmark-info">
        <div class="bookmark-title">${escapeHtml(b.title)}</div>
        <div class="bookmark-subject">${escapeHtml(b.subjectId.toUpperCase())} • ${escapeHtml(b.date)}</div>
      </div>
      <button class="bookmark-remove" onclick="event.stopPropagation();removeBookmarkIdx(${idx})">✕</button>
    </div>`).join('');
}

function openBookmark(idx) {
  const b = APP.bookmarks[idx];
  if (!b) return;
  if (b.id.startsWith('note-')) {
    const parts = b.id.split('-');
    navigate('notes', { subject: parts[1], unit: Number(parts[2]) || 0, topic: Number(parts[3]) || 0 });
  } else {
    navigate('pyq', { subject: b.subjectId });
  }
}

function removeBookmarkIdx(idx) {
  APP.bookmarks.splice(idx, 1);
  localStorage.setItem('rgpv_bookmarks', JSON.stringify(APP.bookmarks));
  renderBookmarks();
  renderAnalytics();
  showToast('Bookmark removed', 'info');
}

// ============================================================
// PERSONAL NOTES
// ============================================================
function renderPersonalNotes() {
  const container = document.getElementById('saved-notes-grid');
  if (!APP.personalNotes.length) {
    container.innerHTML = '<div class="empty-state"><div class="emoji">📝</div><h3>No notes yet</h3><p>Write your own notes above</p></div>';
    return;
  }
  container.innerHTML = APP.personalNotes.map((n, i) => `
    <div class="saved-note-card" onclick="openNote(${i})">
      <div class="saved-note-title">${escapeHtml(n.title || 'Untitled Note')}</div>
      <div class="saved-note-preview">${escapeHtml(n.content)}</div>
      <div class="saved-note-meta">🕐 ${escapeHtml(n.date)}</div>
      <button class="delete-note-btn" onclick="event.stopPropagation();deleteNote(${i})">🗑️</button>
    </div>`).join('');
}

function saveNote() {
  const title = document.getElementById('note-title-input').value.trim() || 'Untitled';
  const content = document.getElementById('note-content-input').value.trim();
  if (!content) { showToast('Please write something first!', 'error'); return; }
  APP.personalNotes.unshift({ title, content, date: new Date().toLocaleString() });
  localStorage.setItem('rgpv_notes', JSON.stringify(APP.personalNotes));
  document.getElementById('note-title-input').value = '';
  document.getElementById('note-content-input').value = '';
  renderPersonalNotes();
  showToast('Note saved! ✅', 'success');
}

function openNote(idx) {
  const n = APP.personalNotes[idx];
  if (!n) return;
  document.getElementById('note-title-input').value = n.title;
  document.getElementById('note-content-input').value = n.content;
  document.getElementById('note-content-input').scrollIntoView({ behavior: 'smooth' });
}

function deleteNote(idx) {
  APP.personalNotes.splice(idx, 1);
  localStorage.setItem('rgpv_notes', JSON.stringify(APP.personalNotes));
  renderPersonalNotes();
  showToast('Note deleted', 'info');
}

// ============================================================
// POMODORO TIMER
// ============================================================
const TIMER_MODES = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

function initPomodoro() {
  APP.timerSeconds = TIMER_MODES.focus;
  updateTimerDisplay();
}

function setTimerMode(mode) {
  APP.timerMode = mode;
  APP.timerSeconds = TIMER_MODES[mode];
  if (APP.timerRunning) pauseTimer();
  updateTimerDisplay();
  document.querySelectorAll('.timer-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-timer="${mode}"]`)?.classList.add('active');
}

function startTimer() {
  if (APP.timerRunning) return;
  APP.timerRunning = true;
  document.getElementById('timer-start-btn').style.display = 'none';
  document.getElementById('timer-pause-btn').style.display = 'inline-flex';
  APP.timerInterval = setInterval(() => {
    if (APP.timerSeconds > 0) {
      APP.timerSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(APP.timerInterval);
      APP.timerRunning = false;
      APP.timerSession++;
      document.getElementById('timer-start-btn').style.display = 'inline-flex';
      document.getElementById('timer-pause-btn').style.display = 'none';
      const task = document.getElementById('timer-task-input').value || 'Study session';
      APP.sessions.push({ task, mode: APP.timerMode, time: new Date().toLocaleTimeString(), date: new Date().toLocaleDateString() });
      localStorage.setItem('rgpv_sessions', JSON.stringify(APP.sessions));
      showToast('⏱ Session complete! Take a break 🎉', 'success');
      renderSessionLog();
      renderDashboard();
      renderAnalytics();
      if (APP.timerMode === 'focus') setTimerMode('short');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(APP.timerInterval);
  APP.timerRunning = false;
  document.getElementById('timer-start-btn').style.display = 'inline-flex';
  document.getElementById('timer-pause-btn').style.display = 'none';
}

function stopTimer() {
  pauseTimer();
  APP.timerSeconds = TIMER_MODES[APP.timerMode];
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(APP.timerSeconds / 60).toString().padStart(2, '0');
  const s = (APP.timerSeconds % 60).toString().padStart(2, '0');
  document.getElementById('timer-time-display').textContent = `${m}:${s}`;

  const total = TIMER_MODES[APP.timerMode];
  const fraction = APP.timerSeconds / total;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - fraction);
  const fillEl = document.getElementById('ring-fill');
  if (fillEl) {
    fillEl.style.strokeDasharray = circumference;
    fillEl.style.strokeDashoffset = offset;
  }

  const colors = { focus: 'var(--accent)', short: 'var(--success)', long: 'var(--warning)' };
  if (fillEl) fillEl.style.stroke = colors[APP.timerMode] || 'var(--accent)';
  document.getElementById('timer-time-display').style.color = colors[APP.timerMode] || 'var(--accent)';
}

function renderSessionLog() {
  const recent = APP.sessions.slice(-5).reverse();
  const html = recent.map(s => `
    <div class="session-entry">
      <span>${escapeHtml(s.task)}</span>
      <span style="color:var(--text2)">${escapeHtml(s.mode)} • ${escapeHtml(s.time)}</span>
    </div>`).join('') || '<div style="color:var(--text2);font-size:0.82rem;text-align:center;padding:10px">No sessions yet. Start the timer!</div>';

  const log = document.getElementById('session-log-list');
  if (log) log.innerHTML = html;
  const logA = document.getElementById('session-log-analytics');
  if (logA) logA.innerHTML = html;
}

// ============================================================
// COUNTDOWN
// ============================================================
function updateCountdown() {
  const dateStr = localStorage.getItem('rgpv_exam_date');
  const eventName = localStorage.getItem('rgpv_exam_name') || 'RGPV Exam';
  if (!dateStr) return;

  const target = new Date(dateStr + 'T09:00:00');
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    document.getElementById('countdown-display').innerHTML = '<div style="text-align:center;font-size:1.5rem;font-weight:800;color:var(--success)">🎉 Exam Day is here! All the best!</div>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('countdown-display').innerHTML = `
    <div class="countdown-event">${escapeHtml(eventName)}</div>
    <div class="countdown-boxes">
      ${[['Days', days], ['Hours', hours], ['Mins', minutes], ['Secs', seconds]].map(([label, val]) => `
        <div class="countdown-box">
          <div class="countdown-num">${String(val).padStart(2, '0')}</div>
          <div class="countdown-unit">${label}</div>
        </div>`).join('')}
    </div>`;
}

function setExamDate() {
  const date = document.getElementById('exam-date-input').value;
  const name = document.getElementById('exam-name-input').value || 'RGPV Exam';
  if (!date) { showToast('Please select a date!', 'error'); return; }
  localStorage.setItem('rgpv_exam_date', date);
  localStorage.setItem('rgpv_exam_name', name);
  updateCountdown();
  showToast('Exam date set! ✅', 'success');
}

// ============================================================
// ANALYTICS, WEAK AREAS, RADAR CHART & BACKUP
// ============================================================
function renderAnalytics() {
  const container = document.getElementById('analytics-bars');
  const masteryStats = [];

  container.innerHTML = APP_DATA.subjects.map(s => {
    const topics = APP.topics.filter(t => t.subject === s.id);
    const donePct = Math.round(topics.filter(t => APP.progress[t.id]).length / topics.length * 100);
    const qScore = APP.quizHistory[s.id]?.bestScore || 0;
    const mastery = Math.round((donePct * 0.5) + (qScore * 0.5));
    masteryStats.push({ subject: s, donePct, qScore, mastery });
    return `
      <div class="bar-item">
        <span class="bar-label">${s.icon} ${s.name}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${donePct}%;background:${s.color}"></div></div>
        <span class="bar-value">${donePct}%</span>
      </div>`;
  }).join('');

  const quizBars = document.getElementById('quiz-score-bars');
  quizBars.innerHTML = masteryStats.map(m => `
    <div class="bar-item">
      <span class="bar-label">${m.subject.icon} ${m.subject.name}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${m.qScore}%;background:${m.subject.color}"></div></div>
      <span class="bar-value">${m.qScore}%</span>
    </div>`).join('');

  // Weak areas ranking
  const weakEl = document.getElementById('weak-areas-list');
  if (weakEl) {
    const sorted = [...masteryStats].sort((a, b) => a.mastery - b.mastery);
    weakEl.innerHTML = sorted.map(m => {
      const badgeColor = m.mastery < 40 ? 'var(--danger)' : m.mastery < 75 ? 'var(--warning)' : 'var(--success)';
      const label = m.mastery < 40 ? 'Needs Focus' : m.mastery < 75 ? 'In Progress' : 'Strong';
      const action = m.qScore < 60
        ? `<button class="chip" onclick="navigate('quiz',{subject:'${m.subject.id}'})">🧪 Quiz</button>`
        : `<button class="chip" onclick="navigate('pyq',{subject:'${m.subject.id}'})">📋 PYQ</button>`;
      return `
        <div class="weak-item">
          <div>
            <strong>${m.subject.icon} ${m.subject.name}</strong>
            <span style="font-size:0.75rem;color:${badgeColor};margin-left:6px">• ${label} (${m.mastery}%)</span>
          </div>
          ${action}
        </div>`;
    }).join('');
  }

  drawRadarChart(masteryStats);
  renderSessionLog();

  const totalDone = Object.values(APP.progress).filter(Boolean).length;
  const totalTopics = APP.topics.length;
  document.getElementById('analytics-overall-pct').textContent = Math.round(totalDone / totalTopics * 100) + '%';
  document.getElementById('analytics-sessions').textContent = APP.sessions.length;
  const bmEl = document.getElementById('analytics-bookmarks');
  if (bmEl) bmEl.textContent = APP.bookmarks.length;
}

function drawRadarChart(stats) {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas || !canvas.getContext || !stats.length) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2 + 6, r = 78;
  ctx.clearRect(0, 0, w, h);

  const isLight = APP.theme === 'light';
  const gridColor = isLight ? 'rgba(5,3,3,0.12)' : 'rgba(255,255,255,0.14)';
  const labelColor = isLight ? '#050303' : '#9b9a9a';
  const n = stats.length;

  // Concentric pentagons
  [0.25, 0.5, 0.75, 1].forEach(level => {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i / n) - Math.PI / 2;
      const x = cx + r * level * Math.cos(ang);
      const y = cy + r * level * Math.sin(ang);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = gridColor;
    ctx.stroke();
  });

  // Axes & labels
  ctx.font = '400 11px "Geist Mono", monospace';
  ctx.textAlign = 'center';
  stats.forEach((s, i) => {
    const ang = (Math.PI * 2 * i / n) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(ang), cy + r * Math.sin(ang));
    ctx.strokeStyle = gridColor;
    ctx.stroke();

    const lx = cx + (r + 22) * Math.cos(ang);
    const ly = cy + (r + 18) * Math.sin(ang) + 4;
    ctx.fillStyle = labelColor;
    ctx.fillText(s.subject.name === 'Cyber Security' ? 'Cyber' : s.subject.name, lx, ly);
  });

  // Data polygon (minimum 12% radius so polygon is visible at 0)
  ctx.beginPath();
  stats.forEach((s, i) => {
    const val = Math.max(0.12, s.mastery / 100);
    const ang = (Math.PI * 2 * i / n) - Math.PI / 2;
    const x = cx + r * val * Math.cos(ang);
    const y = cy + r * val * Math.sin(ang);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(234, 40, 69, 0.28)';
  ctx.fill();
  ctx.strokeStyle = '#ea2845';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function exportBackup() {
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    progress: APP.progress,
    studiedNotes: APP.studiedNotes,
    quizHistory: APP.quizHistory,
    bookmarks: APP.bookmarks,
    personalNotes: APP.personalNotes,
    srs: APP.srs,
    sessions: APP.sessions,
    examDate: localStorage.getItem('rgpv_exam_date') || '',
    examName: localStorage.getItem('rgpv_exam_name') || ''
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rgpv-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup exported! 💾', 'success');
}

function importBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.progress) { APP.progress = data.progress; localStorage.setItem('rgpv_progress', JSON.stringify(APP.progress)); }
      if (data.studiedNotes) { APP.studiedNotes = data.studiedNotes; localStorage.setItem('rgpv_studied_notes', JSON.stringify(APP.studiedNotes)); }
      if (data.quizHistory) { APP.quizHistory = data.quizHistory; localStorage.setItem('rgpv_quiz_history', JSON.stringify(APP.quizHistory)); }
      if (data.bookmarks) { APP.bookmarks = data.bookmarks; localStorage.setItem('rgpv_bookmarks', JSON.stringify(APP.bookmarks)); }
      if (data.personalNotes) { APP.personalNotes = data.personalNotes; localStorage.setItem('rgpv_notes', JSON.stringify(APP.personalNotes)); }
      if (data.srs) { APP.srs = data.srs; localStorage.setItem('rgpv_srs', JSON.stringify(APP.srs)); }
      if (data.sessions) { APP.sessions = data.sessions; localStorage.setItem('rgpv_sessions', JSON.stringify(APP.sessions)); }
      if (data.examDate) localStorage.setItem('rgpv_exam_date', data.examDate);
      if (data.examName) localStorage.setItem('rgpv_exam_name', data.examName);
      renderDashboard(); renderProgress(); renderNotes(); renderBookmarks(); renderPersonalNotes(); renderAnalytics(); updateCountdown();
      showToast('Backup restored successfully! ✅', 'success');
    } catch {
      showToast('Invalid backup JSON file', 'error');
    }
  };
  reader.readAsText(file);
}

// ============================================================
// SEARCH
// ============================================================
function doSearch(query) {
  if (!query || query.trim().length < 2) return;
  navigate('search');

  const results = [];
  const q = query.trim().toLowerCase();

  APP_DATA.subjects.forEach(s => {
    (APP_DATA.notes[s.id] || []).forEach((unit, uIdx) => {
      getUnitTopics(unit).forEach((t, tIdx) => {
        if (t.title.toLowerCase().includes(q) || (t.content || '').toLowerCase().includes(q) || unit.title.toLowerCase().includes(q)) {
          results.push({ type: 'note', title: `${s.icon} ${t.title}`, snippet: (t.content || '').replace(/[#*`]/g, '').substring(0, 120) + '...', subject: s.id, unit: uIdx, topic: tIdx, label: `${s.name} • U${unit.unit}` });
        }
      });
    });
  });

  APP_DATA.tricks.forEach(t => {
    if (t.trick.toLowerCase().includes(q) || t.mnemonic.toLowerCase().includes(q) || t.detail.toLowerCase().includes(q)) {
      const s = APP_DATA.subjects.find(sx => sx.id === t.subject);
      results.push({ type: 'trick', title: `🧠 ${t.trick}`, snippet: t.mnemonic, subject: t.subject, label: s?.name });
    }
  });

  APP_DATA.subjects.forEach(s => {
    (APP_DATA.pyqs[s.id] || []).forEach((p) => {
      if (p.q.toLowerCase().includes(q) || (p.modelAnswer || '').toLowerCase().includes(q)) {
        results.push({ type: 'pyq', title: `📋 ${p.q.substring(0, 65)}...`, snippet: `${p.year} • ${p.marks} marks`, subject: s.id, label: s.name });
      }
    });
  });

  APP_DATA.flashcards.forEach((f) => {
    if (f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)) {
      const s = APP_DATA.subjects.find(sx => sx.id === f.subject);
      results.push({ type: 'flashcard', title: `🃏 ${f.q}`, snippet: f.a.substring(0, 100), subject: f.subject, label: s?.name });
    }
  });

  const container = document.getElementById('search-results-container');
  if (!results.length) {
    container.innerHTML = `<div class="empty-state"><div class="emoji">🔍</div><h3>No results for "${escapeHtml(query)}"</h3><p>Try different keywords</p></div>`;
    return;
  }

  const safeRegex = new RegExp(query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  const highlight = (text) => escapeHtml(text).replace(safeRegex, m => `<mark>${m}</mark>`);

  container.innerHTML = `<div style="margin-bottom:16px;color:var(--text2)">${results.length} result${results.length !== 1 ? 's' : ''} for "<strong>${escapeHtml(query)}</strong>"</div>` +
    results.map((r, idx) => `
      <div class="search-result-item" data-sr-idx="${idx}">
        <div class="search-result-tag">${escapeHtml(r.label)} • ${r.type.toUpperCase()}</div>
        <div class="search-result-title">${highlight(r.title)}</div>
        <div class="search-result-snippet">${highlight(r.snippet)}</div>
      </div>`).join('');

  container.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      const r = results[Number(item.dataset.srIdx)];
      const pageMap = { note: 'notes', trick: 'tricks', pyq: 'pyq', flashcard: 'flashcards' };
      navigate(pageMap[r.type] || 'notes', { subject: r.subject, unit: r.unit, topic: r.topic });
    });
  });
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${escapeHtml(msg)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = '0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================================
// NESTJS STAGE UI HELPERS (NAV DROPDOWN, HERO STARS, SHOWCASE)
// ============================================================
function toggleToolsMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('tools-menu');
  if (menu) menu.classList.toggle('open');
}

function toggleMobileDrawer(forceState) {
  const drawer = document.getElementById('mobile-drawer');
  if (!drawer) return;
  if (typeof forceState === 'boolean') {
    drawer.classList.toggle('open', forceState);
  } else {
    drawer.classList.toggle('open');
  }
}

function setQuickExamDate() {
  const input = document.getElementById('footer-exam-date');
  const date = input?.value;
  if (!date) {
    showToast('Select your target RGPV exam date first!', 'error');
    return;
  }
  const existingName = localStorage.getItem('rgpv_exam_name') || 'RGPV 5th Sem Exam';
  localStorage.setItem('rgpv_exam_date', date);
  localStorage.setItem('rgpv_exam_name', existingName);
  const pageDate = document.getElementById('exam-date-input');
  const pageName = document.getElementById('exam-name-input');
  if (pageDate) pageDate.value = date;
  if (pageName && !pageName.value) pageName.value = existingName;
  updateCountdown();
  showToast('Exam target date saved! ⏳', 'success');
}

function switchShowcase(idx) {
  const tabs = document.querySelectorAll('.showcase-tab');
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));

  const views = [
    {
      label: '{ SHIVANI_NOTES.TS }',
      page: 'notes',
      code: `<span class="tok-kw">const</span> <span class="tok-fn">studyUnit</span> = <span class="tok-kw">async</span> (subject) =&gt; {
  <span class="tok-kw">const</span> notes = <span class="tok-fn">loadShivaniTopics</span>(<span class="tok-str">'CS-501: TOC'</span>);
  <span class="tok-kw">const</span> trace = <span class="tok-fn">verifyDFA</span>(<span class="tok-str">'divisible_by_3'</span>, <span class="tok-str">'110'</span>);
  <span class="tok-kw">return</span> { topics: <span class="tok-str">'82/82'</span>, verified: trace.accepted };
};`,
      eyebrow: '{ STEP-BY-STEP CLARITY }_',
      title: 'Textbook Depth, Not Snippets',
      desc: 'Every single RGPV syllabus topic has its own page with definitions, tables, worked numericals, and self-checks.',
      btn1: { text: 'Read Notes', page: 'notes' },
      btn2: { text: '40 PYQ Answers', page: 'pyq' }
    },
    {
      label: '{ ANSWER_VERIFIER.TS }',
      page: 'verifier',
      code: `<span class="tok-cm">// Verify your written exam derivations live</span>
<span class="tok-kw">const</span> closure = <span class="tok-fn">attributeClosure</span>(<span class="tok-str">'AB'</span>, [<span class="tok-str">'A-&gt;C'</span>, <span class="tok-str">'BC-&gt;DE'</span>]);
<span class="tok-kw">const</span> cipher  = <span class="tok-fn">rsaEncrypt</span>({ p: <span class="tok-str">7</span>, q: <span class="tok-str">11</span>, e: <span class="tok-str">13</span>, msg: <span class="tok-str">9</span> });
<span class="tok-kw">const</span> perm    = <span class="tok-fn">decodeChmod</span>(<span class="tok-str">'755'</span>); <span class="tok-cm">// rwxr-xr-x</span>`,
      eyebrow: '{ ZERO ARITHMETIC MISTAKES }_',
      title: 'Recheck Before Submitting',
      desc: 'Test DFA strings, CFG CNF/GNF rules, DBMS serializability cycles, RSA modular math, and octal permissions interactively.',
      btn1: { text: 'Open Verifier', page: 'verifier' },
      btn2: { text: '23 Exam Tricks', page: 'tricks' }
    },
    {
      label: '{ IWT_LINUX_LAB.SH }',
      page: 'playground',
      code: `<span class="tok-cm"># Test DOM/CSS layouts &amp; Linux pipelines offline</span>
<span class="tok-fn">grep</span> <span class="tok-str">"ERROR"</span> /var/log/syslog | <span class="tok-fn">sort</span> | <span class="tok-fn">uniq -c</span>
<span class="tok-fn">chmod</span> <span class="tok-str">754</span> deploy.sh &amp;&amp; <span class="tok-fn">./deploy.sh</span>
<span class="tok-cm">// Switch pane to preview live HTML5 + JS code</span>`,
      eyebrow: '{ LIVE EXECUTION SANDBOX }_',
      title: 'Practice Code & CLI Together',
      desc: 'Write HTML/CSS/JS with instant iframe preview, or run ls, grep, sed, awk, chmod & git commands inside a simulated shell.',
      btn1: { text: 'Launch Lab', page: 'playground' },
      btn2: { text: 'SRS Flashcards', page: 'flashcards' }
    }
  ];

  const v = views[idx] || views[0];
  const labelEl = document.getElementById('showcase-win-label');
  const openBtn = document.getElementById('showcase-open-btn');
  const bodyEl = document.getElementById('showcase-win-body');
  if (labelEl) labelEl.textContent = v.label;
  if (openBtn) openBtn.setAttribute('onclick', `navigate('${v.page}')`);
  if (bodyEl) {
    bodyEl.innerHTML = `
      <pre class="syntax-code">${v.code}</pre>
      <div>
        <span class="eyebrow">${v.eyebrow}</span>
        <h3 style="font-size:24px;margin-bottom:10px">${v.title}</h3>
        <p style="color:var(--pewter);margin-bottom:20px">${v.desc}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-bone" onclick="navigate('${v.btn1.page}')">${v.btn1.text}</button>
          <button class="btn btn-ash" onclick="navigate('${v.btn2.page}')">${v.btn2.text}</button>
        </div>
      </div>`;
  }
}

function initHeroStars() {
  const canvas = document.getElementById('heroStars');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const frame = canvas.parentElement;

  const stars = Array.from({ length: 48 }, (_, i) => ({
    xRatio: ((i * 73 + 19) % 100) / 100,
    yRatio: ((i * 41 + 11) % 72) / 100,
    r: i % 5 === 0 ? 1.6 : 1.0,
    crimson: i % 7 === 0,
    phase: i * 0.7
  }));

  function paint(tick) {
    const w = frame ? frame.clientWidth : 1200;
    const h = frame ? frame.clientHeight : 540;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    stars.forEach(st => {
      const alpha = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(tick * 0.015 + st.phase));
      ctx.beginPath();
      ctx.arc(st.xRatio * w, st.yRatio * h, st.r, 0, Math.PI * 2);
      ctx.fillStyle = st.crimson
        ? `rgba(234, 40, 69, ${(alpha * 1.4).toFixed(2)})`
        : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      ctx.fill();
    });
  }

  let frameTick = 0;
  paint(0);
  if (window._heroStarsTimer) clearInterval(window._heroStarsTimer);
  window._heroStarsTimer = setInterval(() => {
    if (APP.currentPage === 'dashboard') paint(++frameTick);
  }, 90);
}

// ============================================================
// EVENTS
// ============================================================
function attachEvents() {
  document.getElementById('mobile-nav-toggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMobileDrawer();
  });

  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('tools-dropdown');
    if (dropdown && !dropdown.contains(e.target)) closeToolsMenu();
    const drawer = document.getElementById('mobile-drawer');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (drawer?.classList.contains('open') && !drawer.contains(e.target) && toggleBtn && !toggleBtn.contains(e.target)) {
      toggleMobileDrawer(false);
    }
  });

  const savedDate = localStorage.getItem('rgpv_exam_date');
  const footerDate = document.getElementById('footer-exam-date');
  const pageDate = document.getElementById('exam-date-input');
  if (savedDate) {
    if (footerDate) footerDate.value = savedDate;
    if (pageDate) pageDate.value = savedDate;
  }

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  const searchInput = document.getElementById('search-input');
  let searchTimeout;
  searchInput?.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => doSearch(e.target.value), 350);
  });
  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doSearch(searchInput.value);
  });

  document.getElementById('flashcard')?.addEventListener('click', flipCard);

  document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'SELECT') return;
    if (APP.currentPage === 'flashcards') {
      if (e.key === 'ArrowRight') nextCard(1);
      if (e.key === 'ArrowLeft') nextCard(-1);
      if (e.key === ' ') { e.preventDefault(); flipCard(); }
    }
    if (APP.currentPage === 'quiz' && e.key >= '1' && e.key <= '4') {
      selectOption(parseInt(e.key) - 1);
    }
  });

  setInterval(updateCountdown, 1000);
  renderSessionLog();
}
