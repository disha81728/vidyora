// ============================================================
// RGPV Study App — Interactive Mind Maps & Visual Memory Lab
// ============================================================

const MINDMAP_DATA = {
  toc: {
    center: 'TOC (CS-501)',
    color: '#ea2845',
    branches: [
      {
        title: 'U1: Finite Automata', unit: 0,
        summary: '5-tuple (Q, Σ, δ, q0, F). DFA has exact 1 transition/input; NFA allows multiple/ε.',
        trick: 'D = Definite (1 path) | N = Numerous paths | MoORE = MOre states',
        children: ['DFA vs NFA', 'Subset Construction', 'Moore (State)', 'Mealy (Trans.)']
      },
      {
        title: 'U2: Regular Langs', unit: 1,
        summary: 'Regular Expressions, Arden Theorem (R = Q + RP => QP*), Pumping Lemma disproves regularity.',
        trick: 'Pump it Up to break the language! Mark (Final, Non-final) first in DFA minimization.',
        children: ['Arden: R=QP*', 'Pumping Lemma', 'DFA Minimization', 'RE ↔ ε-NFA']
      },
      {
        title: 'U3: CFG & Grammars', unit: 2,
        summary: 'Chomsky Hierarchy Types 0-3. CNF (A→BC | a) and GNF (A→aα). Remove ε & unit productions.',
        trick: 'UCCR = Unrestricted (TM) → Context-Sensitive (LBA) → Context-Free (PDA) → Regular (FA)',
        children: ['Chomsky (0-3)', 'Ambiguity', 'CNF: A→BC | a', 'GNF: A→aα']
      },
      {
        title: 'U4: Pushdown (PDA)', unit: 3,
        summary: 'PDA = NFA + Stack (6-tuple). Accepts Context-Free Languages by Final State or Empty Stack.',
        trick: 'PDA = Pile of Discs Arena — push "a", pop on "b" for aⁿbⁿ!',
        children: ['NFA + Stack', 'Final vs Empty', 'aⁿbⁿ / Palindrome', 'CFG ↔ PDA']
      },
      {
        title: 'U5: Turing Machine', unit: 4,
        summary: '7-tuple with infinite tape (L/R read/write). Decidable vs Halting Problem (Undecidable). P vs NP.',
        trick: 'P = Possible quickly | NP = Not fast (checkable) | Halting & PCP = Undecidable',
        children: ['Infinite Tape', 'Halting Problem', 'PCP (Undecidable)', 'P / NP / NPC']
      }
    ],
    visuals: [
      {
        title: 'Chomsky Hierarchy Pyramid (UCCR)',
        caption: 'Remember from bottom (narrowest) to top (most powerful): FA → PDA → LBA → TM',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320">
          <rect width="640" height="320" rx="16" fill="#0b0b0b"/>
          <text x="320" y="30" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="bold" font-family="Segoe UI, sans-serif">CHOMSKY HIERARCHY — POWER PYRAMID</text>
          <polygon points="320,50 60,295 580,295" fill="#6C63FF22" stroke="#6C63FF" stroke-width="2"/>
          <rect x="95" y="232" width="450" height="52" rx="8" fill="#6C63FF" opacity="0.9"/>
          <text x="320" y="255" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">Type 0: Unrestricted | Turing Machine (TM) | RE Languages</text>
          <text x="320" y="274" text-anchor="middle" fill="#e0deff" font-size="11" font-family="Segoe UI, sans-serif">Most powerful — reads, writes &amp; moves L/R on infinite tape</text>
          <rect x="140" y="172" width="360" height="50" rx="8" fill="#43C6AC" opacity="0.9"/>
          <text x="320" y="194" text-anchor="middle" fill="#0d2621" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">Type 1: Context-Sensitive | Linear Bounded (LBA)</text>
          <text x="320" y="212" text-anchor="middle" fill="#0d2621" font-size="11" font-family="Segoe UI, sans-serif">Example: {aⁿbⁿcⁿ} | |α| ≤ |β|</text>
          <rect x="190" y="114" width="260" height="48" rx="8" fill="#F7971E" opacity="0.92"/>
          <text x="320" y="135" text-anchor="middle" fill="#1e1300" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">Type 2: Context-Free | PDA (Stack)</text>
          <text x="320" y="152" text-anchor="middle" fill="#1e1300" font-size="11" font-family="Segoe UI, sans-serif">Example: {aⁿbⁿ}, Palindromes | A → γ</text>
          <rect x="240" y="56" width="160" height="48" rx="8" fill="#FF6584" opacity="0.95"/>
          <text x="320" y="77" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold" font-family="Segoe UI, sans-serif">Type 3: Regular | FA</text>
          <text x="320" y="95" text-anchor="middle" fill="#ffe6ec" font-size="10" font-family="Segoe UI, sans-serif">{aⁿ}, RegEx | No Memory</text>
        </svg>`
      },
      {
        title: 'Automata Memory Upgrade Ladder',
        caption: 'Each upgrade unlocks harder languages: Finite States → +Stack → +Bounded Tape → +Infinite Tape',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280">
          <rect width="640" height="280" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">AUTOMATA MEMORY LADDER (WHAT EACH MACHINE ADDS)</text>
          <rect x="25" y="60" width="170" height="185" rx="12" fill="#181818" stroke="#FF6584" stroke-width="2"/>
          <text x="110" y="88" text-anchor="middle" fill="#FF6584" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">DFA / NFA</text>
          <text x="110" y="112" text-anchor="middle" fill="#ccc" font-size="12" font-family="Segoe UI, sans-serif">Memory: NONE</text>
          <rect x="55" y="130" width="110" height="36" rx="6" fill="#FF658433" stroke="#FF6584"/>
          <text x="110" y="152" text-anchor="middle" fill="#fff" font-size="11" font-family="Segoe UI, sans-serif">States Only (Q)</text>
          <text x="110" y="195" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Can't count aⁿbⁿ</text>
          <text x="110" y="218" text-anchor="middle" fill="#43C6AC" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">5-Tuple</text>
          <text x="212" y="155" fill="#fff" font-size="22" font-weight="bold" font-family="Segoe UI, sans-serif">→</text>
          <rect x="235" y="60" width="170" height="185" rx="12" fill="#181818" stroke="#F7971E" stroke-width="2"/>
          <text x="320" y="88" text-anchor="middle" fill="#F7971E" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">PDA</text>
          <text x="320" y="112" text-anchor="middle" fill="#ccc" font-size="12" font-family="Segoe UI, sans-serif">Memory: +1 STACK</text>
          <rect x="275" y="128" width="90" height="44" rx="6" fill="#F7971E33" stroke="#F7971E"/>
          <text x="320" y="147" text-anchor="middle" fill="#fff" font-size="11" font-family="Segoe UI, sans-serif">LIFO Stack (Γ)</text>
          <text x="320" y="163" text-anchor="middle" fill="#ffd9a0" font-size="10" font-family="Segoe UI, sans-serif">Push / Pop Top</text>
          <text x="320" y="195" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Counts 2 items (aⁿbⁿ)</text>
          <text x="320" y="218" text-anchor="middle" fill="#43C6AC" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">6-Tuple</text>
          <text x="422" y="155" fill="#fff" font-size="22" font-weight="bold" font-family="Segoe UI, sans-serif">→</text>
          <rect x="445" y="60" width="170" height="185" rx="12" fill="#181818" stroke="#6C63FF" stroke-width="2"/>
          <text x="530" y="88" text-anchor="middle" fill="#6C63FF" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">Turing Machine</text>
          <text x="530" y="112" text-anchor="middle" fill="#ccc" font-size="12" font-family="Segoe UI, sans-serif">Memory: ∞ TAPE</text>
          <rect x="468" y="130" width="124" height="36" rx="6" fill="#6C63FF33" stroke="#6C63FF"/>
          <text x="530" y="152" text-anchor="middle" fill="#fff" font-size="11" font-family="Segoe UI, sans-serif">| a | b | c | B | B |</text>
          <text x="530" y="195" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Counts aⁿbⁿcⁿ &amp; more</text>
          <text x="530" y="218" text-anchor="middle" fill="#43C6AC" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">7-Tuple (R/W, L/R)</text>
        </svg>`
      }
    ]
  },

  dbms: {
    center: 'DBMS (CS-502)',
    color: '#ff7b72',
    branches: [
      {
        title: 'U1: Architecture & ER', unit: 0,
        summary: '3-Schema Architecture (External, Conceptual, Internal) + Data Independence + ER Model symbols.',
        trick: 'ECI = External → Conceptual → Internal | Double-Rect = Weak Entity',
        children: ['3-Schema (ECI)', 'Data Independence', 'ER Symbols', 'DBA Roles']
      },
      {
        title: 'U2: Relational Algebra', unit: 1,
        summary: '6 core ops: σ (select), π (project), ∪, −, ×, ρ. Joins (Natural, Theta, Outer) & Keys.',
        trick: 'σ selects Rows | π picks cOlumns | Candidate = Minimal Super Key',
        children: ['σ (Rows) & π (Cols)', 'Joins (⋈)', 'Keys Hierarchy', 'Integrity Rules']
      },
      {
        title: 'U3: Normalization', unit: 2,
        summary: 'Armstrong Axioms (RAT), Closure X+, Lossless Join, 1NF → 2NF → 3NF → BCNF → 4NF.',
        trick: '1=1 value | 2=Full (no partial) | 3=Direct (no transitive) | B=Complete (superkey LHS)',
        children: ['RAT Axioms', 'Attribute Closure X+', '1NF/2NF/3NF/BCNF', 'Lossless Decomp']
      },
      {
        title: 'U4: Transactions', unit: 3,
        summary: 'ACID properties, Concurrency anomalies, Conflict Serializability (Precedence Graph), 2PL.',
        trick: 'A CD is ACID | Precedence Graph NO CYCLE = Conflict Serializable ✓',
        children: ['ACID Properties', 'Dirty/Lost/Phantom', 'Precedence Graph', '2PL (Grow/Shrink)']
      },
      {
        title: 'U5: SQL & Indexing', unit: 4,
        summary: 'DDL/DML/DCL/TCL, Joins, GROUP BY/HAVING, Views, Triggers, B-Tree vs B+ Tree.',
        trick: 'Dogs Make Decisions Thoughtfully = DDL, DML, DCL, TCL | B+ puts data ONLY in leaves',
        children: ['DDL/DML/DCL/TCL', 'GROUP BY + HAVING', 'Views & Triggers', 'B+ Tree Indexing']
      }
    ],
    visuals: [
      {
        title: '3-Schema Architecture (ECI) & Data Independence',
        caption: 'Top-to-Bottom: External (User Views) → Conceptual (Logical) → Internal (Physical Storage)',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" width="640" height="310">
          <rect width="640" height="310" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">DBMS 3-SCHEMA ARCHITECTURE (E-C-I)</text>
          <rect x="60" y="50" width="150" height="48" rx="8" fill="#6C63FF"/>
          <text x="135" y="79" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">View 1 (Student)</text>
          <rect x="245" y="50" width="150" height="48" rx="8" fill="#6C63FF"/>
          <text x="320" y="79" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">View 2 (Faculty)</text>
          <rect x="430" y="50" width="150" height="48" rx="8" fill="#6C63FF"/>
          <text x="505" y="79" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">External Level</text>
          <line x1="320" y1="98" x2="320" y2="140" stroke="#43C6AC" stroke-width="2" stroke-dasharray="5,4"/>
          <rect x="195" y="106" width="250" height="26" rx="12" fill="#43C6AC33" stroke="#43C6AC"/>
          <text x="320" y="123" text-anchor="middle" fill="#43C6AC" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">↕ Logical Data Independence</text>
          <rect x="90" y="140" width="460" height="54" rx="10" fill="#FF6584"/>
          <text x="320" y="164" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">CONCEPTUAL SCHEMA (Logical Structure)</text>
          <text x="320" y="183" text-anchor="middle" fill="#ffe5eb" font-size="11" font-family="Segoe UI, sans-serif">Tables, Attributes, Relationships, Constraints</text>
          <line x1="320" y1="194" x2="320" y2="236" stroke="#F7971E" stroke-width="2" stroke-dasharray="5,4"/>
          <rect x="195" y="202" width="250" height="26" rx="12" fill="#F7971E33" stroke="#F7971E"/>
          <text x="320" y="219" text-anchor="middle" fill="#F7971E" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">↕ Physical Data Independence</text>
          <rect x="90" y="236" width="460" height="52" rx="10" fill="#11998E"/>
          <text x="320" y="259" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">INTERNAL SCHEMA (Physical Storage)</text>
          <text x="320" y="277" text-anchor="middle" fill="#d9fffb" font-size="11" font-family="Segoe UI, sans-serif">B+ Tree Indexes, Blocks, Pointers on Disk</text>
        </svg>`
      },
      {
        title: 'Normalization Escalator (1NF → BCNF)',
        caption: 'Memory trick: 1=1 value | 2=Full Key | 3=Direct (no middleman) | BCNF=LHS is Superkey',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280">
          <rect width="640" height="280" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">NORMALIZATION STAIRCASE: 1NF → 2NF → 3NF → BCNF</text>
          <rect x="30" y="195" width="135" height="65" rx="8" fill="#6C63FF"/>
          <text x="97" y="218" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">1NF</text>
          <text x="97" y="238" text-anchor="middle" fill="#e6e4ff" font-size="11" font-family="Segoe UI, sans-serif">Atomic Values</text>
          <text x="97" y="252" text-anchor="middle" fill="#e6e4ff" font-size="10" font-family="Segoe UI, sans-serif">(1 value/cell)</text>
          <rect x="180" y="150" width="135" height="110" rx="8" fill="#43C6AC"/>
          <text x="247" y="175" text-anchor="middle" fill="#0d2621" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">2NF</text>
          <text x="247" y="198" text-anchor="middle" fill="#0d2621" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">No Partial Dep.</text>
          <text x="247" y="216" text-anchor="middle" fill="#0d2621" font-size="10" font-family="Segoe UI, sans-serif">Full dependency on</text>
          <text x="247" y="231" text-anchor="middle" fill="#0d2621" font-size="10" font-family="Segoe UI, sans-serif">WHOLE Candidate Key</text>
          <rect x="330" y="105" width="135" height="155" rx="8" fill="#F7971E"/>
          <text x="397" y="130" text-anchor="middle" fill="#1a1000" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">3NF</text>
          <text x="397" y="154" text-anchor="middle" fill="#1a1000" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">No Transitive Dep.</text>
          <text x="397" y="172" text-anchor="middle" fill="#1a1000" font-size="10" font-family="Segoe UI, sans-serif">No non-key → non-key</text>
          <text x="397" y="190" text-anchor="middle" fill="#1a1000" font-size="10" font-family="Segoe UI, sans-serif">LHS is superkey OR</text>
          <text x="397" y="205" text-anchor="middle" fill="#1a1000" font-size="10" font-family="Segoe UI, sans-serif">RHS is prime attr.</text>
          <rect x="480" y="60" width="135" height="200" rx="8" fill="#FF6584"/>
          <text x="547" y="88" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">BCNF</text>
          <text x="547" y="114" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">Stricter 3NF</text>
          <text x="547" y="136" text-anchor="middle" fill="#ffe6ec" font-size="10" font-family="Segoe UI, sans-serif">For EVERY non-trivial</text>
          <text x="547" y="152" text-anchor="middle" fill="#ffe6ec" font-size="10" font-family="Segoe UI, sans-serif">FD X → Y:</text>
          <text x="547" y="174" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">X MUST BE A</text>
          <text x="547" y="190" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Segoe UI, sans-serif">SUPERKEY!</text>
        </svg>`
      }
    ]
  },

  cyber: {
    center: 'CYBER (CS-503C)',
    color: '#a5d6ff',
    branches: [
      {
        title: 'U1: CIA & Malware', unit: 0,
        summary: 'Confidentiality, Integrity, Availability. Virus (needs host), Worm (self-spread), Trojan, Ransomware.',
        trick: 'CIA agents keep Secrets (C), stay Honest (I), Always Available (A)',
        children: ['CIA Triad', 'Virus vs Worm', 'Trojan & Ransom', 'Social Engg.']
      },
      {
        title: 'U2: Cryptography', unit: 1,
        summary: 'Symmetric (AES, DES — same key) vs Asymmetric (RSA — public/private). MD5 (128b), SHA-256.',
        trick: 'RSA: n=pq, φ=(p-1)(q-1), ed≡1 mod φ, C=Mᵉ mod n, M=Cᵈ mod n',
        children: ['Symmetric (AES/DES)', 'Asymmetric (RSA)', 'Hashing (MD5/SHA)', 'Digital Signature']
      },
      {
        title: 'U3: Network Security', unit: 2,
        summary: 'Firewalls (Packet, Stateful, Proxy), IDS/IPS, VPN tunnels, DoS/DDoS mitigation.',
        trick: 'PSMDR = Phishing, SQLi, MITM, DoS, Ransomware ("Please Stop Making Dangerous Ransomware")',
        children: ['Firewall Types', 'IDS vs IPS', 'VPN Encryption', 'DoS / DDoS']
      },
      {
        title: 'U4: Auth & Web Attacks', unit: 3,
        summary: '3 Auth factors (Know/Have/Are), MFA, RBAC. Web vulns: SQL Injection (prepared stmt), XSS.',
        trick: 'Know (Pass) + Have (OTP) + Are (Biometric) = Strong MFA',
        children: ['3 Auth Factors', 'RBAC', 'SQL Injection', 'XSS Prevention']
      },
      {
        title: 'U5: IT Act & Forensics', unit: 4,
        summary: 'IT Act 2000 Sections 43, 66, 66C, 66D, 66E, 67, 72. Digital Forensics 5-stage process.',
        trick: '43=Access | 66=Hacking | 66C=ID Theft | 67=Obscene | 72=Breach',
        children: ['IT Act 2000', 'Sec 43/66/67/72', 'Digital Evidence 65B', 'Forensics Steps']
      }
    ],
    visuals: [
      {
        title: 'CIA Triad & Security Mechanisms',
        caption: 'Every cyber control protects one or more pillars: Confidentiality, Integrity, Availability',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="640" height="300">
          <rect width="640" height="300" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">THE CIA TRIAD OF CYBER SECURITY</text>
          <polygon points="320,65 130,245 510,245" fill="#43C6AC18" stroke="#43C6AC" stroke-width="3"/>
          <rect x="215" y="45" width="210" height="58" rx="10" fill="#6C63FF"/>
          <text x="320" y="69" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">CONFIDENTIALITY</text>
          <text x="320" y="88" text-anchor="middle" fill="#e6e4ff" font-size="11" font-family="Segoe UI, sans-serif">AES, RSA, Access Control, RBAC</text>
          <rect x="45" y="215" width="215" height="62" rx="10" fill="#FF6584"/>
          <text x="152" y="240" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">INTEGRITY</text>
          <text x="152" y="260" text-anchor="middle" fill="#ffe6ec" font-size="11" font-family="Segoe UI, sans-serif">SHA-256 Hash, Digital Signatures</text>
          <rect x="380" y="215" width="215" height="62" rx="10" fill="#F7971E"/>
          <text x="487" y="240" text-anchor="middle" fill="#1a1000" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">AVAILABILITY</text>
          <text x="487" y="260" text-anchor="middle" fill="#1a1000" font-size="11" font-family="Segoe UI, sans-serif">Backups, Redundancy, Anti-DDoS</text>
          <circle cx="320" cy="175" r="36" fill="#181818" stroke="#43C6AC" stroke-width="2"/>
          <text x="320" y="172" text-anchor="middle" fill="#43C6AC" font-size="12" font-weight="bold" font-family="Segoe UI, sans-serif">SECURE</text>
          <text x="320" y="188" text-anchor="middle" fill="#fff" font-size="11" font-family="Segoe UI, sans-serif">SYSTEM</text>
        </svg>`
      },
      {
        title: 'RSA Algorithm Cheat Map',
        caption: '6-step formula map for solving 10-mark RGPV RSA numericals without error',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 270" width="640" height="270">
          <rect width="640" height="270" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">RSA ALGORITHM — 6-STEP NUMERICAL BLUEPRINT</text>
          <rect x="25" y="55" width="185" height="82" rx="10" fill="#181818" stroke="#6C63FF" stroke-width="2"/>
          <text x="117" y="77" text-anchor="middle" fill="#6C63FF" font-size="12" font-weight="bold" font-family="Segoe UI, sans-serif">1. Pick Primes &amp; Modulus</text>
          <text x="117" y="99" text-anchor="middle" fill="#fff" font-size="13" font-family="Segoe UI, sans-serif">n = p × q</text>
          <text x="117" y="120" text-anchor="middle" fill="#a8a8c0" font-size="12" font-family="Segoe UI, sans-serif">φ(n) = (p - 1)(q - 1)</text>
          <rect x="228" y="55" width="185" height="82" rx="10" fill="#181818" stroke="#43C6AC" stroke-width="2"/>
          <text x="320" y="77" text-anchor="middle" fill="#43C6AC" font-size="12" font-weight="bold" font-family="Segoe UI, sans-serif">2. Choose Public Key (e)</text>
          <text x="320" y="99" text-anchor="middle" fill="#fff" font-size="12" font-family="Segoe UI, sans-serif">1 &lt; e &lt; φ(n)</text>
          <text x="320" y="120" text-anchor="middle" fill="#43C6AC" font-size="12" font-family="Segoe UI, sans-serif">gcd(e, φ(n)) = 1</text>
          <rect x="430" y="55" width="185" height="82" rx="10" fill="#181818" stroke="#F7971E" stroke-width="2"/>
          <text x="522" y="77" text-anchor="middle" fill="#F7971E" font-size="12" font-weight="bold" font-family="Segoe UI, sans-serif">3. Find Private Key (d)</text>
          <text x="522" y="99" text-anchor="middle" fill="#fff" font-size="13" font-family="Segoe UI, sans-serif">d × e ≡ 1 (mod φ(n))</text>
          <text x="522" y="120" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Private = (d, n) | Public = (e, n)</text>
          <rect x="75" y="160" width="225" height="82" rx="10" fill="#6C63FF22" stroke="#6C63FF" stroke-width="2"/>
          <text x="187" y="185" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">4. ENCRYPT</text>
          <text x="187" y="212" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold" font-family="Segoe UI, sans-serif">C = Mᵉ mod n</text>
          <text x="187" y="232" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Uses Public Key (e, n)</text>
          <rect x="340" y="160" width="225" height="82" rx="10" fill="#FF658422" stroke="#FF6584" stroke-width="2"/>
          <text x="452" y="185" text-anchor="middle" fill="#FF6584" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">5. DECRYPT (Verify!)</text>
          <text x="452" y="212" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold" font-family="Segoe UI, sans-serif">M = Cᵈ mod n</text>
          <text x="452" y="232" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">Must recover original M ✓</text>
        </svg>`
      }
    ]
  },

  iwt: {
    center: 'IWT (CS-504A)',
    color: '#ffa657',
    branches: [
      {
        title: 'U1: Web & HTTP', unit: 0,
        summary: 'HTTP Request-Response cycle, GET vs POST, Status codes (200/301/404/500), Web 2.0.',
        trick: 'GET = Grab via URL (visible) | POST = Post secretly in Body',
        children: ['HTTP Cycle', 'GET vs POST', 'URL Anatomy', 'Status Codes']
      },
      {
        title: 'U2: HTML5', unit: 1,
        summary: 'Semantic tags, Forms & validation attributes, Tables, Canvas, Audio/Video, LocalStorage.',
        trick: 'Header NAVigate to Main, Section by Article, Footer done!',
        children: ['Semantic Tags', 'HTML5 Forms', 'Canvas & Media', 'HTML vs XHTML']
      },
      {
        title: 'U3: CSS3 & JS', unit: 2,
        summary: 'CSS Box Model, Specificity, Flexbox/Grid, JavaScript DOM manipulation, Events, AJAX/fetch.',
        trick: 'My Big Purple Cat = Margin, Border, Padding, Content | Important IDs are Classy Elements',
        children: ['Box Model (MBPC)', 'Specificity Order', 'DOM & Events', 'AJAX / Fetch']
      },
      {
        title: 'U4: PHP & MySQL', unit: 3,
        summary: 'PHP arrays (indexed/assoc), mysqli_connect CRUD, Session (server) vs Cookie (client).',
        trick: 'Sessions = Safe = Server | Cookies = Client (4KB limit)',
        children: ['PHP Arrays', 'MySQLi CRUD', 'Sessions vs Cookies', 'Form Handling']
      },
      {
        title: 'U5: XML & Frameworks', unit: 4,
        summary: 'XML well-formed rules, DTD (!ELEMENT), XPath navigation, Bootstrap 12-col grid.',
        trick: 'XML stores data (strict, custom tags) | HTML displays data (lenient, fixed tags)',
        children: ['XML vs HTML', 'DTD Rules', 'XPath', 'Bootstrap Grid']
      }
    ],
    visuals: [
      {
        title: 'CSS Box Model ("My Big Purple Cat")',
        caption: 'From outside in: Margin → Border → Padding → Content',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="640" height="300">
          <rect width="640" height="300" rx="16" fill="#0b0b0b"/>
          <text x="320" y="26" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">CSS BOX MODEL — "MY BIG PURPLE CAT"</text>
          <rect x="90" y="45" width="460" height="232" rx="12" fill="#F7971E33" stroke="#F7971E" stroke-width="2" stroke-dasharray="6,4"/>
          <text x="320" y="66" text-anchor="middle" fill="#F7971E" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">MARGIN (Outside empty space — Transparent)</text>
          <rect x="135" y="78" width="370" height="176" rx="10" fill="#FF658444" stroke="#FF6584" stroke-width="4"/>
          <text x="320" y="99" text-anchor="middle" fill="#ff9fb4" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">BORDER (Visible line around padding)</text>
          <rect x="180" y="112" width="280" height="118" rx="8" fill="#6C63FF44" stroke="#6C63FF" stroke-width="2"/>
          <text x="320" y="134" text-anchor="middle" fill="#c4b5fd" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">PADDING (Inner breathing space)</text>
          <rect x="225" y="148" width="190" height="58" rx="6" fill="#43C6AC"/>
          <text x="320" y="182" text-anchor="middle" fill="#0d2621" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">CONTENT (Width × Height)</text>
        </svg>`
      },
      {
        title: 'Session vs Cookie Visual Comparison',
        caption: 'Browser holds Cookie & Session ID; Server safely holds full Session variables',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" width="640" height="260">
          <rect width="640" height="260" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">PHP SESSIONS (SERVER) VS COOKIES (CLIENT)</text>
          <rect x="35" y="55" width="250" height="175" rx="12" fill="#181818" stroke="#F7971E" stroke-width="2"/>
          <text x="160" y="80" text-anchor="middle" fill="#F7971E" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">🍪 COOKIE (Client Browser)</text>
          <text x="160" y="108" text-anchor="middle" fill="#fff" font-size="12" font-family="Segoe UI, sans-serif">setcookie("user","Disha",time()+3600)</text>
          <text x="160" y="135" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Stored on user's computer</text>
          <text x="160" y="156" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Max size: 4 KB</text>
          <text x="160" y="177" text-anchor="middle" fill="#FF6584" font-size="11" font-family="Segoe UI, sans-serif">• Less secure (editable by user)</text>
          <text x="160" y="198" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Persists until expiry time</text>
          <text x="320" y="146" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-family="Segoe UI, sans-serif">⇄</text>
          <rect x="355" y="55" width="250" height="175" rx="12" fill="#181818" stroke="#43C6AC" stroke-width="2"/>
          <text x="480" y="80" text-anchor="middle" fill="#43C6AC" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">🔐 SESSION (Web Server)</text>
          <text x="480" y="108" text-anchor="middle" fill="#fff" font-size="12" font-family="Segoe UI, sans-serif">session_start(); $_SESSION['u']</text>
          <text x="480" y="135" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Stored safely on server</text>
          <text x="480" y="156" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Unlimited data size</text>
          <text x="480" y="177" text-anchor="middle" fill="#43C6AC" font-size="11" font-family="Segoe UI, sans-serif">• High security (only ID in cookie)</text>
          <text x="480" y="198" text-anchor="middle" fill="#a8a8c0" font-size="11" font-family="Segoe UI, sans-serif">• Ends when browser closes</text>
        </svg>`
      }
    ]
  },

  linux: {
    center: 'LINUX (CS-505)',
    color: '#c4b5fd',
    branches: [
      {
        title: 'U1: Architecture & FS', unit: 0,
        summary: 'Layers: Hardware → Kernel → Shell → Apps. Directories (/bin, /etc, /home, /var, /proc) & Inodes.',
        trick: 'HKSA (inside out) = Hardware → Kernel → Shell → Applications',
        children: ['HKSA Layers', 'Kernel Duties', 'Root / Tree', 'Inode & Superblock']
      },
      {
        title: 'U2: Core Commands', unit: 1,
        summary: 'File ops (ls, cp, mv, rm), filters (grep, sed, awk, wc), process control (ps, top, kill, nice).',
        trick: 'Grep = Get | Sed = Substitute | Awk = Analyze columns',
        children: ['ls/cp/mv/rm', 'grep/sed/awk', 'wc -l/-w/-c', 'ps/top/kill -9']
      },
      {
        title: 'U3: Permissions & chmod', unit: 2,
        summary: 'r=4, w=2, x=1 across User-Group-Others. Numeric (755, 644) and symbolic (u+x, g-w) modes.',
        trick: 'R-W-X = 4-2-1 | 7=rwx, 6=rw-, 5=r-x, 4=r--',
        children: ['r=4, w=2, x=1', 'chmod 755/644', 'Symbolic u+x', 'chown user:grp']
      },
      {
        title: 'U4: Shell Scripting', unit: 3,
        summary: '#!/bin/bash, variables, read, if-elif-else, for/while/case loops, numeric flags (-eq, -gt, -lt).',
        trick: 'EQ-NE-GT-LT-GE-LE for numbers! Never put spaces around "=" in VAR=10',
        children: ['#!/bin/bash', 'if-elif-else', 'for / while / case', 'Prime & Fact']
      },
      {
        title: 'U5: Users & ACLs', unit: 4,
        summary: 'useradd, usermod, userdel, passwd, getfacl, setfacl -m/-x for fine-grained permissions.',
        trick: 'getfacl = View ACL | setfacl -m = Modify ACL | setfacl -x = Remove ACL',
        children: ['useradd/del', 'usermod -aG', 'getfacl/setfacl', 'df -h & free -h']
      }
    ],
    visuals: [
      {
        title: 'Linux Onion Architecture (HKSA)',
        caption: 'Inside-Out: Hardware (Core) → Kernel → Shell → User Applications',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="640" height="300">
          <rect width="640" height="300" rx="16" fill="#0b0b0b"/>
          <text x="320" y="26" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">LINUX ONION ARCHITECTURE — "H-K-S-A"</text>
          <ellipse cx="320" cy="168" rx="270" ry="118" fill="#6C63FF28" stroke="#6C63FF" stroke-width="2"/>
          <text x="320" y="72" text-anchor="middle" fill="#c4b5fd" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">APPLICATIONS (Browsers, Editors, Compilers, Tools)</text>
          <ellipse cx="320" cy="174" rx="210" ry="88" fill="#F7971E28" stroke="#F7971E" stroke-width="2"/>
          <text x="320" y="106" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">SHELL (bash, zsh, sh — Command Interpreter)</text>
          <ellipse cx="320" cy="180" rx="150" ry="58" fill="#43C6AC33" stroke="#43C6AC" stroke-width="2"/>
          <text x="320" y="142" text-anchor="middle" fill="#43C6AC" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">KERNEL (Process, Memory, FS, Drivers)</text>
          <ellipse cx="320" cy="190" rx="86" ry="30" fill="#FF6584"/>
          <text x="320" y="195" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">HARDWARE</text>
        </svg>`
      },
      {
        title: 'Linux chmod 4-2-1 Visual Matrix',
        caption: 'Add 4 (Read) + 2 (Write) + 1 (Execute) for each group: User | Group | Others',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" width="640" height="250">
          <rect width="640" height="250" rx="16" fill="#0b0b0b"/>
          <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Segoe UI, sans-serif">LINUX CHMOD 4-2-1 PERMISSION MATRIX</text>
          <rect x="40" y="52" width="170" height="110" rx="10" fill="#6C63FF22" stroke="#6C63FF" stroke-width="2"/>
          <text x="125" y="78" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">USER (Owner)</text>
          <text x="125" y="114" text-anchor="middle" fill="#fff" font-size="26" font-weight="bold" font-family="Segoe UI, sans-serif">r w x</text>
          <text x="125" y="144" text-anchor="middle" fill="#43C6AC" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">4 + 2 + 1 = 7</text>
          <rect x="235" y="52" width="170" height="110" rx="10" fill="#43C6AC22" stroke="#43C6AC" stroke-width="2"/>
          <text x="320" y="78" text-anchor="middle" fill="#43C6AC" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">GROUP</text>
          <text x="320" y="114" text-anchor="middle" fill="#fff" font-size="26" font-weight="bold" font-family="Segoe UI, sans-serif">r - x</text>
          <text x="320" y="144" text-anchor="middle" fill="#F7971E" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">4 + 0 + 1 = 5</text>
          <rect x="430" y="52" width="170" height="110" rx="10" fill="#F7971E22" stroke="#F7971E" stroke-width="2"/>
          <text x="515" y="78" text-anchor="middle" fill="#F7971E" font-size="13" font-weight="bold" font-family="Segoe UI, sans-serif">OTHERS</text>
          <text x="515" y="114" text-anchor="middle" fill="#fff" font-size="26" font-weight="bold" font-family="Segoe UI, sans-serif">r - -</text>
          <text x="515" y="144" text-anchor="middle" fill="#FF6584" font-size="14" font-weight="bold" font-family="Segoe UI, sans-serif">4 + 0 + 0 = 4</text>
          <rect x="110" y="182" width="420" height="46" rx="10" fill="#181818" stroke="#11998E" stroke-width="2"/>
          <text x="320" y="210" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Cascadia Code, monospace">chmod 754 script.sh  →  -rwxr-xr--</text>
        </svg>`
      }
    ]
  }
};

