# RGPV 5th Sem CSE — Study Hub

An offline-ready static web app and Progressive Web App (PWA) for **RGPV B.Tech CSE 5th Semester** covering **TOC, DBMS, Cyber Security, IWT, and Linux Lab**—styled with a **NestJS Crimson-Soot** dark interface (`#050303` canvas, `#ea2845` crimson accents, `Manrope` + `Geist Mono`).

Zero backend, zero login, and zero build tools required—everything runs locally in the browser and persists progress in `localStorage` with JSON Export/Import backup.

---

## Subjects Covered

| Code | Subject | Units | Detailed Topics |
|---|---|---:|---:|
| `CS-501` | Theory of Computation (TOC) | 5 | 24 |
| `CS-502` | Database Management Systems (DBMS) | 5 | 18 |
| `CS-503(C)` | Cyber Security | 5 | 15 |
| `CS-504(A)` | Internet & Web Technology (IWT) | 5 | 15 |
| `CS-505` | Linux Lab | 5 | 10 |
| **Total** | **5 Subjects** | **25** | **82 topics** |

---

## Key Features

- **Detailed Syllabus Notes (`data/notes/*.js`):** Topic-by-topic textbook explanations with tables, syntax examples, and exam self-checks across all 25 units (82 topics).
- **Interactive Mind Maps & Visual Cards (`js/mindmaps.js`):** 25 clickable unit branches + 10 downloadable PNG visual diagrams (Chomsky Hierarchy, Automata Memory Ladder, 3-Schema ECI, Normalization Staircase, CIA Triad, RSA Cheat Map, CSS Box Model, Sessions vs Cookies, Linux HKSA Onion, `chmod` 4-2-1 Matrix).
- **Answer Rechecker Lab (`js/verifiers.js`):**
  - **TOC:** DFA String Trace Verifier (`divisible by 3`, `ends with 01`, `even 0s`) & CNF/GNF grammar rule checker.
  - **DBMS:** Attribute closure ($X^+$), candidate key discovery, `1NF/2NF/3NF/BCNF` checker & conflict serializability precedence graph generator.
  - **Cyber Security:** Step-by-step RSA key generation, encryption, and round-trip decryption verifier.
  - **Linux:** Interactive `chmod` permission grid & octal converter (`755`, `644`, etc.).
  - **IWT:** CSS Box Model (`content-box` vs `border-box`) size calculator & CSS specificity scorer.
- **IWT & Linux Code Lab (`js/playground.js`):** Live HTML/CSS/JS iframe sandbox with exam presets (`Form Validation`, `Flexbox + Box Model`, `DOM Events`), simulated Linux terminal supporting pipes (`|`), `ls`, `cat`, `grep`, `sed`, `awk`, `wc`, `chmod`, `ps`, plus Bash lab runners (Prime, Factorial, Fibonacci, `wc`).
- **40 PYQs + Model Answers (`data/pyq_answers.js`):** Repeated university exam questions with quick hints and structured 7/10-mark answers.
- **40 MCQ Quizzes & 34 SM-2 Flashcards (`data/content.js`):** Keyboard shortcuts supported (`Space`/Arrows on Flashcards, keys `1`–`4` on Quizzes).
- **23 Memory Tricks & Mnemonics:** Quick recall rules like `ECI`, `RAT`, `HKSA`, `My Big Purple Cat`, and IT Act 2000 section shortcuts.
- **Study Utilities (`js/app.js`):** 44-item syllabus progress checklist, 5-subject Analytics Radar chart, JSON Export/Import backup, Pomodoro Timer (`25/5/15`), Live Exam Countdown, Personal Notes, Bookmarks, Global Search, and Dark/Light toggle.

---

## Project Structure

```text
RGPV_StudyApp/
├── index.html               # App shell, navigation & all views
├── manifest.json            # PWA manifest (icons, shortcuts, theme)
├── sw.js                    # Service Worker for offline caching
├── BUILD_ANDROID_APK.md     # Guide to wrap as an Android .apk via Capacitor
├── css/
│   └── style.css            # Crimson-Soot design tokens, responsive layout
├── data/
│   ├── content.js           # Subjects, summaries, 34 flashcards, 40 MCQs, 40 PYQs, 23 tricks
│   ├── pyq_answers.js       # Full structured 7/10-mark answers for all 40 PYQs
│   └── notes/
│       ├── toc.js           # CS-501 detailed topic notes (24 topics)
│       ├── dbms.js          # CS-502 detailed topic notes (18 topics)
│       ├── cyber.js         # CS-503(C) detailed topic notes (15 topics)
│       ├── iwt.js           # CS-504(A) detailed topic notes (15 topics)
│       └── linux.js         # CS-505 detailed topic notes (10 topics)
├── js/
│   ├── app.js               # State management, navigation, SRS, analytics, countdown
│   ├── mindmaps.js          # SVG mind maps & PNG export
│   ├── verifiers.js         # Interactive exam answer recheckers
│   └── playground.js        # Live HTML/CSS/JS preview & virtual Linux shell
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

---

## Run Locally

Open `index.html` directly in a browser, or serve locally via any static HTTP server (recommended so the Service Worker registers properly):

```bash
# Python 3
python -m http.server 8080
# Then open http://localhost:8080
```

Or use **VS Code → Live Server ("Go Live")**.

---

## Deploy Online (Free HTTPS)

### Option 1: Netlify Drop (Fastest, No Git Needed)
1. Visit https://app.netlify.com/drop
2. Drag and drop the entire `RGPV_StudyApp` folder.
3. Get an instant live `https://<site>.netlify.app` link.

### Option 2: GitHub Pages
```powershell
git init -b main
git add .
git commit -m "Initial deploy of RGPV 5th Sem Study App"
git remote add origin https://github.com/<your-username>/rgpv-study-app.git
git push -u origin main
```
Then open **Repository Settings → Pages → Deploy from a branch** (`main`, `/ (root)`).

### Option 3: Vercel / Cloudflare Pages
- **Build Command:** *(leave blank)*
- **Output / Root Directory:** `.`

---

## Install on Phone (PWA / APK)

- **Install as PWA:** Open your deployed `https://` URL in Chrome (Android or Desktop) and select **Install App / Add to Home Screen**. All app files cache automatically for offline revision.
- **Build an Android `.apk`:** Follow [BUILD_ANDROID_APK.md](./BUILD_ANDROID_APK.md) using Capacitor and Android Studio.
