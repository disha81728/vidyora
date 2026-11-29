// ============================================================
// RGPV CS-501: Theory of Computation (TOC) — Detailed Topic Notes
// Shivani & Textbook Edition (Units 1 to 5, Topic-by-Topic)
// ============================================================

(function () {
  if (typeof APP_DATA === 'undefined') return;
  APP_DATA.notes = APP_DATA.notes || {};

  APP_DATA.notes.toc = [
    // ==================== UNIT 1 ====================
    {
      unit: 1,
      title: "Introduction of Automata Theory",
      topics: [
        {
          title: "1.1 Mathematical Preliminaries & Examples of Automata Machines",
          marks: "5–7 Marks",
          content: `### 📌 What is Automata Theory?
**Automata Theory** is the study of abstract mathematical machines (*automata*) and the computational problems that can be solved using them. An **automaton** is a self-operating machine that reads a sequence of discrete inputs, changes its internal **state** according to fixed transition rules, and produces a decision (Accept/Reject) or an output string.

### 🔤 Fundamental Mathematical Definitions
1. **Symbol:** An indivisible entity (e.g., \`0\`, \`1\`, \`a\`, \`b\`).
2. **Alphabet (Σ):** A finite, non-empty set of symbols.
   *Example:* \`Σ = {0, 1}\` (binary alphabet), \`Σ = {a, b, ..., z}\` (English lowercase).
3. **String (Word, w):** A finite sequence of symbols chosen from \`Σ\`.
   *Example:* \`w = "0110"\`, length \`|w| = 4\`.
4. **Empty String (ε or λ):** The unique string containing zero symbols (\`|ε| = 0\`).
5. **Length & Reversal:** If \`w = "abc"\`, \`|w| = 3\` and reversal \`w^R = "cba"\`.
6. **Powers of Alphabet (Σ^k):** Set of all strings of exact length \`k\`.
   *Example for \`Σ = {0, 1}\`:*
   - \`Σ^0 = {ε}\`
   - \`Σ^1 = {0, 1}\`
   - \`Σ^2 = {00, 01, 10, 11}\`
7. **Kleene Closure (Σ*) vs Positive Closure (Σ+):**
   - **\`Σ*\`** = \`Σ^0 ∪ Σ^1 ∪ Σ^2 ∪ ...\` (ALL finite strings including \`ε\`)
   - **\`Σ+\`** = \`Σ^1 ∪ Σ^2 ∪ Σ^3 ∪ ... = Σ* − {ε}\` (all non-empty strings)
8. **Language (L):** Any subset of \`Σ*\` (\`L ⊆ Σ*\`).
   *Example:* \`L = {w ∈ {0,1}* | w has even number of 1s}\`.

### ⚙️ Real-World & Classic Examples of Automata Machines
1. **Automatic Door / Elevator Controller:**
   - *States:* \`{Door_Closed, Door_Open}\`
   - *Inputs:* \`{Person_Detected, Clear_Timer_Expired}\`
   - *Behavior:* When \`Door_Closed\` receives \`Person_Detected\`, it transitions to \`Door_Open\`.
2. **Vending Machine (Accepts ₹10 in ₹5 coins):**
   - *States:* \`q0\` (₹0), \`q5\` (₹5), \`q10\` (₹10 — Dispense item)
   - *Transitions:* \`q0 --(₹5)--> q5 --(₹5)--> q10\`.
3. **Even Parity Checker (Digital Logic):**
   - Reads a binary stream bit-by-bit.
   - *States:* \`Even\` (start & final) and \`Odd\`.
   - Reading \`0\` keeps state unchanged; reading \`1\` toggles \`Even ↔ Odd\`.
   - Ends in \`Even\` iff total number of \`1\`s is even!
4. **Lexical Analyzer (Compiler Front-End):**
   - Scans source code character-by-character to recognize keywords (\`if\`, \`while\`), identifiers (\`[a-zA-Z_][a-zA-Z0-9_]*\`), and numbers.

> 🧠 **Memory Trick:** Remember the hierarchy: **Symbol → Alphabet (Σ) → String (w) → Language (L ⊆ Σ*) → Automaton (Machine recognizing L)**.`
        },
        {
          title: "1.2 Finite Automata as Language Acceptor & Translator",
          marks: "7 Marks",
          content: `### 📌 What is a Finite Automaton (FA)?
A **Finite Automaton (FA)** is the simplest mathematical computing model with a **finite number of states** and **no external memory** (no stack or tape). Every FA has:
- An **Input Tape** divided into cells holding the input string (read left-to-right, one symbol at a time).
- A **Read Head** moving strictly one cell right per step.
- A **Finite Control** holding the current state and transition rules.

\`\`\`text
Input Tape:  | a | b | b | a | $ |
               ▲
         [ Read Head ] ──► [ Finite Control (States Q, Transition δ) ] ──► Accept / Reject (or Output)
\`\`\`

### 1️⃣ Finite Automaton as a Language Acceptor
When an FA is used as an **Acceptor (Recognizer)**, its output is strictly binary: **YES (Accept)** or **NO (Reject)**.
- **Formal 5-Tuple:** \`M = (Q, Σ, δ, q0, F)\`
  - \`Q\`: Finite non-empty set of states
  - \`Σ\`: Finite input alphabet
  - \`δ\`: Transition function \`Q × Σ → Q\`
  - \`q0 ∈ Q\`: Start state
  - \`F ⊆ Q\`: Set of final (accepting) states
- **Acceptance Condition:** A string \`w\` is accepted by \`M\` if starting from \`q0\` and reading all symbols of \`w\`, the machine stops in a state \`q ∈ F\`.
- **Language of M:** \`L(M) = { w ∈ Σ* | δ*(q0, w) ∈ F }\`.

#### ✍️ Worked Example (Acceptor): Strings over \`{0, 1}\` containing \`"101"\` as a substring
- **States:**
  - \`q0\`: Start state (no match yet)
  - \`q1\`: Matched \`"1"\`
  - \`q2\`: Matched \`"10"\`
  - \`q3\`: Matched \`"101"\` (**Final / Trap-Accept state**)
- **Transition Table:**

| State | Input \`0\` | Input \`1\` |
|---|---|---|
| → q0 | q0 | q1 |
| q1 | q2 | q1 |
| q2 | q0 | q3 |
| *q3 | q3 | q3 |

- **Trace \`"01010"\`:** \`q0 --0--> q0 --1--> q1 --0--> q2 --1--> q3 --0--> q3 ∈ F\` → **ACCEPTED ✓**

### 2️⃣ Finite Automaton as a Language Translator (Transducer)
When an FA acts as a **Translator**, instead of merely saying Accept/Reject, it maps each input string from \`Σ*\` into an output string over an output alphabet \`Δ*\`.
- **Formal 6-Tuple:** \`M = (Q, Σ, Δ, δ, λ, q0)\` (note: NO final states \`F\`, because it outputs continuously!).
- Two classic models exist:
  1. **Moore Machine:** Output depends **only on current state** (\`λ: Q → Δ\`).
  2. **Mealy Machine:** Output depends on **current state AND input symbol** (\`λ: Q × Σ → Δ\`).
- *Example Application:* A **1's Complement Binary Translator** (Mealy machine with 1 state \`q0\`: on \`0\` output \`1\`, on \`1\` output \`0\`; input \`1011\` translates immediately to \`0100\`).`
        },
        {
          title: "1.3 Moore Machine & Mealy Machine (Design & Comparison)",
          marks: "7–10 Marks",
          content: `### 📌 1. Moore Machine
Named after **Edward F. Moore**, a Moore machine associates an **output symbol with every state**. Whenever the machine enters a state \`q\`, it emits the output assigned to \`q\` — independent of how it got there.

**Formal 6-Tuple:** \`M = (Q, Σ, Δ, δ, λ, q0)\`
- \`Q\`: Finite set of states | \`Σ\`: Input alphabet | \`Δ\`: Output alphabet
- \`δ: Q × Σ → Q\`: Next-state transition function
- \`λ: Q → Δ\`: Output function mapping **State → Output**
- \`q0 ∈ Q\`: Initial state
- **Important Property:** Because \`q0\` already emits \`λ(q0)\` before reading any input, an input string of length \`n\` produces an output string of length **\`n + 1\`**.

#### ✍️ Worked Example (Moore): Output \`"1"\` whenever input ends in \`"01"\`, otherwise output \`"0"\`
- States:
  - \`q0 / 0\` (Start, seen nothing or ended in \`1\`)
  - \`q1 / 0\` (Ended in \`0\`)
  - \`q2 / 1\` (Ended in \`01\` → emits \`1\`)
- Transitions:
  - \`q0\`: on \`0 → q1\`, on \`1 → q0\`
  - \`q1\`: on \`0 → q1\`, on \`1 → q2\`
  - \`q2\`: on \`0 → q1\`, on \`1 → q0\`
- **Trace on \`"101"\` (length 3):**
  \`q0(0) --1--> q0(0) --0--> q1(0) --1--> q2(1)\` → Output = **\`"0001"\`** (length \`4 = 3 + 1\`).

---

### 📌 2. Mealy Machine
Named after **George H. Mealy**, a Mealy machine associates an **output symbol with every transition edge**.

**Formal 6-Tuple:** \`M = (Q, Σ, Δ, δ, λ, q0)\`
- \`δ: Q × Σ → Q\`: Next-state transition function
- \`λ: Q × Σ → Δ\`: Output function mapping **(State, Input) → Output**
- **Important Property:** Produces output ONLY on transitions, so input length \`n\` produces output length **\`n\`** (faster response by 1 clock cycle in hardware!).

#### ✍️ Worked Example (Mealy): 2's Complement of Binary Number (Read LSB → MSB)
*Rule for 2's complement (right-to-left):* Copy all bits unchanged up to and including the FIRST \`1\`; after the first \`1\`, invert every subsequent bit (\`0 ↔ 1\`)!
- **States:** \`q0\` (before seeing first \`1\`), \`q1\` (after seeing first \`1\`).
- **Transition + Output Table:**

| Current State | Input \`0\` (Next / Out) | Input \`1\` (Next / Out) |
|---|---|---|
| → q0 | q0 / \`0\` | q1 / \`1\` |
| q1 | q1 / \`1\` | q1 / \`0\` |

- **Trace on \`10100\` (read LSB→MSB: \`0, 0, 1, 0, 1\`):**
  1. \`q0 --(0/0)--> q0\`
  2. \`q0 --(0/0)--> q0\`
  3. \`q0 --(1/1)--> q1\` (first \`1\` seen!)
  4. \`q1 --(0/1)--> q1\` (inverted)
  5. \`q1 --(1/0)--> q1\` (inverted)
  Output LSB→MSB: \`00110\` ⇒ MSB→LSB = **\`01100\`** (Check: \`10100\` is 20, \`01100\` is 12; \`20 + 12 = 32 = 2⁵\` ✓!).

---

### 📊 Comparison: Moore vs Mealy Machine
| Basis | Moore Machine | Mealy Machine |
|---|---|---|
| **Output depends on** | Present **State only** (\`λ: Q → Δ\`) | Present **State + Present Input** (\`λ: Q × Σ → Δ\`) |
| **Output placement** | Inside state / last column of table | Along transition arrow / inside table cells |
| **Number of states** | **More states** required | **Fewer states** required |
| **Output string length** | \`n + 1\` for input of length \`n\` | \`n\` for input of length \`n\` |
| **Hardware speed** | Synchronous (changes on clock edge) | Reacts immediately to input change (async risk) |

> 🧠 **Memory Trick:** **Mo**ore = **Mo**re states, output on **St**ate; **Mea**ly = **Me**ans (transition), output length = \`n\`.`
        },
        {
          title: "1.4 Composite Machines (Series & Parallel Composition)",
          marks: "7 Marks",
          content: `### 📌 What is a Composite Machine?
A **Composite Machine** is built by combining **two or more finite state transducers (Moore or Mealy machines)** so they work together as one unified machine. Just like functions \`g(f(x))\` or circuits wired in sequence/parallel, combining small simple machines lets us build complex translators systematically.

---

### 🔗 Type 1: Series (Cascade) Composition
The **output** of Machine \`M1\` is fed directly as the **input** to Machine \`M2\`:
\`\`\`text
Input x ──► [ Machine M1 ] ──(y = M1(x))──► [ Machine M2 ] ──► Final Output z
\`\`\`
- Let \`M1 = (Q1, Σ, Γ, δ1, λ1, q0)\` and \`M2 = (Q2, Γ, Δ, δ2, λ2, p0)\` (Notice \`M1\`'s output alphabet \`Γ\` must equal \`M2\`'s input alphabet!).
- **Composite State Set:** Cartesian Product \`Q = Q1 × Q2\` (ordered pairs \`(q, p)\`).
- **Start State:** \`(q0, p0)\`.
- **Composite Transition & Output (for Mealy):**
  On input \`a\` in state \`(q, p)\`:
  1. \`M1\` moves to \`q' = δ1(q, a)\` and emits intermediate symbol \`b = λ1(q, a)\`.
  2. \`M2\` consumes \`b\`, moves to \`p' = δ2(p, b)\`, and emits final output \`c = λ2(p, b)\`.
  3. So \`δ((q, p), a) = (q', p')\` and \`λ((q, p), a) = c\`.

#### ✍️ Worked Example: Series Composition
Let **\`M1\`** (1's complementer, 1 state \`q0\`): \`0 → 1\`, \`1 → 0\`.
Let **\`M2\`** (Parity output Mealy machine, states \`p0\` even, \`p1\` odd):
- \`p0\`: \`0 → p0/0\`, \`1 → p1/1\`
- \`p1\`: \`0 → p1/1\`, \`1 → p0/0\`
**Construct Composite \`M = M1 → M2\`:**
- Combined states: \`(q0, p0)\` (start) and \`(q0, p1)\`.
- From \`(q0, p0)\` on input \`0\`: \`M1\` outputs \`1\` → \`M2\` at \`p0\` reads \`1\` → goes to \`p1\` outputting \`1\`. Thus \`(q0, p0) --(0/1)--> (q0, p1)\`.
- From \`(q0, p0)\` on input \`1\`: \`M1\` outputs \`0\` → \`M2\` at \`p0\` reads \`0\` → stays at \`p0\` outputting \`0\`. Thus \`(q0, p0) --(1/0)--> (q0, p0)\`.
- *Meaning:* \`M\` outputs the parity of \`0\`s in the original input string!

---

### ⚡ Type 2: Parallel Composition
Both machines \`M1\` and \`M2\` receive the **same input \`x\` simultaneously**, producing paired output \`(y1, y2)\`:
\`\`\`text
          ┌──► [ Machine M1 ] ──► y1
Input x ──┤
          └──► [ Machine M2 ] ──► y2   ⇒  Combined Output = (y1, y2)
\`\`\`
- Combined states = \`Q1 × Q2\`, Output alphabet = \`Δ1 × Δ2\`.
- \`δ((q, p), a) = (δ1(q, a), δ2(p, a))\` and \`λ((q, p), a) = (λ1(q, a), λ2(p, a))\`.

> ✅ **Exam Tip:** Always check that \`M1\`'s output alphabet matches \`M2\`'s input alphabet in Series Composition, and never forget to trace only **reachable** state pairs from \`(q0, p0)\`!`
        },
        {
          title: "1.5 Conversion: Mealy Machine ↔ Moore Machine (With Solved Examples)",
          marks: "10 Marks (Very Important!)",
          content: `### 🔄 Part A: Converting Mealy Machine → Moore Machine
**Core Idea:** In a Moore machine, output belongs to the *state*, not the arrow. So if a Mealy state \`q\` can be entered with **two different outputs** (say \`0\` on one arrow and \`1\` on another), we must **split \`q\`** into separate Moore states: \`[q, 0]\` and \`[q, 1]\`!

**Step-by-Step Algorithm:**
1. For every state \`q ∈ Q\`, inspect all **incoming transitions** and collect the distinct output symbols associated with arrows entering \`q\`.
2. **Split State:** If \`q\` receives \`k\` distinct outputs \`b1, b2, ..., bk\`, create \`k\` Moore states: \`[q, b1], [q, b2], ..., [q, bk]\` with outputs \`b1, ..., bk\`.
   *(If a state \`q\` has NO incoming edges, e.g., \`q0\`, assign a default output \`0\` or \`ε\` to \`[q0, 0]\`; if \`q0\` gets split, create a new start state outputting \`ε\` or pick \`[q0, 0]\` as start if standard convention allows).*
3. **Copy Transitions:** For every split state \`[q, b]\` and input \`a\`: if Mealy had \`δ(q, a) = p\` with output \`c\`, add transition \`δ'([q, b], a) = [p, c]\`.

#### ✍️ Worked Example 1: Mealy → Moore
Consider a Mealy Machine over \`Σ = {a, b}\`, \`Δ = {0, 1}\`:
- \`q0\` (start): \`a → q1 / 0\`, \`b → q2 / 1\`
- \`q1\`: \`a → q1 / 1\`, \`b → q2 / 0\`
- \`q2\`: \`a → q1 / 0\`, \`b → q0 / 1\`

**Step 1 (Check incoming outputs for each state):**
- \`q0\`: receives only \`1\` (from \`q2\` on \`b\`) → stays 1 state: **\`[q0, 1]\`**
- \`q1\`: receives \`0\` (from \`q0, q2\`) AND \`1\` (from \`q1\`) → **SPLIT into \`[q1, 0]\` and \`[q1, 1]\`**!
- \`q2\`: receives \`1\` (from \`q0\`) AND \`0\` (from \`q1\`) → **SPLIT into \`[q2, 0]\` and \`[q2, 1]\`**!

**Step 2 (Build Moore Transition Table):**

| Moore State | Input \`a\` | Input \`b\` | Output |
|---|---|---|---|
| → [q0, 1] | [q1, 0] | [q2, 1] | \`1\` |
| [q1, 0] | [q1, 1] | [q2, 0] | \`0\` |
| [q1, 1] | [q1, 1] | [q2, 0] | \`1\` |
| [q2, 0] | [q1, 0] | [q0, 1] | \`0\` |
| [q2, 1] | [q1, 0] | [q0, 1] | \`1\` |

*Notice:* Original Mealy had **3 states**; converted Moore has **5 states**!

---

### 🔄 Part B: Converting Moore Machine → Mealy Machine (Easier!)
**Core Idea:** Push each destination state's output **backward onto its incoming transition arrow**! Number of states stays **identical** (no splitting ever needed!).

**Formula:**
For every state \`q\` and input \`a\`:
- Next state stays the same: \`δ'(q, a) = δ(q, a) = p\`
- Output on arrow = output of **destination state \`p\`**: \`λ'(q, a) = λ_Moore(δ(q, a))\`!

#### ✍️ Worked Example 2: Moore → Mealy
Given Moore Machine:
- \`q0\` (out \`0\`): \`a → q1\`, \`b → q0\`
- \`q1\` (out \`1\`): \`a → q1\`, \`b → q2\`
- \`q2\` (out \`0\`): \`a → q1\`, \`b → q0\`

**Convert to Mealy Table (Look up destination state's output!):**

| State | Input \`a\` (Next / Out) | Input \`b\` (Next / Out) |
|---|---|---|
| → q0 | q1 / **\`1\`** (since λ(q1)=1) | q0 / **\`0\`** (since λ(q0)=0) |
| q1 | q1 / **\`1\`** (since λ(q1)=1) | q2 / **\`0\`** (since λ(q2)=0) |
| q2 | q1 / **\`1\`** (since λ(q1)=1) | q0 / **\`0\`** (since λ(q0)=0) |

- **Self-Verification Check:** Trace \`"aab"\` on both:
  - Moore: \`q0(0) --a--> q1(1) --a--> q1(1) --b--> q2(0)\` → outputs after input: \`1, 1, 0\`.
  - Mealy: \`q0 --(a/1)--> q1 --(a/1)--> q1 --(b/0)--> q2\` → outputs: \`1, 1, 0\`. **Exact match ✓!**`
        }
      ]
    },

    // ==================== UNIT 2 ====================
    {
      unit: 2,
      title: "Finite Automata, Minimization, Regular Expressions & Arden's Theorem",
      topics: [
        {
          title: "2.1 DFA & NDFA (NFA) — Definitions, Differences & Worked Designs",
          marks: "7–10 Marks",
          content: `### 📌 1. Deterministic Finite Automaton (DFA)
A **DFA** has **zero ambiguity** at every step: from any state, reading any input symbol leads to **one and only one** next state.
- **5-Tuple:** \`M = (Q, Σ, δ, q0, F)\` where \`δ: Q × Σ → Q\`.
- **Completeness Rule:** Every state MUST have \`|Σ|\` outgoing arrows (use a **Dead / Trap State** if a path leads to guaranteed rejection!).

#### ✍️ Worked DFA Example: Accept strings over \`{a, b}\` starting with \`"ab"\`
- \`q0\` (start): on \`a → q1\`, on \`b → q_dead\`
- \`q1\`: on \`a → q_dead\`, on \`b → q2\`
- \`q2\` (**Final**): on \`a → q2\`, on \`b → q2\`
- \`q_dead\` (Trap): on \`a → q_dead\`, on \`b → q_dead\`

---

### 📌 2. Non-Deterministic Finite Automaton (NDFA / NFA)
An **NFA** relaxes determinism: from a state on an input symbol, it can branch to **multiple states**, go to **zero states** (die), or jump via **ε-transitions** without consuming any input!
- **5-Tuple:** \`M = (Q, Σ, δ, q0, F)\` where \`δ: Q × (Σ ∪ {ε}) → 2^Q\` (Power Set of \`Q\`).
- **Acceptance:** String \`w\` is accepted if **AT LEAST ONE** valid path from \`q0\` ends in \`F\` after consuming \`w\`.

#### ✍️ Worked NFA Example: Accept strings over \`{a, b}\` ending in \`"abb"\`
Notice how easy the NFA is (no dead-state arrows needed!):
- \`q0 --a,b--> q0\` (guess loop) AND \`q0 --a--> q1 --b--> q2 --b--> *q3\`.
- For \`"aabb"\`: One path stays in \`q0\` and dies; another path guesses correctly at the 2nd \`a\` and reaches \`*q3\` → **ACCEPTED ✓**!

### 📊 DFA vs NDFA Comparison Table
| Feature | DFA | NDFA (NFA) |
|---|---|---|
| Transition function \`δ\` | \`Q × Σ → Q\` (single state) | \`Q × (Σ ∪ {ε}) → 2^Q\` (set of states) |
| ε (Null) moves | **Not allowed** | **Allowed** |
| Backtracking / Guessing | Single deterministic path | Explores multiple parallel paths |
| Dead state needed? | Yes (total function) | No (missing edge simply halts branch) |
| Design ease | Harder to draw directly | Much easier to construct |
| Hardware / Code speed | \`O(n)\` time (fast) | Slower without conversion (\`O(n · |Q|²)\`) |
| Expressive power | **Both recognize ONLY Regular Languages!** | **Identical power to DFA!** |`
        },
        {
          title: "2.2 Conversion of NDFA (and ε-NFA) to DFA",
          marks: "10 Marks (Guaranteed Exam Topic!)",
          content: `### 📌 Part A: Subset Construction (NFA without ε → DFA)
Since an NFA can be in a *subset* of states simultaneously, each DFA state represents a **subset of NFA states**!

**Algorithm:**
1. Start DFA state = \`{q0}\`.
2. For each unexplored DFA state \`S = {p1, p2, ...}\` and each input symbol \`a ∈ Σ\`:
   Compute \`δ'(S, a) = ⋃_{p ∈ S} δ(p, a)\`.
   If this resulting set is new (and non-empty, or assign \`∅\` to a Dead state), add it to DFA states list.
3. Repeat until no new subsets are discovered.
4. Any DFA subset containing **at least one NFA final state** is a **DFA Final State**.

#### ✍️ Worked Example 1: Convert NFA to DFA
Given NFA over \`{0, 1}\`: Start \`q0\`, Final \`{q2}\`.
- \`q0\`: \`0 → {q0, q1}\`, \`1 → {q0}\`
- \`q1\`: \`0 → ∅\`, \`1 → {q2}\`
- \`q2\`: \`0 → ∅\`, \`1 → ∅\`

**Step-by-Step Subset Table:**

| DFA State | Input \`0\` | Input \`1\` | Final? |
|---|---|---|---|
| → [q0] | [q0, q1] | [q0] | No |
| [q0, q1] | \`δ(q0,0)∪δ(q1,0)\` = **[q0, q1]** | \`δ(q0,1)∪δ(q1,1)\` = **[q0, q2]** | No |
| *[q0, q2] | \`δ(q0,0)∪δ(q2,0)\` = **[q0, q1]** | \`δ(q0,1)∪δ(q2,1)\` = **[q0]** | **Yes** (\`q2 ∈ S\`) |

Done! All 3 states (\`[q0]\`, \`[q0,q1]\`, \`[q0,q2]\`) have complete transitions!

---

### 📌 Part B: Conversion of ε-NFA → DFA (Using ε-Closure!)
**Definition:** **\`ε-closure(q)\`** is the set of all states reachable from \`q\` using **zero or more ε-transitions** (always includes \`q\` itself!).

**Algorithm:**
1. Start DFA state \`A = ε-closure(q0)\`.
2. For each DFA state \`S\` and input \`a ∈ Σ\`:
   \`δ'(S, a) = ε-closure( ⋃_{p ∈ S} δ(p, a) )\`
   *(Read: First follow \`a\` edges from every state in \`S\`, then take \`ε-closure\` of everything reached!)*
3. Repeat until all reachable subsets are processed.

#### ✍️ Worked Example 2: ε-NFA → DFA
Suppose \`q0 --ε--> q1 --a--> q1 --ε--> q2\` and \`q2 --b--> *q3\`.
- \`ε-closure(q0) = {q0, q1, q2}\` (Start State **\`A\`**)
- From \`A = {q0, q1, q2}\`:
  - On \`a\`: \`q1 --a--> q1\`, then \`ε-closure({q1}) = {q1, q2}\` (**\`B\`**)
  - On \`b\`: \`q2 --b--> q3\`, \`ε-closure({q3}) = {q3}\` (**\`*C\`** — Final!)
- From \`B = {q1, q2}\`:
  - On \`a\`: \`ε-closure({q1}) = {q1, q2} = B\`
  - On \`b\`: \`ε-closure({q3}) = {q3} = *C\`
- From \`*C = {q3}\`:
  - On \`a → ∅\` (Dead state \`D\`), on \`b → ∅\` (Dead state \`D\`).

> ✅ **Self-Recheck:** For an NFA with \`n\` states, the converted DFA can have at most \`2^n\` states, though usually only a small subset is reachable.`
        },
        {
          title: "2.3 Minimization of Automata Machines (Partition Method)",
          marks: "10 Marks (Repeated PYQ!)",
          content: `### 📌 Why Minimize a DFA?
Different DFAs can recognize the exact same language, but the **Minimal DFA** (unique up to state renaming by the **Myhill-Nerode Theorem**) has the smallest possible number of states — saving hardware flip-flops and memory.

### ⚙️ Equivalence Partition Algorithm (0-Equivalence, 1-Equivalence, ...)
Two states \`p\` and \`q\` are **k-equivalent** if for every input string of length \`≤ k\`, both lead to final states or both lead to non-final states.

1. **Step 1 (Remove Unreachable States):** Drop any state that cannot be reached from \`q0\`.
2. **Step 2 (Base Partition \`Π0\`):** Divide states into TWO groups:
   - Group 1: All **Non-Final** states (\`Q − F\`)
   - Group 2: All **Final** states (\`F\`)
3. **Step 3 (Refine \`Πk → Π_{k+1}\`):** Two states \`p, q\` in the same group stay together ONLY IF for **every input symbol \`a ∈ Σ\`**, \`δ(p, a)\` and \`δ(q, a)\` fall into the **same group** of \`Πk\`. Otherwise, split them!
4. **Step 4 (Stop):** When \`Π_{k+1} == Πk\`, stop! Each remaining block becomes ONE state of the minimized DFA.

---

#### ✍️ Worked Example: Minimize a 6-State DFA over \`Σ = {0, 1}\`
Given states \`{q0 (start), q1, q2, q3, q4, q5}\`, Final states = \`{q2, q3, q4}\`:

| State | Input \`0\` | Input \`1\` | Final? |
|---|---|---|---|
| → q0 | q1 | q2 | No |
| q1 | q0 | q3 | No |
| *q2 | q4 | q5 | Yes |
| *q3 | q4 | q5 | Yes |
| *q4 | q4 | q5 | Yes |
| q5 | q5 | q5 | No |

1. **Unreachable check:** All 6 states are reachable from \`q0\`.
2. **\`Π0\` (Non-Final vs Final):**
   - \`G1 = {q0, q1, q5}\`, \`G2 = {q2, q3, q4}\`
   - \`Π0 = { {q0, q1, q5}, {q2, q3, q4} }\`
3. **\`Π1\` (Check transitions against \`Π0\`):**
   - Inside \`{q0, q1, q5}\`:
     - \`q0\`: on \`0→q1 (G1)\`, on \`1→q2 (G2)\` → Pattern \`(G1, G2)\`
     - \`q1\`: on \`0→q0 (G1)\`, on \`1→q3 (G2)\` → Pattern \`(G1, G2)\`
     - \`q5\`: on \`0→q5 (G1)\`, on \`1→q5 (G1)\` → Pattern \`(G1, G1)\` ❌ **Split \`q5\` out!**
   - Inside \`{q2, q3, q4}\`:
     - All three map \`0 → q4 (G2)\` and \`1 → q5 (G1)\` → All have \`(G2, G1)\` ✓ stay together!
   - \`Π1 = { {q0, q1}, {q5}, {q2, q3, q4} }\`
4. **\`Π2\` (Check against \`Π1\`):**
   - \`{q0, q1}\`: \`q0\` maps to \`(q1, q2)\` = (Block1, Block3); \`q1\` maps to \`(q0, q3)\` = (Block1, Block3) → Still identical!
   - \`{q2, q3, q4}\`: all map to \`(Block3, Block2)\` → Still identical!
   - \`Π2 = Π1\` → **STOP!**
5. **Minimized DFA (3 states instead of 6!):**
   - \`A = [q0, q1]\` (Start): \`0 → A\`, \`1 → B\`
   - \`*B = [q2, q3, q4]\` (Final): \`0 → B\`, \`1 → C\`
   - \`C = [q5]\` (Dead): \`0 → C\`, \`1 → C\``
        },
        {
          title: "2.4 Regular Expressions & Meaning of Union, Concatenation, Closure",
          marks: "7 Marks",
          content: `### 📌 What is a Regular Expression (RE)?
A **Regular Expression** is an algebraic formula that concisely specifies a **Regular Language**. By **Kleene's Theorem**, Regular Expressions, DFAs, and NFAs all describe the exact same class of languages!

### ⚙️ Formal Operations & Their Exact Meaning
Given two languages \`L1\` and \`L2\` over alphabet \`Σ\`:

1. **Union (\`L1 ∪ L2\`, written \`R1 + R2\` or \`R1 | R2\`):**
   All strings belonging to \`L1\` **OR** \`L2\` (or both): \`L1 ∪ L2 = { w | w ∈ L1 or w ∈ L2 }\`.
   *Example:* \`L1 = {a, ab}\`, \`L2 = {b, ab}\` ⇒ \`L1 ∪ L2 = {a, b, ab}\`.

2. **Intersection (\`L1 ∩ L2\`):**
   All strings belonging to **BOTH** \`L1\` and \`L2\`: \`L1 ∩ L2 = { w | w ∈ L1 and w ∈ L2 }\`.
   *Example:* \`{a, ab} ∩ {b, ab} = {ab}\`.
   *(Regular languages are closed under intersection: build a Product DFA \`(Q1 × Q2)\` with final set \`F1 × F2\`!)*

3. **Concatenation (\`L1 · L2\`, written \`R1R2\`):**
   Every string formed by attaching a string from \`L1\` followed by a string from \`L2\`:
   \`L1 · L2 = { xy | x ∈ L1 and y ∈ L2 }\`.
   *Example:* \`L1 = {a, aa}\`, \`L2 = {b, c}\` ⇒ \`L1·L2 = {ab, ac, aab, aac}\`. (Note: \`L1·{ε} = L1\`, while \`L1·∅ = ∅\`!).

4. **Kleene Closure / Star (\`L*\`, written \`R*\`):**
   Zero or more concatenations of strings from \`L\`:
   \`L* = L⁰ ∪ L¹ ∪ L² ∪ L³ ∪ ...\` (where \`L⁰ = {ε}\` ALWAYS!).
   *Example:* If \`L = {ab}\`, \`L* = {ε, ab, abab, ababab, ...}\`. Even \`∅* = {ε}\`!

5. **Positive Closure (\`L⁺\`, written \`R⁺\`):**
   One or more concatenations (\`L⁺ = L¹ ∪ L² ∪ ... = L · L*\`). Does NOT include \`ε\` unless \`ε ∈ L\`.

---

### ✍️ Constructing Regular Expressions (Exam Practice Examples)
1. **Strings over \`{a, b}\` starting with \`a\` and ending with \`b\`:** \`a(a + b)*b\`
2. **Strings of length ≥ 2 over \`{0, 1}\`:** \`(0 + 1)(0 + 1)(0 + 1)*\`
3. **Strings over \`{a, b}\` containing EVEN number of \`a\`s:** \`(b*ab*a)*b*\` (or \`b*(ab*ab*)*\`)
4. **C-style Identifier (letter followed by letters/digits):** \`(a+b+...+z)(a+...+z+0+...+9)*\`
5. **Strings over \`{0, 1}\` with NO two consecutive \`0\`s:** \`(1 + 01)*(ε + 0)\`

### 📐 Essential Algebraic Identities of REs
- \`R + ∅ = R\` | \`R + R = R\`
- \`R · ε = ε · R = R\` | \`R · ∅ = ∅ · R = ∅\`
- \`(R*)* = R*\` | \`ε + R⁺ = R*\`
- \`R(S + T) = RS + RT\` (Distributive)
- \`(a + b)* = (a*b*)* = (a* + b*)*\``
        },
        {
          title: "2.5 Arden's Theorem (Converting DFA → Regular Expression)",
          marks: "10 Marks (Must-Know Numerical!)",
          content: `### 📌 Statement of Arden's Theorem
Let \`P\` and \`Q\` be two regular expressions over \`Σ\`. If **\`ε ∉ P\`** (i.e., \`P\` does not contain the empty string), then the equation:
**\`R = Q + RP\`**
has a **unique solution** given by:
**\`R = QP*\`** (similarly, \`R = Q + PR\` has unique solution \`R = P*Q\`).

*(Why \`ε ∉ P\`? Because if \`ε ∈ P\`, \`R = Q + R(ε + ...)\` would have infinitely many solutions!)*

### ⚙️ Step-by-Step Method to Find RE from a DFA/State Diagram
1. Assume the DFA has NO \`ε\`-transitions (otherwise remove them first).
2. Create one linear equation for every state \`qi\`:
   \`qi = sum of (previous_state · edge_symbol) for all incoming arrows into qi\`
   **IMPORTANT:** Add **\`+ ε\`** to the equation of the **Start State \`q0\`**!
3. Solve the equations using substitution and Arden's rule \`R = Q + RP ⇒ R = QP*\` until you solve for the Final State(s).
4. If there are multiple final states, final RE = **Sum (Union) of all final states' expressions**.

---

#### ✍️ Worked Example: Find Regular Expression for this 3-State DFA
Given DFA over \`Σ = {a, b}\`, Start state = \`q0\`, Final state = \`q2\`:
- \`q0\`: \`a → q1\`, \`b → q0\`
- \`q1\`: \`a → q1\`, \`b → q2\`
- \`q2\`: \`a → q1\`, \`b → q0\`

**Step 1 — Write equations (based on INCOMING transitions):**
- \`q0 = ε + q0·b + q2·b\`   *(added \`ε\` because \`q0\` is start state!)*
- \`q1 = q0·a + q1·a + q2·a\`
- \`q2 = q1·b\`

**Step 2 — Substitute \`q2 = q1·b\` into \`q0\` and \`q1\`:**
- \`q0 = ε + q0·b + (q1·b)b = (ε + q1·bb) + q0·b\`
  Apply Arden's Theorem (\`Q = ε + q1·bb\`, \`P = b\`):
  **\`q0 = (ε + q1·bb)b* = b* + q1·bbb*\`**
- Substitute \`q0\` and \`q2\` into \`q1\`:
  \`q1 = (b* + q1·bbb*)a + q1·a + (q1·b)a\`
  \`q1 = b*a + q1·(bbb*a + a + ba)\`

**Step 3 — Apply Arden's Theorem to \`q1\`** (\`Q = b*a\`, \`P = bbb*a + a + ba\`, clearly \`ε ∉ P\`):
- **\`q1 = b*a (bbb*a + a + ba)*\`**

**Step 4 — Find Final State \`q2\`:**
- \`q2 = q1·b = \` **\`b*a (bbb*a + a + ba)* b\`**

**✅ Verification Check:**
- Shortest string accepted by DFA: \`q0 --a--> q1 --b--> q2\` = \`"ab"\`. Does our RE generate \`"ab"\`? Take \`ε\` from \`b*\`, \`a\`, \`ε\` from \`(...)*\`, \`b\` = \`"ab"\` ✓!
- Test \`"babb"\`? \`q0--b-->q0--a-->q1--b-->q2--b-->q0\` (Rejected!). Does our RE match \`"babb"\`? Ends in \`b\`, but middle \`b\` isn't followed by \`a\` before final \`b\` → Rejected ✓!`
        },
        {
          title: "2.6 Two-Way DFA (2DFA) & Pumping Lemma for Regular Languages",
          marks: "7–10 Marks",
          content: `### 📌 1. Two-Way Deterministic Finite Automaton (2DFA)
A **2-Way DFA (2DFA)** is an extension of standard DFA where the **read-only tape head can move Left (\`L\`), Right (\`R\`), or Stay (\`S\`)** across the input bounded by left (\`⊢\`) and right (\`⊣\`) endmarkers.
- **Formal Transition:** \`δ: Q × (Σ ∪ {⊢, ⊣}) → Q × {L, R, S}\`.
- **Important Properties:**
  - Cannot **write** to the tape (unlike a Turing Machine!).
  - Can re-read portions of input multiple times; may enter an infinite loop (rejected if it loops without reaching \`Accept\`).
  - **Equivalence Theorem (Shepherdson, 1959):** Every 2DFA recognizes ONLY a **Regular Language** — it adds convenience (sometimes exponentially fewer states), NOT extra computational power!

---

### 📌 2. Pumping Lemma for Regular Languages
Used strictly to **PROVE that a given language \`L\` is NOT Regular**.

**Theorem Statement:**
If \`L\` is an infinite regular language, there exists a constant \`p ≥ 1\` (*pumping length*) such that every string \`w ∈ L\` with \`|w| ≥ p\` can be decomposed into three parts \`w = xyz\` satisfying:
1. \`|xy| ≤ p\`
2. \`|y| ≥ 1\` (\`y\` is non-empty)
3. \`xyⁱz ∈ L\` for all \`i ≥ 0\` (\`i = 0, 1, 2, 3, ...\`).

#### ✍️ Worked Proof 1: Show \`L = {aⁿbⁿ | n ≥ 1}\` is NOT Regular
1. Assume for contradiction that \`L\` is regular with pumping length \`p\`.
2. Choose \`w = aᵖbᵖ\`. Clearly \`w ∈ L\` and \`|w| = 2p ≥ p\`.
3. By rules (1) and (2), \`xy\` lies within the first \`p\` characters of \`w\`, which are ALL \`a\`'s. Hence \`y = aᵏ\` for some \`1 ≤ k ≤ p\`.
4. Pump with \`i = 2\`: \`xy²z = a^(p+k)bᵖ\`.
5. Since \`k ≥ 1\`, \`p + k > p\`, so the number of \`a\`'s exceeds \`b\`'s ⇒ \`xy²z ∉ L\`.
6. **Contradiction!** Therefore \`L = {aⁿbⁿ | n ≥ 1}\` is **NOT regular**.

#### ✍️ Worked Proof 2: Show \`L = {a^(n²) | n ≥ 1}\` is NOT Regular
1. Assume \`L\` is regular with pumping length \`p\`. Pick \`w = a^(p²)\` (\`|w| = p² ≥ p\`).
2. Split \`w = xyz\` with \`1 ≤ |y| = k ≤ p\`.
3. Pump with \`i = 2\`: \`|xy²z| = p² + k\`.
4. Note that \`p² < p² + k ≤ p² + p < p² + 2p + 1 = (p + 1)²\`!
5. Since \`|xy²z|\` sits strictly between consecutive perfect squares \`p²\` and \`(p + 1)²\`, \`xy²z ∉ L\`! **Contradiction!**`
        }
      ]
    },

    // ==================== UNIT 3 ====================
    {
      unit: 3,
      title: "Grammars, Derivations, Ambiguity, Simplification, CNF & GNF",
      topics: [
        {
          title: "3.1 Types of Grammar (Chomsky Hierarchy: Type 0, 1, 2, 3)",
          marks: "7–10 Marks",
          content: `### 📌 Formal Definition of a Grammar
A **Grammar** is a 4-tuple \`G = (V, T, P, S)\`:
- **\`V\`:** Finite non-empty set of **Variables** (Non-terminals, uppercase: \`S, A, B\`).
- **\`T\`:** Finite set of **Terminals** (lowercase/digits: \`a, b, 0, 1\`), \`V ∩ T = ∅\`.
- **\`P\`:** Finite set of **Production Rules** of the form \`α → β\`.
- **\`S ∈ V\`:** **Start Symbol**.

---

### 📊 Chomsky Hierarchy of Grammars (1956)
Noam Chomsky classified grammars into 4 nested levels based on restrictions placed on production rules \`α → β\`:

| Type | Grammar Name | Rule Restriction (\`α → β\`) | Machine / Automaton | Example Language |
|---|---|---|---|---|
| **Type 0** | Unrestricted / Phrase-Structure | \`α ∈ (V∪T)⁺\`, \`β ∈ (V∪T)*\` (LHS has ≥1 symbol) | **Turing Machine (TM)** | Recursively Enumerable (\`L_RE\`) |
| **Type 1** | Context-Sensitive (CSG) | \`|α| ≤ |β|\` (non-contracting; \`S → ε\` only if \`S\` not on RHS) | **Linear Bounded Automaton (LBA)** | \`{aⁿbⁿcⁿ | n ≥ 1}\` |
| **Type 2** | Context-Free (CFG) | \`A → γ\`, where \`A ∈ V\` (single variable on LHS) | **Pushdown Automaton (PDA)** | \`{aⁿbⁿ}\`, Arithmetic Expressions |
| **Type 3** | Regular Grammar | Right-linear (\`A → wB | w\`) OR Left-linear (\`A → Bw | w\`) | **Finite Automaton (DFA/NFA)** | \`a*b*\`, \`(0+1)*01\` |

*Nesting Hierarchy:* \`Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0\`.
- **Why CSG is "Context-Sensitive"?** Rules like \`xAy → xzy\` allow replacing \`A\` with \`z\` ONLY when \`A\` sits inside the context \`x...y\`.
- **Why Regular Grammars cannot mix Left & Right Linear?** Rules like \`S → aB, B → Sb\` generate \`{aⁿbⁿ}\` (Context-Free!), so a valid Regular Grammar must pick EITHER strictly right-linear OR strictly left-linear rules!

> 🧠 **Memory Trick:** "**UCCR** (0-1-2-3)" = **U**nrestricted → **C**ontext-Sensitive → **C**ontext-Free → **R**egular.`
        },
        {
          title: "3.2 Derivation Trees (LMD/RMD) & Ambiguity Removal",
          marks: "7–10 Marks",
          content: `### 📌 1. Leftmost, Rightmost Derivations & Parse Trees
Given CFG \`G\`: \`E → E + E | E * E | id\`, derive the string \`w = "id + id * id"\`:
- **Leftmost Derivation (LMD):** Expand the **leftmost** variable at every step:
  \`E ⇒ E + E ⇒ id + E ⇒ id + E * E ⇒ id + id * E ⇒ id + id * id\`
- **Rightmost Derivation (RMD):** Expand the **rightmost** variable at every step:
  \`E ⇒ E + E ⇒ E + E * E ⇒ E + E * id ⇒ E + id * id ⇒ id + id * id\`
- **Derivation (Parse) Tree:** Ordered rooted tree where root = \`S\`, internal nodes = variables (\`V\`), leaves = terminals (\`T\`), and reading leaves left-to-right (yield) gives the derived string.

---

### 📌 2. Ambiguous Grammar (Proof & Removal)
**Definition:** A CFG \`G\` is **ambiguous** if there exists at least one string \`w ∈ L(G)\` having **two or more distinct parse trees** (equivalently, 2+ different LMDs or 2+ different RMDs).

#### ✍️ Worked Example: Prove \`S → aSbS | bSaS | ε\` is Ambiguous
Take string \`w = "abab"\`. We find **two distinct LMDs**:
- **LMD 1:** \`S ⇒ aSbS ⇒ a(bSaS)bS ⇒ ababS ⇒ abab\` (choosing \`S → ε\` for inner \`S\`s)
- **LMD 2:** \`S ⇒ aSbS ⇒ abS ⇒ ab(aSbS) ⇒ abab\` (expanding first \`S → ε\` gives \`abS\`, then expanding second \`S\`)
Since \`"abab"\` has 2 different LMDs (and 2 different parse trees), the grammar is **ambiguous**!

**How to Remove Ambiguity (Arithmetic Expression Grammar):**
Original ambiguous grammar: \`E → E + E | E * E | (E) | id\`
Fix by enforcing **Precedence** (\`*\` tighter than \`+\`, lower in tree) and **Left Associativity** (left recursion):
\`\`\`text
E → E + T | T     (Lowest precedence '+'; left-recursive => (a+b)+c)
T → T * F | F     (Higher precedence '*'; left-recursive => (a*b)*c)
F → (E) | id      (Highest precedence parentheses & identifiers)
\`\`\`
Now \`id + id * id\` has ONLY ONE parse tree, binding \`id * id\` first!
*(Note: Some CFLs like \`{aⁱbʲcᵏ | i=j or j=k}\` are **inherently ambiguous** — NO unambiguous CFG exists for them!)*`
        },
        {
          title: "3.3 Simplification of CFG: Killing Null (ε), Unit & Useless Productions",
          marks: "10 Marks (Step-by-Step Numerical!)",
          content: `### 📌 Why Simplify a CFG?
Before converting a grammar into **CNF** or **GNF**, we eliminate redundant rules without changing the language generated (except possibly \`ε\` if \`ε ∈ L\`). Perform these **3 cleanup steps in strict order**:

---

### Step 1: Eliminate Useless Symbols
A symbol \`X\` is **useful** iff it satisfies BOTH:
1. **Generating:** \`X ⇒* w\` for some terminal string \`w ∈ T*\`.
2. **Reachable:** \`S ⇒* αXβ\` from start symbol \`S\`.
*(Always check **Generating FIRST**, then **Reachable**!)*

*Worked Example:* \`S → AB | a\`, \`A → b\`, \`B → BC\`, \`D → d\`
- Generating check: \`A\` (→ \`b\`), \`D\` (→ \`d\`), \`S\` (→ \`a\`) generate terminals. \`B\` loops forever on \`BC\` (non-generating!) → Drop \`B\` and \`S → AB\`.
- Reachable check from \`S\`: Only \`S\` and \`a\` are reachable! \`A\` and \`D\` are now unreachable → Final simplified grammar: \`S → a\`.

---

### Step 2: Killing Null (\`ε\`) Productions (\`A → ε\`)
1. Find all **Nullable Variables**:
   - Directly nullable: \`A → ε\`
   - Indirectly nullable: \`B → A1 A2 ... Ak\` where EVERY \`Ai\` is nullable.
2. For each rule \`X → α\`, generate all combinations where each nullable variable is either **kept** or **omitted**.
3. Delete all \`A → ε\` rules (keep \`S → ε\` ONLY if \`ε\` originally belonged to \`L(G)\`).

*Worked Example:* \`S → aAbB\`, \`A → aA | ε\`, \`B → bB | ε\`
- Nullable variables = \`{A, B}\`.
- Expand \`S → aAbB\` (4 combos of keeping/omitting \`A, B\`): \`S → aAbB | abB | aAb | ab\`
- Expand \`A → aA\`: \`A → aA | a\` (drop \`A → ε\`)
- Expand \`B → bB\`: \`B → bB | b\` (drop \`B → ε\`)

---

### Step 3: Killing Unit Productions (\`A → B\`, where \`B ∈ V\`)
1. Identify every unit pair \`(A, B)\` such that \`A ⇒* B\` using only unit rules.
2. For each non-unit rule \`B → γ\`, add \`A → γ\`.
3. Delete all unit rules \`A → B\`.

*Worked Example:* \`S → A | bb\`, \`A → B | a\`, \`B → S | b\`
- \`S ⇒* A ⇒* B\`, so \`S\` inherits non-unit rules of \`A\` and \`B\`: \`S → bb | a | b\`.
- \`A ⇒* B ⇒* S\`, so \`A\` inherits: \`A → a | b | bb\`.
- \`B ⇒* S ⇒* A\`, so \`B\` inherits: \`B → b | bb | a\`.
- Delete \`S→A, A→B, B→S\`. Done! ✓`
        },
        {
          title: "3.4 Chomsky Normal Form (CNF) & Greibach Normal Form (GNF)",
          marks: "10 Marks (Guaranteed Exam Numerical!)",
          content: `### 📌 1. Chomsky Normal Form (CNF)
**Definition:** A CFG is in **CNF** if every production has STRICTLY one of two forms:
1. **\`A → BC\`** (exactly TWO variables on RHS), OR
2. **\`A → a\`** (exactly ONE terminal on RHS).

**4-Step Algorithm (CFG → CNF):**
1. Simplify CFG (remove useless symbols, \`ε\`-rules, and unit rules).
2. **Isolate Terminals:** In any rule of length ≥ 2 containing terminals, replace each terminal \`a\` with a fresh variable \`C_a\`, and add \`C_a → a\`.
3. **Binarize Long Rules:** Break any rule \`A → B1 B2 B3 ... Bk\` (\`k ≥ 3\`) into chain of pairs using new variables \`R1, R2, ...\`:
   \`A → B1 R1\`, \`R1 → B2 R2\`, ..., \`R_{k-2} → B_{k-1} Bk\`.

#### ✍️ Worked Example: Convert to CNF
Given: \`S → aAD\`, \`A → aB | bAB\`, \`B → b\`, \`D → d\` (already simplified!).
1. **Replace terminals in rules of length ≥ 2** using \`C_a → a\`, \`C_b → b\`:
   - \`S → C_a A D\`
   - \`A → C_a B | C_b A B\`
   - \`B → b\`, \`D → d\`, \`C_a → a\`, \`C_b → b\`
2. **Split rules of length 3 into length 2:**
   - \`S → C_a R1\`, \`R1 → A D\`
   - \`A → C_a B | C_b R2\`, \`R2 → A B\`
3. **Recheck Every Rule:** Every rule is strictly \`A → BC\` or \`A → a\`! ✓

---

### 📌 2. Greibach Normal Form (GNF)
**Definition:** A CFG is in **GNF** if every production has the form:
**\`A → a α\`**
(a **single terminal \`a\`** followed by **zero or more variables \`α ∈ V*\`** — super useful for top-down predictive parsers & CFG → PDA conversion!).

**Algorithm (CFG → GNF):**
1. Convert CFG to CNF (or eliminate \`ε\` & unit rules) and number variables \`A1, A2, ..., Am\`.
2. Ensure for every rule \`Ai → Aj α\`, **\`i < j\`** (if \`i > j\`, substitute \`Aj\`'s rules; if \`i == j\`, **eliminate Left Recursion**!).
   - *Left Recursion Removal:* \`A → Aα1 | ... | β1 | ...\` becomes \`A → β1 | β1 Z\`, \`Z → α1 | α1 Z\`.
3. Back-substitute from \`Am\` down to \`A1\` so every rule starts with a terminal!

#### ✍️ Worked Example: Convert \`S → AA | 0\`, \`A → SS | 1\` to GNF
Let \`A1 = S\`, \`A2 = A\`.
1. \`A1 → A2 A2 | 0\` — index \`1 < 2\` (OK!).
2. \`A2 → A1 A1 | 1\` — index \`2 > 1\` ❌! Substitute \`A1 = A2 A2 | 0\`:
   \`A2 → A2 A2 A1 | 0 A1 | 1\` (Now \`A2 → A2 ...\` has **Left Recursion**!).
3. **Remove Left Recursion on \`A2\`** (\`α = A2 A1\`, \`β = 0 A1 | 1\`):
   - \`A2 → 0 A1 | 1 | 0 A1 Z | 1 Z\`  *(All start with terminal ✓!)*
   - \`Z → A2 A1 | A2 A1 Z\`
4. **Substitute \`A2\` into \`A1 → A2 A2 | 0\` and \`Z → A2 A1 | A2 A1 Z\`:**
   Now EVERY single production starts with \`0\` or \`1\` followed only by variables → **Pure GNF! ✓**`
        },
        {
          title: "3.5 Conversion: Regular Grammar ↔ Finite Automaton (FA)",
          marks: "7 Marks",
          content: `### 📌 Theorem: Regular Grammars ⇔ Finite Automata
A language is generated by a **Right-Linear (or Left-Linear) Regular Grammar** if and only if it is accepted by a **Finite Automaton**.

---

### 🔄 1. Right-Linear Regular Grammar → NFA
**Conversion Rules:**
- Every grammar variable \`A\` becomes a state (Start \`S\` = \`q0\`).
- Add one new **Final State \`qf\`**.
- Rule \`A → aB\` becomes transition: **\`A --a--> B\`**
- Rule \`A → a\` (terminal only) becomes transition: **\`A --a--> qf\`**
- Rule \`A → ε\` makes \`A\` itself a Final State (or \`A --ε--> qf\`).

#### ✍️ Worked Example: Convert \`S → aS | bA\`, \`A → aA | b\` to FA
- States: \`S\` (start), \`A\`, and \`*F\` (final).
- Transitions:
  - \`S --a--> S\`, \`S --b--> A\`
  - \`A --a--> A\`, \`A --b--> *F\`
- *Meaning:* Strings with any number of \`a\`s, one \`b\`, any number of \`a\`s, ending with \`b\` (\`a*ba*b\`)!

---

### 🔄 2. DFA → Right-Linear Regular Grammar
**Conversion Rules:**
- Each DFA state \`qi\` becomes a non-terminal \`Qi\` (Start state \`q0\` becomes Start symbol \`S\`).
- For every transition \`δ(qi, a) = qj\`, add production **\`Qi → a Qj\`**.
- If \`qj\` is a **Final State**, ALSO add **\`Qi → a\`** (and if start state \`q0 ∈ F\`, add \`S → ε\`).

#### ✍️ Worked Example: Convert DFA (\`q0 --0--> q0, q0 --1--> *q1, *q1 --0--> q0, *q1 --1--> *q1\`) to Grammar
- \`Q0 → 0 Q0 | 1 Q1 | 1\`  *(added \`1\` because \`q1\` is final!)*
- \`Q1 → 0 Q0 | 1 Q1 | 1\`  *(added \`1\` because \`q1\` is final!)*`
        }
      ]
    },

    // ==================== UNIT 4 ====================
    {
      unit: 4,
      title: "Pushdown Automata (PDA), CFG ↔ PDA & Petri Nets",
      topics: [
        {
          title: "4.1 Pushdown Automata (PDA): Definition, Acceptance & Worked Designs",
          marks: "10 Marks",
          content: `### 📌 What is a Pushdown Automaton (PDA)?
A **PDA** is essentially an **ε-NFA equipped with an infinite LIFO Stack**, enabling it to remember unbounded counts and recognize **Context-Free Languages (Type 2)**.

**Formal 7-Tuple:** \`M = (Q, Σ, Γ, δ, q0, Z0, F)\`
- \`Q\`: Finite states | \`Σ\`: Input alphabet | \`Γ\`: Stack alphabet
- \`q0 ∈ Q\`: Start state | \`Z0 ∈ Γ\`: Initial stack bottom symbol | \`F ⊆ Q\`: Final states
- \`δ: Q × (Σ ∪ {ε}) × Γ → Finite subsets of Q × Γ*\`
  - **PUSH \`a\`:** \`δ(q, a, X) = (p, aX)\`
  - **POP:** \`δ(q, a, X) = (p, ε)\`
  - **NO-OP (keep top):** \`δ(q, a, X) = (p, X)\`

**Two Acceptance Modes (Proven Equivalent):**
1. **Acceptance by Final State (\`L(M)\`):** Input fully read AND PDA reaches some \`q ∈ F\`.
2. **Acceptance by Empty Stack (\`N(M)\`):** Input fully read AND stack becomes completely empty (\`ε\`).

---

### ✍️ Worked Example 1: Design PDA for \`L = {aⁿbⁿ | n ≥ 1}\`
- **Idea:** Push each \`a\` onto stack; on seeing \`b\`, pop one \`a\`; accept when stack returns to \`Z0\`.
- **Transitions:**
  1. \`δ(q0, a, Z0) = {(q0, aZ0)}\`
  2. \`δ(q0, a, a)  = {(q0, aa)}\`
  3. \`δ(q0, b, a)  = {(q1, ε)}\`
  4. \`δ(q1, b, a)  = {(q1, ε)}\`
  5. \`δ(q1, ε, Z0) = {(q2, Z0)}\`  (\`F = {q2}\`)
- **Trace \`"aaabbb"\`:**
  \`(q0, aaabbb, Z0) ⊢ (q0, aabbb, aZ0) ⊢ (q0, abbb, aaZ0) ⊢ (q0, bbb, aaaZ0) ⊢ (q1, bb, aaZ0) ⊢ (q1, b, aZ0) ⊢ (q1, ε, Z0) ⊢ (q2, ε, Z0)\` → **ACCEPTED ✓**!

---

### ✍️ Worked Example 2: Design PDA for \`L = {wcw^R | w ∈ {a, b}*}\` (Odd Palindrome)
- **Phase 1 (\`q0\`, push \`w\`):**
  - \`δ(q0, a, Z0) = (q0, aZ0)\`, \`δ(q0, b, Z0) = (q0, bZ0)\`
  - \`δ(q0, a, a) = (q0, aa)\`, \`δ(q0, a, b) = (q0, ab)\`
  - \`δ(q0, b, a) = (q0, ba)\`, \`δ(q0, b, b) = (q0, bb)\`
- **Midpoint \`c\` (\`q0 → q1\`, keep stack top untouched):**
  - \`δ(q0, c, Z0) = (q1, Z0)\`, \`δ(q0, c, a) = (q1, a)\`, \`δ(q0, c, b) = (q1, b)\`
- **Phase 2 (\`q1\`, pop & match \`w^R\`):**
  - \`δ(q1, a, a) = (q1, ε)\`, \`δ(q1, b, b) = (q1, ε)\`
  - \`δ(q1, ε, Z0) = (q2, Z0)\` (\`F = {q2}\`)

---

### ✍️ Worked Example 3: Balanced Parentheses \`()\`
Push \`(\` onto stack; pop \`(\` on seeing \`)\`; accept when \`Z0\` is reached at end of string.`
        },
        {
          title: "4.2 Deterministic PDA (DPDA) vs Non-Deterministic PDA (NPDA)",
          marks: "7 Marks",
          content: `### 📌 What Makes a PDA Deterministic (DPDA)?
A PDA is **Deterministic (DPDA)** iff at every configuration \`(q, a, X)\`:
1. If an \`ε\`-move is defined for \`(q, X)\`, NO symbol-consuming move \`δ(q, a, X)\` can exist from \`(q, X)\`, AND
2. Every \`δ(q, a, X)\` produces **at most ONE** outcome.

### 📊 Crucial Difference from Finite Automata!
- In Finite Automata: **\`DFA ≡ NFA\`** (equal language power).
- In Pushdown Automata: **\`DPDA ⊂ NPDA\`** (**NPDA is STRICTLY MORE POWERFUL than DPDA!**).

| Feature | DPDA | NPDA |
|---|---|---|
| Branching / Guessing | At most 1 move possible per step | Multiple choices & simultaneous \`ε\` moves |
| Expressive Power | Recognizes **DCFL** (subset of CFLs) | Recognizes **ALL CFLs** |
| Complement Closure | DCFLs **are closed** under complement | CFLs are **NOT closed** under complement |
| Compiler Parsing | Basis of LR(k) / LL(k) parsers | Too slow for practical compilers |
| Example Language | \`{wcw^R}\`, \`{aⁿbⁿ}\` | **\`{ww^R}\` (even palindromes without \`c\`)** |

#### ✍️ Why does \`L = {ww^R}\` need an NPDA?
Without a center marker \`c\`, the machine reading \`"abba"\` or \`"aaaa"\` does not know **where the first half ends and the second half begins**. An NPDA non-deterministically guesses the midpoint using \`δ(q0, ε, X) = (q1, X)\` at every step; a DPDA cannot guess!`
        },
        {
          title: "4.3 Equivalence of CFG & PDA (CFG → PDA and PDA → CFG)",
          marks: "10 Marks",
          content: `### 📌 Theorem: Every CFG has an equivalent PDA, and vice-versa!

---

### 🔄 Part A: Converting CFG → PDA (Top-Down Simulation)
We construct a **1-state PDA \`M = ({q}, T, V ∪ T, δ, q, S, ∅)\`** accepting by **Empty Stack**:
1. **For every production \`A → α\`:** Add \`δ(q, ε, A) = (q, α)\` *(Expand variable on stack top without reading input)*.
2. **For every terminal \`a ∈ T\`:** Add \`δ(q, a, a) = (q, ε)\` *(Match terminal on stack top with input symbol and pop!)*.

#### ✍️ Worked Example: Convert \`S → aSb | ab\` to PDA
- States: \`{q}\`, Stack start symbol: \`S\`, Terminals: \`{a, b}\`.
- **Transitions:**
  1. \`δ(q, ε, S) = {(q, aSb), (q, ab)}\`
  2. \`δ(q, a, a) = {(q, ε)}\`
  3. \`δ(q, b, b) = {(q, ε)}\`
- **Trace \`"aabb"\` (Empty-Stack Acceptance):**
  \`(q, aabb, S) ⊢ (q, aabb, aSb) ⊢ (q, abb, Sb) ⊢ (q, abb, abb) ⊢ (q, bb, bb) ⊢ (q, b, b) ⊢ (q, ε, ε)\` → Empty Stack → **ACCEPTED ✓**!

---

### 🔄 Part B: Converting PDA → CFG (Key Principle)
Given a PDA accepting by empty stack, create grammar variables of the form **\`[p A q]\`** meaning *"a string that takes the PDA from state \`p\` to state \`q\` while popping \`A\` from the stack"*:
1. **Start rules:** \`S → [q0 Z0 q]\` for every \`q ∈ Q\`.
2. **Pop rule:** If \`δ(p, a, A) = (q, ε)\`, add **\`[p A q] → a\`**.
3. **Push/Replace rule:** If \`δ(p, a, A) = (r, B1 B2 ... Bk)\`, add **\`[p A q_k] → a [r B1 q1] [q1 B2 q2] ... [q_{k-1} Bk q_k]\`** for all combinations of intermediate states.`
        },
        {
          title: "4.4 Petri Net Models (Concurrent System Modeling)",
          marks: "7 Marks (Important Unit 4 Theory!)",
          content: `### 📌 What is a Petri Net?
Developed by **Carl Adam Petri (1962)**, a **Petri Net** is a graphical and mathematical modeling tool specifically designed for **concurrent, asynchronous, distributed, and parallel systems** (such as OS process synchronization, network protocols, and manufacturing workflows).

### 🧩 Structure (Bipartite Directed Graph)
**Formal 5-Tuple:** \`PN = (P, T, I, O, M0)\`
- **Places (\`P\`, drawn as Circles \`◯\`):** Represent conditions, states, or resource buffers.
- **Transitions (\`T\`, drawn as Bars/Rectangles \`|\`):** Represent active events or actions. *(Arrows ONLY connect Place → Transition or Transition → Place — never P→P or T→T!)*
- **Tokens (drawn as Black Dots \`•\` inside Places):** Represent data items, resources, or process control.
- **Marking (\`M\`):** Vector showing token count in every place (e.g., \`M0 = (1, 0, 1)\`).

### ⚙️ Firing Rule (Execution Semantics)
1. **Enabled Transition:** A transition \`t\` is **enabled** iff every input place \`p\` connected into \`t\` holds **at least 1 token** (or \`≥ weight(p, t)\` tokens).
2. **Firing:** When an enabled transition fires, it atomically **removes 1 token** from each input place and **deposits 1 token** into each output place.

#### ✍️ Worked Example: Mutual Exclusion (2 Processes Sharing 1 Printer)
- Places: \`P1_Idle\` (1 token), \`P1_Printing\` (0), \`Mutex\` (1 token!), \`P2_Idle\` (1 token), \`P2_Printing\` (0).
- Transitions: \`T1_Start\` takes 1 token from \`P1_Idle\` AND 1 token from \`Mutex\` → puts 1 token in \`P1_Printing\`.
- Since \`Mutex\` now has **0 tokens**, \`T2_Start\` CANNOT fire until \`T1_Done\` returns the token to \`Mutex\`!
- **Key Analysis Properties:** **Reachability** (can state \`M\` be reached?), **Boundedness** (no buffer overflow), **Liveness** (deadlock-free!).`
        }
      ]
    },

    // ==================== UNIT 5 ====================
    {
      unit: 5,
      title: "Turing Machines, Variants, Decidability, Halting & Complexity",
      topics: [
        {
          title: "5.1 Turing Machine Definition & Construction Techniques (With Solved TMs)",
          marks: "10 Marks",
          content: `### 📌 Formal Model of a Turing Machine (TM)
Proposed by **Alan Turing (1936)**, a Turing Machine is the most general mathematical model of computation — equivalent to modern computers.
- **Formal 7-Tuple:** \`M = (Q, Σ, Γ, δ, q0, B, F)\`
  - \`Q\`: Finite states | \`Σ\`: Input alphabet | \`Γ\`: Tape alphabet (\`Σ ⊂ Γ\`, includes blank \`B\`)
  - \`q0\`: Start state | \`B ∈ Γ − Σ\`: Blank symbol filling unused infinite tape | \`F ⊆ Q\`: Final states
  - \`δ: Q × Γ → Q × Γ × {L, R}\`: Reads symbol under head, **writes** new symbol, moves **Left (\`L\`)** or **Right (\`R\`)**.

### 🛠️ Standard TM Construction Techniques (Unit 5 Syllabus!)
1. **Checking-Off Symbols (Marking):** Overwrite processed symbols (\`a → X\`, \`b → Y\`, \`c → Z\`) to remember counts across passes.
2. **Shifting Symbols:** Move tape contents 1 cell right to insert a marker at the left end.
3. **Storage in Finite Control:** Store small fixed info (like "carrying a 1" or "last bit seen") directly inside state names (\`[q, 0]\`, \`[q, 1]\`).
4. **Multiple Tracks:** Pack pairs \`(a, b)\` into a single tape cell to compare two strings cleanly.
5. **Subroutines:** Call a reusable mini-TM (e.g., Copy or Compare) inside a larger TM.

---

#### ✍️ Worked Example 1: TM for \`L = {aⁿbⁿcⁿ | n ≥ 1}\`
- **Transitions:**
  - \`q0\`: \`(a → X, R, q1)\` | \`(Y → Y, R, q4)\`
  - \`q1\`: \`(a → a, R, q1)\`, \`(Y → Y, R, q1)\`, \`(b → Y, R, q2)\`
  - \`q2\`: \`(b → b, R, q2)\`, \`(Z → Z, R, q2)\`, \`(c → Z, L, q3)\`
  - \`q3\`: move \`L\` over \`{Z, b, Y, a}\`; on \`(X → X, R, q0)\`
  - \`q4\`: skip \`Y, Z\` moving \`R\`; on \`(B → B, R, *q_accept)\`!
- **Tape Trace for \`"aabbcc"\`:**
  \`aabbcc\` → \`XaYbZc\` → \`XXYYZZB\` → scan \`Y,Z\` → reach \`B\` → **ACCEPT ✓**!

#### ✍️ Worked Example 2: TM for 2's Complement of Binary String
- Step 1 (\`q0\`): Scan Right across \`0\`s and \`1\`s until blank \`B\`, then step Left to \`q1\`.
- Step 2 (\`q1\`, moving Left): Copy \`0 → 0\` until the **first \`1\`**: keep \`(1 → 1, L, q2)\`.
- Step 3 (\`q2\`, moving Left): Invert all remaining bits: \`(0 → 1, L, q2)\`, \`(1 → 0, L, q2)\`; stop at blank \`B\` → \`q_halt\`.

#### ✍️ Worked Example 3: TM for Unary Addition (\`1^m 0 1^n → 1^(m+n)\`)
- Scan Right in \`q0\` over \`1\`s; replace separator \`(0 → 1, R, q1)\`; scan Right to blank \`B\`, step Left once to \`q2\`, erase trailing \`(1 → B, L, *q_accept)\`.`
        },
        {
          title: "5.2 Universal Turing Machine (UTM) & TM Variants",
          marks: "7–10 Marks",
          content: `### 📌 1. Universal Turing Machine (UTM)
Normally, a single TM \`M\` is hardwired to solve only ONE problem (like adding or checking palindromes). Turing asked: *Can one single machine simulate ANY other TM?*
- **Answer: YES — the Universal Turing Machine \`U\`!**
- **How UTM Works:**
  1. Encode any TM \`M\`'s states, alphabet, and transitions as a binary string **\`<M>\`** (e.g., \`111...\` separated by \`0\`s).
  2. Feed \`<M>#w\` onto \`U\`'s tape (typically organized into **3 tracks/tapes**: Track 1 = Description of \`M\`, Track 2 = Simulated tape of \`M\`, Track 3 = Current state of \`M\`).
  3. \`U\` repeatedly looks up the transition matching \`(current_state, tape_symbol)\` in \`<M>\` and updates Track 2 & Track 3!
- **Significance:** The UTM directly inspired **John von Neumann's Stored-Program Computer** (hardware = \`U\`, software program = \`<M>\`, data = \`w\`).
- **Church-Turing Thesis:** Every algorithmically computable function can be computed by a Turing Machine.

---

### 📌 2. Variants of Turing Machines (Equivalence Theorem)
| Variant | Description | Stronger than Basic TM? |
|---|---|---|
| **Multitape TM** | \`k\` independent tapes, each with its own R/W head | **No** (same languages; \`T(n)\` simulated in \`O(T(n)²)\`) |
| **Multihead TM** | 1 tape with \`k\` independent read/write heads | **No** (mark head positions on extra tracks) |
| **Multidimensional TM** | 2D grid / 3D cube tape (moves U/D/L/R) | **No** (linearize grid cells onto 1D tape with \`#\`) |
| **Non-deterministic TM** | Multiple transitions possible per \`(q, X)\` | **No** (BFS across computation tree on 3-tape TM) |

> ✅ **Key Exam Takeaway:** All TM variants accept the **exact same class of languages** (Recursively Enumerable Languages) — they only differ in **time efficiency**, not computability!`
        },
        {
          title: "5.3 Decidability, Recursively Enumerable Languages, Halting & PCP",
          marks: "10 Marks (Repeated PYQs!)",
          content: `### 📌 1. Recursive (Decidable) vs Recursively Enumerable (Semi-Decidable)
| Property | Recursive (Decidable) | Recursively Enumerable (RE / Semi-Decidable) |
|---|---|---|
| Behavior on \`w ∈ L\` | **Halts & Accepts** | **Halts & Accepts** |
| Behavior on \`w ∉ L\` | **Halts & Rejects** (Guaranteed!) | Halts & Rejects **OR Loops Forever!** |
| TM Type | **Decider (Total TM)** | **Recognizer** |
| Complement Closure | **Closed** (just flip Accept ↔ Reject) | **NOT closed** (if both \`L\` and \`L'\` are RE ⇒ \`L\` is Recursive!) |

---

### 📌 2. Halting Problem of Turing Machines (Undecidable!)
**Problem Statement (\`HALT_TM\`):** Given an arbitrary TM encoding \`<M>\` and input string \`w\`, determine whether \`M\` will **halt** on \`w\` or **loop forever**.
- **Status:** \`HALT_TM\` is **Recursively Enumerable (Semi-Decidable)** (you can run UTM on \`<M, w>\` and accept if it halts), **NOT Decidable (Undecidable)**!

**Proof by Contradiction (Diagonalization):**
1. Suppose a decider TM \`H(<M, w>)\` exists that ALWAYS halts and outputs \`YES\` if \`M\` halts on \`w\`, or \`NO\` if \`M\` loops on \`w\`.
2. Build a new machine \`D(<M>)\` that runs \`H(<M, <M>>)\` and **does the opposite**:
   - If \`H\` says \`YES\` (\`M\` halts on \`<M>\`) → \`D\` **loops forever**.
   - If \`H\` says \`NO\` (\`M\` loops on \`<M>\`) → \`D\` **halts**.
3. Now feed \`D\` its own description: **\`D(<D>)\`**:
   - If \`D(<D>)\` halts ⇒ \`H\` returns \`YES\` ⇒ \`D(<D>)\` loops forever!
   - If \`D(<D>)\` loops ⇒ \`H\` returns \`NO\` ⇒ \`D(<D>)\` halts!
4. **Impossible Contradiction!** Hence decider \`H\` cannot exist → **Halting Problem is Undecidable!**

---

### 📌 3. Post Correspondence Problem (PCP — Undecidable!)
Given two equal-length lists of non-empty strings \`A = (w1, w2, ..., wk)\` and \`B = (x1, x2, ..., xk)\`, find a non-empty sequence of indices \`i1, i2, ..., im\` such that:
**\`w_{i1} w_{i2} ... w_{im} = x_{i1} x_{i2} ... x_{im}\`**

#### ✍️ Worked PCP Example (With Solution!)
Let \`A = (1, 10111, 10)\` and \`B = (111, 10, 0)\` (indices 1, 2, 3).
- Try sequence **\`(2, 1, 1, 3)\`**:
  - Top (\`A\`): \`A2 · A1 · A1 · A3 = 10111 · 1 · 1 · 10\` = **\`101111110\`**
  - Bottom (\`B\`): \`B2 · B1 · B1 · B3 = 10 · 111 · 111 · 0\` = **\`101111110\`** → **MATCH FOUND! ✓**`
        },
        {
          title: "5.4 Tractable & Intractable Problems: P, NP, NP-Complete, NP-Hard",
          marks: "7 Marks",
          content: `### 📌 Complexity Classes Explained Simply
- **Tractable Problems (Class P):** Problems solvable in **polynomial time** \`O(nᵏ)\` by a deterministic TM (fast, practical even for large \`n\`).
  *Examples:* Binary Search \`O(log n)\`, Merge Sort \`O(n log n)\`, Dijkstra Shortest Path \`O(V²)\`, Prim's/Kruskal's MST.
- **Intractable Problems:** Require exponential time \`O(2ⁿ)\` or worse (no known poly-time algorithm).

### 📊 The 4 Key Complexity Classes
| Class | Formal Definition | Key Property | Examples |
|---|---|---|---|
| **P** | Solvable in polynomial time on **Deterministic TM** | Fast to **solve** AND **verify** | Sorting, Shortest Path, Matrix Mult |
| **NP** | Solvable in poly-time on **Non-Deterministic TM** (equivalently: **verifiable** in poly-time!) | Fast to **check** a given certificate | Sudoku, Graph Coloring, SAT |
| **NP-Hard** | Every problem in NP reduces to it in poly-time (\`∀L∈NP, L ≤_p H\`) | At least as hard as hardest NP (may NOT be in NP!) | **Halting Problem**, Optimization TSP |
| **NP-Complete (NPC)** | **\`L ∈ NP\` AND \`L ∈ NP-Hard\`** | Hardest problems **inside NP**! | **SAT, 3-SAT, Clique, Vertex Cover, Subset Sum, Decision TSP** |

### 🔑 Important Relationships
1. **\`P ⊆ NP\`** (every problem solvable quickly is also verifiable quickly!). Whether \`P = NP\` is the most famous unsolved open problem in Computer Science!
2. **Cook-Levin Theorem (1971):** **Boolean Satisfiability (SAT)** was the FIRST problem proven NP-Complete. To prove a new problem \`X\` is NPC:
   - Step 1: Show \`X ∈ NP\` (certificate verifiable in poly-time).
   - Step 2: Reduce a known NPC problem (like 3-SAT) to \`X\` in polynomial time (\`3-SAT ≤_p X\`).`
        }
      ]
    }
  ];
})();