let MINDMAP_ZOOM = 1;
let MINDMAP_SELECTED_BRANCH = 0;

function renderMindMaps() {
  const subj = APP.subjectByPage.mindmaps || 'toc';
  const tabsEl = document.getElementById('mindmap-subject-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = APP_DATA.subjects.map(s =>
    `<button class="subject-tab ${s.id === subj ? 'active' : ''}"
      style="${s.id === subj ? `background:${s.color}` : ''}"
      onclick="switchMindMapSubject('${s.id}')">${s.icon} ${s.name}</button>`
  ).join('');

  drawMindMapSVG(subj);
  renderMindMapDetail(subj, MINDMAP_SELECTED_BRANCH);
  renderVisualMemoryCards(subj);
}

function switchMindMapSubject(subj) {
  APP.subjectByPage.mindmaps = subj;
  MINDMAP_SELECTED_BRANCH = 0;
  MINDMAP_ZOOM = 1;
  renderMindMaps();
}

function zoomMindMap(delta) {
  MINDMAP_ZOOM = delta === 0 ? 1 : Math.min(1.6, Math.max(0.65, MINDMAP_ZOOM + delta));
  const svg = document.getElementById('interactive-mindmap-svg');
  if (svg) svg.style.transform = `scale(${MINDMAP_ZOOM})`;
}

function drawMindMapSVG(subj) {
  const data = MINDMAP_DATA[subj];
  const host = document.getElementById('mindmap-canvas');
  if (!data || !host) return;

  const cx = 420, cy = 240;
  // 5 branch anchor points around the center
  const anchors = [
    { x: 165, y: 80,  dir: -1 },
    { x: 675, y: 80,  dir:  1 },
    { x: 140, y: 240, dir: -1 },
    { x: 700, y: 240, dir:  1 },
    { x: 420, y: 405, dir:  0 }
  ];

  let lines = '';
  let nodes = '';

  data.branches.forEach((b, idx) => {
    const pos = anchors[idx];
    const isSel = idx === MINDMAP_SELECTED_BRANCH;
    const strokeW = isSel ? 3.5 : 2;
    const opacity = isSel ? 1 : 0.78;

    // Curve from center to unit node
    const mx = (cx + pos.x) / 2;
    lines += `<path d="M ${cx} ${cy} Q ${mx} ${pos.y} ${pos.x} ${pos.y}" fill="none" stroke="${data.color}" stroke-width="${strokeW}" opacity="${opacity}"/>`;

    // Child pills
    b.children.forEach((ch, cIdx) => {
      let lx, ly;
      if (pos.dir === -1) {
        lx = pos.x - 108;
        ly = pos.y - 36 + cIdx * 24;
      } else if (pos.dir === 1) {
        lx = pos.x + 108;
        ly = pos.y - 36 + cIdx * 24;
      } else {
        lx = pos.x - 165 + cIdx * 110;
        ly = pos.y + 52;
      }
      lines += `<line x1="${pos.x}" y1="${pos.y}" x2="${lx}" y2="${ly}" stroke="${data.color}" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.7"/>`;
      nodes += `
        <g style="cursor:pointer" onclick="selectMindMapBranch('${subj}',${idx})">
          <rect x="${lx - 52}" y="${ly - 10}" width="104" height="20" rx="10" fill="var(--bg2)" stroke="${data.color}" stroke-width="${isSel ? 1.5 : 1}"/>
          <text x="${lx}" y="${ly + 3.5}" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="600">${escapeHtml(ch)}</text>
        </g>`;
    });

    // Unit branch pill
    const selText = data.color === '#ea2845' ? '#ffffff' : '#050303';
    nodes += `
      <g style="cursor:pointer" onclick="selectMindMapBranch('${subj}',${idx})">
        <rect x="${pos.x - 74}" y="${pos.y - 19}" width="148" height="38" rx="12"
          fill="${isSel ? data.color : 'var(--card2)'}" stroke="${data.color}" stroke-width="${isSel ? 3 : 2}"/>
        <text x="${pos.x}" y="${pos.y + 4}" text-anchor="middle"
          fill="${isSel ? selText : 'var(--text)'}" font-size="11.5" font-weight="700">${escapeHtml(b.title)}</text>
      </g>`;
  });

  // Center Hub
  const hubText = data.color === '#ea2845' ? '#ffffff' : '#050303';
  const hub = `
    <g>
      <circle cx="${cx}" cy="${cy}" r="54" fill="${data.color}" opacity="0.22"/>
      <rect x="${cx - 64}" y="${cy - 24}" width="128" height="48" rx="24" fill="${data.color}"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="${hubText}" font-size="13.5" font-weight="800">${escapeHtml(data.center)}</text>
    </g>`;

  host.innerHTML = `
    <svg id="interactive-mindmap-svg" class="mindmap-svg" viewBox="0 0 840 480" width="100%" style="max-height:460px;transform-origin:center center;transition:transform 0.2s ease;transform:scale(${MINDMAP_ZOOM})">
      ${lines}
      ${nodes}
      ${hub}
    </svg>`;
}

function selectMindMapBranch(subj, idx) {
  MINDMAP_SELECTED_BRANCH = idx;
  drawMindMapSVG(subj);
  renderMindMapDetail(subj, idx);
}

function renderMindMapDetail(subj, idx) {
  const data = MINDMAP_DATA[subj];
  const branch = data?.branches[idx];
  const el = document.getElementById('mindmap-detail');
  if (!branch || !el) return;

  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:240px">
        <div style="font-size:0.75rem;color:var(--text2);text-transform:uppercase;letter-spacing:1px">Selected Branch</div>
        <h3 style="margin:4px 0 8px;color:${data.color}">${escapeHtml(branch.title)}</h3>
        <p style="font-size:0.88rem;line-height:1.6;margin-bottom:10px">${escapeHtml(branch.summary)}</p>
        <div class="trick-mnemonic" style="margin-bottom:0">🧠 ${escapeHtml(branch.trick)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="btn btn-primary" onclick="openUnitFromMindMap('${subj}',${branch.unit})">📖 Open Unit Notes</button>
        <button class="btn btn-ghost" onclick="navigate('quiz',{subject:'${subj}'})">🧪 Quiz This Subject</button>
      </div>
    </div>`;
}

function openUnitFromMindMap(subj, unitIdx) {
  APP.subjectByPage.notes = subj;
  APP.currentUnit = unitIdx;
  navigate('notes', { subject: subj, unit: unitIdx });
}

function renderVisualMemoryCards(subj) {
  const data = MINDMAP_DATA[subj];
  const container = document.getElementById('visual-memory-grid');
  if (!data || !container) return;

  container.innerHTML = data.visuals.map((v, i) => `
    <div class="visual-card">
      <div class="visual-card-header">
        <div>
          <div style="font-weight:700;font-size:0.95rem">${escapeHtml(v.title)}</div>
          <div style="font-size:0.78rem;color:var(--text2);margin-top:2px">${escapeHtml(v.caption)}</div>
        </div>
        <button class="btn btn-ghost" style="font-size:0.78rem;padding:6px 12px"
          onclick="downloadVisualPNG('${subj}',${i})">💾 Save PNG</button>
      </div>
      <div class="visual-svg-wrap" id="visual-svg-${subj}-${i}">${v.svg}</div>
    </div>`).join('');
}

function downloadVisualPNG(subj, idx) {
  const v = MINDMAP_DATA[subj]?.visuals[idx];
  if (!v) return;
  const svgBlob = new Blob([v.svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width * 2;
    canvas.height = img.height * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = `rgpv-${subj}-visual-${idx + 1}.png`;
    a.click();
    showToast('📸 Image saved as PNG!', 'success');
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    showToast('Could not export PNG on this browser', 'error');
  };
  img.src = url;
}
