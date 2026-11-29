// ============================================================
// RGPV 5th Sem Study App — All Content Data
// ============================================================

const APP_DATA = {
  subjects: [
    { id: "toc",   name: "TOC",           fullName: "Theory of Computation",      icon: "🧠", color: "#ea2845", code: "CS-501" },
    { id: "dbms",  name: "DBMS",          fullName: "Database Management Systems", icon: "🗄️", color: "#ff7b72", code: "CS-502" },
    { id: "cyber", name: "Cyber Security", fullName: "Cyber Security",             icon: "🛡️", color: "#a5d6ff", code: "CS-503(C)" },
    { id: "iwt",   name: "IWT",           fullName: "Internet & Web Technology",   icon: "🌐", color: "#ffa657", code: "CS-504(A)" },
    { id: "linux", name: "Linux",         fullName: "Linux Lab",                   icon: "🐧", color: "#c4b5fd", code: "CS-505" }
  ],

  // ---- NOTES ----
  notes: {
    toc: [
      { unit: 1, title: "Finite Automata (DFA & NFA)", content: `
**DFA (Deterministic Finite Automaton)** — 5-tuple (Q, Σ, δ, q0, F)
- Q = set of states | Σ = input alphabet | δ = transition function
- q0 = start state | F = set of final states
- Exactly ONE transition per input per state

**NFA** — δ: Q × Σ → 2^Q (set of states, can have ε-transitions)

**NFA → DFA:** Use Subset Construction method

**Moore vs Mealy:**
| Feature | Moore | Mealy |
|---|---|---|
| Output depends on | State only | State + Input |
| States | More | Fewer |

🧠 **Trick:** "D=Definite (one path), N=Numerous paths"
      ` },
      { unit: 2, title: "Regular Languages & Pumping Lemma", content: `
**Regular Expression Operators:**
- \`+\` = Union  |  \`.\` = Concatenation  |  \`*\` = Kleene Star (0 or more)

**Arden's Theorem:** R = Q + RP has unique solution: **R = QP***

**Pumping Lemma** — to PROVE a language is NOT regular:
1. Assume L is regular → pumping length p
2. Choose w ∈ L with |w| ≥ p
3. Write w = xyz where |xy| ≤ p, |y| ≥ 1
4. Show xy^i z ∉ L for some i ≥ 0
5. Contradiction → L is NOT regular ✓

**DFA Minimization:** Remove unreachable states → equivalence table → merge identical states

🧠 **Trick:** "Pump it Up" — pumping lemma pumps the repeating part to break it!
      ` },
      { unit: 3, title: "CFG & Chomsky Hierarchy", content: `
**Chomsky Hierarchy:**
| Type | Name | Automaton |
|---|---|---|
| Type 0 | Unrestricted | Turing Machine |
| Type 1 | Context-Sensitive | Linear Bounded TM |
| Type 2 | Context-Free | Pushdown Automaton |
| Type 3 | Regular | Finite Automaton |

🧠 **Trick:** "UCCR" = Unrestricted→Context-Sensitive→Context-Free→Regular

**CNF Rules:** A → BC or A → a
**GNF Rules:** A → aα (terminal first)

**CNF Conversion Steps:**
1. Remove ε-productions
2. Remove unit productions (A → B)
3. Remove useless symbols
4. Convert to A→BC or A→a form
      ` },
      { unit: 4, title: "Pushdown Automata (PDA)", content: `
**PDA = NFA + Stack** — 6-tuple (Q, Σ, Γ, δ, q0, F)

**Common PDA Designs:**
| Language | Stack Strategy |
|---|---|
| {aⁿbⁿ} | Push 'a', pop for each 'b' |
| Palindromes | Push first half, pop second half |
| {aⁿb²ⁿ} | Push 'a', pop 2 for each 'b' |
| Balanced { } | Push {, pop for } |

🧠 **Trick:** "PDA = Pile of Discs Arena" — It uses a **stack** (pile) to remember!
      ` },
      { unit: 5, title: "Turing Machines & Computability", content: `
**Turing Machine:** 7-tuple (Q, Σ, Γ, δ, q0, B, F) — Has INFINITE tape

**Decidability:**
| Type | Meaning | Example |
|---|---|---|
| Decidable | TM always halts | Palindrome check |
| Semi-Decidable | TM halts on YES | Halting Problem (YES side) |
| Undecidable | No TM can solve | Halting Problem |

**P vs NP:**
| Class | Meaning | Example |
|---|---|---|
| P | Solvable in polynomial time | Sorting |
| NP | Verifiable in polynomial time | SAT |
| NP-Complete | Hardest in NP | 3-SAT, TSP |
| NP-Hard | ≥ NP-Complete | Halting Problem |

🧠 **Trick:** "P = Possible quickly, NP = Not quickly (but checkable)"
      ` }
    ],

    dbms: [
      { unit: 1, title: "DBMS Architecture & ER Model", content: `
**3-Schema Architecture:**
External Schema → (Logical Independence) → Conceptual → (Physical Independence) → Internal

🧠 **Trick:** "ECI" = External→Conceptual→Internal

**ER Diagram Symbols:**
- Rectangle = Entity | Ellipse = Attribute | Diamond = Relationship
- Double Rectangle = Weak Entity | Dashed Ellipse = Derived attribute

**Weak Entity:** Depends on strong entity; uses partial key (dashed underline)
      ` },
      { unit: 2, title: "Relational Model & Algebra", content: `
**6 Fundamental Operations:**
| Operation | Symbol | Meaning |
|---|---|---|
| Select | σ (sigma) | Filter rows |
| Project | π (pi) | Filter columns |
| Union | ∪ | Combine (no duplicates) |
| Set Difference | − | In R but not S |
| Cartesian Product | × | All combinations |
| Rename | ρ (rho) | Rename relation |

🧠 **Trick:** "σ selects Rows, π picks cOlumns"

**Keys:**
- Super Key → Candidate Key (minimal) → Primary Key (chosen) → Foreign Key (references)
      ` },
      { unit: 3, title: "Normalization (Most Important!)", content: `
**Functional Dependency:** X → Y means X determines Y

**Armstrong's Axioms (RAT):**
- **R**eflexivity: Y ⊆ X → X → Y
- **A**ugmentation: X → Y → XZ → YZ
- **T**ransitivity: X → Y and Y → Z → X → Z

**Normal Forms:**
| Form | Condition |
|---|---|
| 1NF | No multi-valued / composite attributes ("1 value per cell") |
| 2NF | 1NF + No partial dependency ("Full dependency on WHOLE key") |
| 3NF | 2NF + No transitive dependency ("No middle-man") |
| BCNF | Every determinant is a candidate key |
| 4NF | BCNF + No multivalued dependencies |

🧠 **Trick:** "1=1 value, 2=Full, 3=Direct, B=Complete"
      ` },
      { unit: 4, title: "Transactions & Concurrency", content: `
**ACID Properties:**
- **A**tomicity — All or nothing
- **C**onsistency — DB stays valid
- **I**solation — Transactions don't interfere
- **D**urability — Committed changes persist

🧠 **Trick:** "A CD is ACID"

**Concurrency Problems:**
| Problem | Description |
|---|---|
| Lost Update | T1's update overwritten by T2 |
| Dirty Read | T1 reads T2's uncommitted data |
| Unrepeatable Read | T1 reads different values twice |
| Phantom Read | T1 sees new rows added by T2 |

**2PL Protocol:**
- Phase 1 (Growing): Only ACQUIRE locks
- Phase 2 (Shrinking): Only RELEASE locks

**Serializability:** Draw precedence graph → NO cycle = serializable ✓
      ` },
      { unit: 5, title: "SQL & Advanced Concepts", content: `
**SQL Categories:**
| Type | Commands |
|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE |
| DML | SELECT, INSERT, UPDATE, DELETE |
| DCL | GRANT, REVOKE |
| TCL | COMMIT, ROLLBACK, SAVEPOINT |

🧠 **Trick:** "Dogs Make Decisions Thoughtfully" (DDL, DML, DCL, TCL)

**Key SQL:**
\`\`\`sql
SELECT * FROM emp WHERE dept='CS' ORDER BY salary DESC;
SELECT dept, AVG(salary) FROM emp GROUP BY dept HAVING AVG(salary)>50000;
SELECT * FROM A INNER JOIN B ON A.id = B.id;
CREATE VIEW v AS SELECT name, sal FROM emp WHERE sal > 50000;
\`\`\`

**B+ Tree vs B-Tree:**
- B-Tree: Data in all nodes | B+ Tree: Data ONLY in leaf nodes → B+ Tree faster for range queries
      ` }
    ],

    cyber: [
      { unit: 1, title: "CIA Triad & Cyber Threats", content: `
**CIA Triad:**
- **C**onfidentiality — Only authorized access
- **I**ntegrity — Data not tampered
- **A**vailability — System accessible when needed

🧠 **Trick:** "CIA agents keep secrets (C), stay honest (I), always available (A)"

**Types of Malware:**
| Malware | Description |
|---|---|
| Virus | Attaches to files, needs user action to spread |
| Worm | Self-replicating, spreads over network automatically |
| Trojan | Disguises as legitimate software |
| Ransomware | Encrypts files, demands payment |
| Spyware | Secretly monitors user activities |

**Social Engineering:** Phishing, Pretexting, Baiting, Tailgating, Dumpster Diving
      ` },
      { unit: 2, title: "Cryptography", content: `
**Symmetric vs Asymmetric:**
| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | Same key | Public + Private |
| Speed | Fast | Slow |
| Examples | AES, DES | RSA, ECC |

🧠 **Trick:** "Same = Symmetric, Different keys = Asymmetric"

**RSA Steps:**
1. Choose primes p, q → n = p×q
2. φ(n) = (p-1)(q-1)
3. Choose e: gcd(e, φ(n)) = 1
4. Find d: d×e ≡ 1 mod φ(n)
5. Public: (e,n) | Private: (d,n)
6. Encrypt: C = Mᵉ mod n | Decrypt: M = Cᵈ mod n

**Hash Functions:**
- MD5 → 128-bit | SHA-1 → 160-bit | SHA-256 → 256-bit
- Purpose: Integrity check, password storage
      ` },
      { unit: 3, title: "Network Security", content: `
**Common Attacks:**
| Attack | Description | Prevention |
|---|---|---|
| Phishing | Fake emails/sites | Awareness, 2FA |
| SQL Injection | Malicious SQL in input | Parameterized queries |
| XSS | Malicious scripts in web | Input sanitization |
| DoS/DDoS | Flood server | Rate limiting, CDN |
| MITM | Intercept communication | HTTPS, Encryption |

🧠 **Trick:** "Please Stop Making Dangerous Ransomware" = Phishing, SQL, MITM, DoS, Ransomware

**Firewall Types:**
- Packet Filter: Checks IP/port headers
- Stateful: Tracks connection state
- Application Gateway (Proxy): Full packet inspection
      ` },
      { unit: 4, title: "Authentication & Access Control", content: `
**Authentication Factors:**
- Something you KNOW: Password, PIN
- Something you HAVE: OTP, Token, Smart Card
- Something you ARE: Biometrics (fingerprint, face)

**MFA (Multi-Factor Authentication):** Combines 2+ factors

**RBAC (Role-Based Access Control):** Users → Roles → Permissions
- More manageable than individual permission assignment

**Web Vulnerabilities:**
- SQL Injection: Input: \`' OR '1'='1\` bypasses login
- XSS: Injecting \`<script>alert('hack')</script>\` in forms
- Prevention: Input validation, Output encoding, Prepared statements
      ` },
      { unit: 5, title: "IT Act 2000 & Cyber Laws", content: `
**IT Act 2000 — Key Sections:**
| Section | Covers |
|---|---|
| Sec 43 | Unauthorized computer access |
| Sec 66 | Computer-related offences (hacking) |
| Sec 66C | Identity theft |
| Sec 66D | Cheating by impersonation |
| Sec 66E | Violation of privacy |
| Sec 67 | Publishing obscene material |
| Sec 72 | Breach of confidentiality |

🧠 **Trick:** "43=Access, 66=Crime, 67=Obscene, 72=Breach"

**Cyber Forensics Process:**
1. Identification → 2. Preservation → 3. Collection → 4. Analysis → 5. Reporting
      ` }
    ],

    iwt: [
      { unit: 1, title: "Web Basics & HTTP", content: `
**HTTP Request-Response Cycle:**
Client → HTTP Request → Server → HTTP Response → Client

**HTTP Methods:**
| Method | Purpose |
|---|---|
| GET | Retrieve data (visible in URL) |
| POST | Send data (hidden in body) |
| PUT | Update data |
| DELETE | Remove data |

**URL Structure:** protocol://domain:port/path?query#fragment
Example: https://rgpv.ac.in:443/results?year=2024#top

**HTTP Status Codes:**
- 200 OK | 301 Redirect | 404 Not Found | 500 Server Error

**Web 2.0 Features:** Dynamic content, User-generated content, AJAX, Social media
      ` },
      { unit: 2, title: "HTML5", content: `
**HTML5 Semantic Tags:**
\`<header>\` \`<nav>\` \`<main>\` \`<section>\` \`<article>\` \`<aside>\` \`<footer>\`

🧠 **Trick:** "Header NAVigate to Main, Section by Article, Footer done"

**New HTML5 Features:**
- Canvas element for drawing
- Audio/Video without plugins
- Local Storage / Session Storage
- Form input types: email, date, range, color
- Geolocation API

**Forms:**
\`\`\`html
<form action="process.php" method="post">
  <input type="text" name="name" required placeholder="Your Name">
  <input type="email" name="email" required>
  <select name="sem"><option>5th</option></select>
  <input type="submit" value="Submit">
</form>
\`\`\`
      ` },
      { unit: 3, title: "CSS3 & JavaScript", content: `
**CSS Box Model (outside → inside):** Margin → Border → Padding → Content
🧠 **Trick:** "My Big Purple Cat"

**CSS Specificity:** !important > ID > Class > Element

**CSS Selectors:**
\`\`\`css
*       { }  /* Universal */
p       { }  /* Element */
.class  { }  /* Class */
#id     { }  /* ID */
div > p { }  /* Direct child */
a:hover { }  /* Pseudo-class */
\`\`\`

**JavaScript DOM:**
\`\`\`javascript
document.getElementById("id").innerHTML = "Hello";
document.querySelector(".class").style.color = "red";
element.addEventListener("click", () => { alert("clicked!"); });
\`\`\`

**AJAX:** Asynchronous JS + XML — updates page without refresh
\`\`\`javascript
fetch('/api/data').then(r => r.json()).then(data => console.log(data));
\`\`\`
      ` },
      { unit: 4, title: "PHP & MySQL", content: `
**PHP Basics:**
\`\`\`php
<?php
$name = "Disha";           // String
$arr = [1, 2, 3];         // Indexed array
$assoc = ["key"=>"val"]; // Associative array

// If-else
if ($age >= 18) { echo "Adult"; } else { echo "Minor"; }

// Loop
foreach ($arr as $item) { echo $item; }
?>
\`\`\`

**MySQL CRUD:**
\`\`\`php
$conn = mysqli_connect("localhost","root","","db");
// Create
mysqli_query($conn,"INSERT INTO students(name) VALUES('Disha')");
// Read
$res = mysqli_query($conn,"SELECT * FROM students");
// Update
mysqli_query($conn,"UPDATE students SET name='D' WHERE id=1");
// Delete
mysqli_query($conn,"DELETE FROM students WHERE id=1");
\`\`\`

**Session vs Cookie:**
| | Session | Cookie |
|---|---|---|
| Storage | Server | Client (browser) |
| Security | ✅ Secure | ❌ Less secure |
| Size | Unlimited | 4KB max |

🧠 "Sessions=Safe=Server, Cookies=Client"
      ` },
      { unit: 5, title: "XML & Web Frameworks", content: `
**XML vs HTML:**
| XML | HTML |
|---|---|
| Data storage | Data display |
| Custom tags | Predefined tags |
| Case-sensitive | Not case-sensitive |
| All tags must close | Some self-closing |

**XML Structure:**
\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<students>
  <student id="1">
    <name>Disha</name>
    <sem>5</sem>
  </student>
</students>
\`\`\`

**DTD (Document Type Definition):** Defines valid XML structure rules

**XPath:** Language to navigate XML:
- /students/student — select all students
- //name — all name elements anywhere
- student[@id='1'] — student with id=1

**Bootstrap Grid System:**
\`\`\`html
<div class="container">
  <div class="row">
    <div class="col-md-6">Left</div>
    <div class="col-md-6">Right</div>
  </div>
</div>
\`\`\`
      ` }
    ],

    linux: [
      { unit: 1, title: "Linux Architecture & File System", content: `
**Linux Architecture (bottom to top):**
Hardware → Kernel → Shell → Applications

🧠 **Trick:** "HKSA" — Hardware, Kernel, Shell, Apps

**File System Hierarchy:**
\`\`\`
/ (root)
├── /bin  — Essential binaries (ls, cp, mv)
├── /etc  — Configuration files
├── /home — User home directories
├── /var  — Variable data (logs)
├── /tmp  — Temporary files
├── /usr  — User programs
└── /proc — Process information (virtual)
\`\`\`

**Inode:** Data structure storing file metadata (size, permissions, timestamps, data block pointers)
      ` },
      { unit: 2, title: "Essential Commands", content: `
**File Operations:**
\`\`\`bash
ls -la          # List all files with details
pwd             # Print working directory
cp src dest     # Copy file
mv src dest     # Move/rename
rm -rf dir      # Remove directory recursively
mkdir -p dir    # Create directory (with parents)
cat file        # Display file
touch file      # Create empty file
\`\`\`

**Text Processing:**
\`\`\`bash
grep "word" file         # Search pattern
grep -i "word" file      # Case-insensitive
grep -r "word" /dir      # Recursive
sed 's/old/new/g' file   # Replace text
awk '{print $1}' file    # Print 1st column
wc -l file               # Count lines
wc -w file               # Count words
\`\`\`

**Process Management:**
\`\`\`bash
ps aux          # All processes
top             # Live viewer
kill PID        # Kill process
kill -9 PID     # Force kill
nice -n 10 cmd  # Run with priority
\`\`\`
      ` },
      { unit: 3, title: "File Permissions & chmod", content: `
**Permission Format:** \`-rwxrwxrwx\` = type + user + group + others

**Permission Values:**
- r = 4 (Read)
- w = 2 (Write)
- x = 1 (eXecute)

🧠 **Trick:** "4=Read, 2=Write, 1=eXecute"

**Common chmod Values:**
| Command | Permissions | Meaning |
|---|---|---|
| chmod 777 | rwxrwxrwx | All have full access |
| chmod 755 | rwxr-xr-x | Owner full, others read+exec |
| chmod 644 | rw-r--r-- | Owner rw, others read only |
| chmod 600 | rw------- | Owner only |

**Examples:**
\`\`\`bash
chmod 755 script.sh      # Make executable
chmod u+x file           # Add execute for user
chmod g-w file           # Remove write from group
chown user:group file    # Change ownership
\`\`\`
      ` },
      { unit: 4, title: "Shell Scripting", content: `
**Script Structure:**
\`\`\`bash
#!/bin/bash            # Shebang — tells OS to use bash
# Comment

VARIABLE="value"       # No spaces around =
echo "Hello $VARIABLE" # Print

read INPUT             # Take input from user
\`\`\`

**Conditionals:**
\`\`\`bash
if [ $N -gt 5 ]; then
    echo "Greater"
elif [ $N -eq 5 ]; then
    echo "Equal"
else
    echo "Less"
fi
\`\`\`

**Loops:**
\`\`\`bash
# For loop
for i in 1 2 3 4 5; do echo $i; done

# While loop
COUNT=1
while [ $COUNT -le 5 ]; do
    echo $COUNT
    COUNT=$((COUNT+1))
done

# C-style for loop
for (( i=0; i<5; i++ )); do echo $i; done
\`\`\`

**Comparison Operators:**
Numbers: -eq -ne -gt -lt -ge -le
Strings: = != -z (empty) -n (not empty)
      ` },
      { unit: 5, title: "User Management & ACL", content: `
**User Management:**
\`\`\`bash
useradd username         # Add user
passwd username          # Set password
userdel username         # Delete user
usermod -aG group user   # Add user to group
groups username          # Show user's groups
who                      # Show logged-in users
id username              # Show user ID info
\`\`\`

**ACL (Access Control List):**
\`\`\`bash
getfacl file             # View ACL
setfacl -m u:user:rwx file  # Grant user rwx
setfacl -m g:group:r file   # Grant group read
setfacl -x u:user file   # Remove user ACL
\`\`\`

**System Info Commands:**
\`\`\`bash
uname -a    # Kernel info
df -h       # Disk usage
free -h     # Memory usage
ifconfig    # Network interfaces
systemctl status service  # Service status
\`\`\`
      ` }
    ]
  },

  // ---- FLASHCARDS ----
  flashcards: [
    { subject: "toc", q: "What is the 5-tuple for DFA?", a: "(Q, Σ, δ, q0, F)\nQ=states, Σ=alphabet, δ=transition fn, q0=start, F=final states" },
    { subject: "toc", q: "What is Pumping Lemma used for?", a: "To PROVE a language is NOT regular by showing the pumping condition breaks" },
    { subject: "toc", q: "What are CNF production rules?", a: "Every production must be either:\nA → BC (two non-terminals)\nA → a (single terminal)" },
    { subject: "toc", q: "What does PDA stand for and what extra does it have over NFA?", a: "Pushdown Automaton = NFA + Stack (infinite memory via stack)" },
    { subject: "toc", q: "State Arden's Theorem", a: "If P and Q are regular expressions, ε ∉ P, then R = Q + RP has unique solution: R = QP*" },
    { subject: "toc", q: "What is the Halting Problem?", a: "It is UNDECIDABLE — no Turing Machine can determine if an arbitrary program halts or runs forever" },
    { subject: "toc", q: "Difference: Moore vs Mealy Machine", a: "Moore: output depends on STATE only (more states)\nMealy: output depends on STATE + INPUT (fewer states)" },
    { subject: "toc", q: "What is NP-Complete?", a: "Problems that are:\n1. In NP (verifiable in polynomial time)\n2. NP-Hard (every NP problem reduces to it)\nExample: 3-SAT, TSP" },

    { subject: "dbms", q: "What is the 3-Schema Architecture?", a: "External Schema (user views)\nConceptual Schema (logical view)\nInternal Schema (physical storage)\nMnemonic: ECI" },
    { subject: "dbms", q: "What are ACID Properties?", a: "Atomicity - All or nothing\nConsistency - DB stays valid\nIsolation - No interference\nDurability - Changes persist\nTrick: 'A CD is ACID'" },
    { subject: "dbms", q: "What is a Functional Dependency?", a: "X → Y means attribute(s) X uniquely determines attribute(s) Y in a relation" },
    { subject: "dbms", q: "Armstrong's Axioms (RAT)", a: "Reflexivity: Y⊆X → X→Y\nAugmentation: X→Y → XZ→YZ\nTransitivity: X→Y, Y→Z → X→Z" },
    { subject: "dbms", q: "Difference: 2NF vs 3NF", a: "2NF: No PARTIAL dependency (non-key depends on PART of composite key)\n3NF: No TRANSITIVE dependency (A→B→C, B is non-key)" },
    { subject: "dbms", q: "What is BCNF?", a: "Boyce-Codd Normal Form: For every FD X→Y, X must be a CANDIDATE KEY. Stricter than 3NF." },
    { subject: "dbms", q: "What is Conflict Serializability?", a: "A schedule is conflict serializable if its precedence graph has NO CYCLE. Draw edges Ti→Tj when Ti does an operation before Tj on same data item (involving at least one write)." },
    { subject: "dbms", q: "DDL vs DML vs DCL vs TCL?", a: "DDL: CREATE, ALTER, DROP (structure)\nDML: SELECT, INSERT, UPDATE, DELETE (data)\nDCL: GRANT, REVOKE (permissions)\nTCL: COMMIT, ROLLBACK, SAVEPOINT (transactions)\nTrick: 'Dogs Make Decisions Thoughtfully'" },

    { subject: "cyber", q: "What is the CIA Triad?", a: "Confidentiality - Only authorized can access\nIntegrity - Data not tampered\nAvailability - System accessible when needed" },
    { subject: "cyber", q: "Symmetric vs Asymmetric Cryptography", a: "Symmetric: Same key for encrypt & decrypt (AES, DES) — Fast\nAsymmetric: Public + Private key pair (RSA, ECC) — Slow but no key-sharing problem" },
    { subject: "cyber", q: "RSA Algorithm — What do you need to know?", a: "1. p,q = primes, n=p×q\n2. φ(n)=(p-1)(q-1)\n3. Choose e: gcd(e,φ(n))=1\n4. d×e≡1 mod φ(n)\n5. Encrypt: C=Mᵉ mod n\n6. Decrypt: M=Cᵈ mod n" },
    { subject: "cyber", q: "IT Act 2000 — Section 66 covers?", a: "Computer-related offences (hacking, unauthorized access, data damage)\nSection 66C = Identity Theft\nSection 66D = Cheating by impersonation" },
    { subject: "cyber", q: "What is SQL Injection?", a: "Attack where malicious SQL is inserted into input fields to manipulate database queries.\nExample: ' OR '1'='1 bypasses login\nPrevention: Parameterized queries, input validation" },
    { subject: "cyber", q: "Difference: Virus vs Worm vs Trojan", a: "Virus: Needs host file + user action to spread\nWorm: Self-replicating, spreads automatically over network\nTrojan: Disguises as legitimate software" },

    { subject: "iwt", q: "HTTP GET vs POST", a: "GET: Data in URL (visible), cached, bookmarkable, used for retrieval\nPOST: Data in body (hidden), not cached, used for submitting data" },
    { subject: "iwt", q: "CSS Box Model — order?", a: "Outside to inside: Margin → Border → Padding → Content\nTrick: 'My Big Purple Cat'" },
    { subject: "iwt", q: "Session vs Cookie", a: "Session: Server-side, more secure, no size limit, ends when browser closes\nCookie: Client-side (browser), less secure, 4KB limit, can persist\nTrick: 'Sessions=Safe=Server, Cookies=Client'" },
    { subject: "iwt", q: "What is DOM?", a: "Document Object Model: Browser's tree representation of HTML page. JavaScript uses it to dynamically access and manipulate HTML elements." },
    { subject: "iwt", q: "XML vs HTML — 3 key differences?", a: "XML: data storage | HTML: data display\nXML: custom tags | HTML: predefined tags\nXML: case-sensitive | HTML: not case-sensitive" },
    { subject: "iwt", q: "What is AJAX?", a: "Asynchronous JavaScript And XML — allows updating parts of a webpage without full page reload. Uses XMLHttpRequest or fetch() API." },

    { subject: "linux", q: "chmod 755 means?", a: "rwxr-xr-x\nOwner: 7=rwx (full)\nGroup: 5=r-x (read+execute)\nOthers: 5=r-x (read+execute)\nTrick: 4=Read, 2=Write, 1=eXecute" },
    { subject: "linux", q: "What does grep do?", a: "Global Regular Expression Print — searches for a pattern in files\ngrep 'word' file — basic search\ngrep -i 'word' file — case-insensitive\ngrep -r 'word' /dir — recursive" },
    { subject: "linux", q: "Difference between ps and top", a: "ps: Static snapshot of processes at a point in time\ntop: Real-time/live view of running processes (interactive)" },
    { subject: "linux", q: "What is a shebang line?", a: "#!/bin/bash — First line of shell script. Tells the OS which interpreter to use to run the script." },
    { subject: "linux", q: "Shell script comparison operators for numbers?", a: "-eq (equal), -ne (not equal), -gt (greater than), -lt (less than), -ge (greater or equal), -le (less or equal)" },
    { subject: "linux", q: "What does kill -9 PID do?", a: "Sends SIGKILL signal — force kills a process immediately without cleanup. The process cannot catch or ignore this signal." }
  ],

  // ---- QUIZZES ----
  quizzes: {
    toc: [
      { q: "Which of the following is true for DFA?", options: ["Each state can have multiple transitions on same input","Transition function is δ: Q × Σ → 2^Q","Exactly one transition per input per state","ε-transitions are allowed"], ans: 2, explain: "DFA is Deterministic — exactly ONE transition per state per input symbol. NFA allows multiple/no transitions." },
      { q: "Arden's Theorem gives the solution for R = Q + RP as:", options: ["R = Q*P", "R = QP*", "R = Q+P*", "R = P*Q"], ans: 1, explain: "If ε ∉ P, then R = Q + RP has unique solution R = QP* (this is Arden's Theorem)" },
      { q: "Pumping Lemma is used to:", options: ["Prove a language IS regular","Prove a language is NOT regular","Minimize a DFA","Convert NFA to DFA"], ans: 1, explain: "Pumping Lemma proves a language is NOT regular by showing the pump property is violated." },
      { q: "CNF requires all productions to be:", options: ["A → aB or A → ε","A → BC or A → a","A → aα where α is string of non-terminals","A → a or A → ε"], ans: 1, explain: "Chomsky Normal Form: every production must be A → BC (two non-terminals) or A → a (single terminal)." },
      { q: "PDA accepts language of type:", options: ["Type 0 (Unrestricted)","Type 1 (Context-Sensitive)","Type 2 (Context-Free)","Type 3 (Regular)"], ans: 2, explain: "Pushdown Automaton (PDA) recognizes Context-Free Languages (Type 2 in Chomsky Hierarchy)." },
      { q: "The Halting Problem is:", options: ["Decidable","Semi-decidable","Undecidable","NP-Complete"], ans: 2, explain: "Halting Problem is UNDECIDABLE — no Turing Machine can decide for all programs whether they halt." },
      { q: "Moore Machine output depends on:", options: ["Input only","State only","State and Input both","Neither state nor input"], ans: 1, explain: "Moore Machine output depends ONLY on the current state, not on the input symbol." },
      { q: "To minimize a DFA, which pairs are marked first?", options: ["States with same transitions","Final and non-final state pairs","States with same number of transitions","Reachable state pairs"], ans: 1, explain: "In DFA minimization, we start by marking all (final, non-final) pairs as distinguishable." }
    ],
    dbms: [
      { q: "In 3-schema architecture, which schema describes user views?", options: ["Internal Schema","Conceptual Schema","External Schema","Physical Schema"], ans: 2, explain: "External Schema (View level) describes the different user views — different users see different subsets of the data." },
      { q: "Which relational algebra operation filters columns?", options: ["σ (Select)","π (Project)","⋈ (Join)","ρ (Rename)"], ans: 1, explain: "π (Project) filters COLUMNS. σ (Select) filters ROWS. Trick: σ selects Rows, π picks cOlumns." },
      { q: "ACID property that ensures all operations succeed or none do:", options: ["Consistency","Isolation","Durability","Atomicity"], ans: 3, explain: "Atomicity — All or Nothing. Either the entire transaction succeeds or the DB is rolled back to original state." },
      { q: "2NF requires:", options: ["No transitive dependency","No partial dependency","Every determinant is candidate key","No multi-valued dependency"], ans: 1, explain: "2NF = 1NF + No PARTIAL dependency (every non-key attribute must depend on the WHOLE primary key, not just part of it)." },
      { q: "Armstrong's Axiom: If X→Y and Y→Z, then X→Z is called:", options: ["Reflexivity","Augmentation","Transitivity","Decomposition"], ans: 2, explain: "Transitivity — the third Armstrong's Axiom (RAT). If X determines Y and Y determines Z, then X determines Z." },
      { q: "A precedence graph with no cycle means the schedule is:", options: ["Not serializable","Conflict serializable","View serializable only","Deadlocked"], ans: 1, explain: "If the precedence graph (conflict graph) has NO CYCLE, the schedule is conflict serializable." },
      { q: "Which SQL command is used to remove table structure AND data permanently?", options: ["DELETE","TRUNCATE","DROP","REMOVE"], ans: 2, explain: "DROP removes the entire table (structure + data) permanently. DELETE removes data rows. TRUNCATE removes all rows but keeps structure." },
      { q: "B+ Tree differs from B-Tree because:", options: ["B+ Tree is slower","Data is stored only in leaf nodes in B+ Tree","B+ Tree allows fewer keys","B+ Tree has no linked list"], ans: 1, explain: "In B+ Tree, data pointers exist ONLY at leaf nodes (linked as a list), making range queries faster." }
    ],
    cyber: [
      { q: "CIA stands for:", options: ["Computer Internet Authority","Confidentiality, Integrity, Availability","Cyber Intelligence Agency","Central Information Architecture"], ans: 1, explain: "CIA Triad = Confidentiality (only authorized access) + Integrity (data not tampered) + Availability (system accessible)." },
      { q: "Which cryptographic algorithm is ASYMMETRIC?", options: ["AES","DES","3DES","RSA"], ans: 3, explain: "RSA is asymmetric (uses public + private key pair). AES, DES, 3DES are symmetric (same key to encrypt and decrypt)." },
      { q: "SQL Injection attack can be prevented by:", options: ["Using GET instead of POST","Parameterized queries and input validation","Increasing server bandwidth","Using longer passwords"], ans: 1, explain: "Parameterized queries (prepared statements) prevent SQL Injection by treating user input as data, not SQL code." },
      { q: "IT Act 2000 Section 66C covers:", options: ["Unauthorized computer access","Identity theft","Publishing obscene content","Breach of confidentiality"], ans: 1, explain: "Section 66C specifically covers Identity Theft — fraudulently using someone else's electronic signature or password." },
      { q: "Which malware self-replicates and spreads over network WITHOUT user action?", options: ["Virus","Trojan","Worm","Spyware"], ans: 2, explain: "Worm self-replicates and spreads automatically over networks. Virus needs host file + user action to spread." },
      { q: "MD5 produces hash output of:", options: ["64-bit","128-bit","160-bit","256-bit"], ans: 1, explain: "MD5 produces 128-bit hash output. SHA-1 = 160-bit. SHA-256 = 256-bit." },
      { q: "XSS (Cross-Site Scripting) attack involves:", options: ["Flooding server with requests","Injecting malicious scripts into web pages viewed by others","Intercepting network communication","Cracking encryption keys"], ans: 1, explain: "XSS injects malicious client-side scripts (usually JavaScript) into web pages that are then executed in victims' browsers." },
      { q: "Two-Factor Authentication uses:", options: ["Two passwords","Two of the three authentication factors","Two different browsers","Two database queries"], ans: 1, explain: "2FA/MFA uses two or more of: Something you KNOW (password) + Something you HAVE (OTP/token) + Something you ARE (biometrics)." }
    ],
    iwt: [
      { q: "HTTP GET method differs from POST in that GET:", options: ["Is more secure","Sends data in URL (visible)","Supports file uploads","Sends data in body"], ans: 1, explain: "GET sends data as URL parameters (visible in address bar). POST sends data in request body (hidden). GET is for retrieval, POST for submitting." },
      { q: "CSS Box Model order from outside to inside:", options: ["Margin → Padding → Border → Content","Border → Margin → Padding → Content","Margin → Border → Padding → Content","Content → Padding → Border → Margin"], ans: 2, explain: "Margin (outermost) → Border → Padding → Content (innermost). Trick: 'My Big Purple Cat'" },
      { q: "Which HTML5 element is used for drawing graphics?", options: ["<draw>","<canvas>","<graphic>","<svg>"], ans: 1, explain: "<canvas> element provides a drawing surface. JavaScript is used to draw on it. <svg> is for scalable vector graphics." },
      { q: "Session data in PHP is stored:", options: ["In browser cookies","In database automatically","On the server","In URL parameters"], ans: 2, explain: "Session data is stored on the SERVER (in files usually). The client only holds a session ID (in a cookie or URL)." },
      { q: "AJAX allows web pages to:", options: ["Load faster by compressing CSS","Update content without full page reload","Auto-generate HTML","Connect to database directly from browser"], ans: 1, explain: "AJAX (Asynchronous JavaScript And XML) allows updating parts of a webpage asynchronously without reloading the whole page." },
      { q: "XML is different from HTML because XML:", options: ["Uses predefined tags only","Is used for data storage with custom tags","Is not case-sensitive","Doesn't require closing tags"], ans: 1, explain: "XML uses CUSTOM tags (you define them) and is designed for DATA STORAGE/TRANSFER. HTML uses predefined tags for display." },
      { q: "CSS specificity order (highest to lowest):", options: ["Element > Class > ID > !important","!important > ID > Class > Element","Class > ID > !important > Element","ID > !important > Class > Element"], ans: 1, explain: "!important > Inline styles > ID selectors > Class selectors > Element selectors. Trick: 'Important IDs are Classy Elements'" },
      { q: "PHP function to start session management:", options: ["session_create()","start_session()","session_start()","new_session()"], ans: 2, explain: "session_start() must be called at the beginning of every PHP file that uses sessions (before any output)." }
    ],
    linux: [
      { q: "What does chmod 755 mean?", options: ["rwxrwxrwx","rw-r--r--","rwxr-xr-x","r-xr-xr-x"], ans: 2, explain: "7=rwx(4+2+1), 5=r-x(4+1), 5=r-x. So owner has full access, group and others have read+execute." },
      { q: "Which command shows running processes in real time?", options: ["ps","ls","top","jobs"], ans: 2, explain: "top shows a live/real-time view of running processes. ps gives a static snapshot." },
      { q: "To search for a pattern in a file, use:", options: ["find","locate","grep","sed"], ans: 2, explain: "grep (Global Regular Expression Print) searches for patterns in files. find searches for files by name/property." },
      { q: "sed 's/old/new/g' file — what does 'g' mean?", options: ["Go to next file","Global — replace ALL occurrences","Grep mode","Generate output"], ans: 1, explain: "In sed, 'g' flag means global — replace ALL occurrences of 'old' with 'new'. Without 'g', only first occurrence is replaced." },
      { q: "The shebang line in a shell script is:", options: ["# Comment","#!/bin/bash","//bash","/* script */"], ans: 1, explain: "#!/bin/bash — the shebang (#!) tells the OS which interpreter to use to execute the script." },
      { q: "To add execute permission for the owner only:", options: ["chmod 777 file","chmod a+x file","chmod u+x file","chmod o+x file"], ans: 2, explain: "u+x adds execute for user/owner. a+x = all, g+x = group, o+x = others." },
      { q: "Which command counts lines in a file?", options: ["count -l file","wc -l file","ls -l file","cat -n file"], ans: 1, explain: "wc -l counts lines. wc -w counts words. wc -c counts characters/bytes." },
      { q: "kill -9 sends which signal?", options: ["SIGTERM","SIGSTOP","SIGKILL","SIGHUP"], ans: 2, explain: "kill -9 sends SIGKILL — force kills the process immediately. The process cannot catch or ignore SIGKILL." }
    ]
  },

  // ---- PYQs ----
  pyqs: {
    toc: [
      { year: "2023", q: "Design a DFA that accepts all binary strings where the number is divisible by 3.", marks: 10, hint: "States represent remainder when divided by 3 (0, 1, 2). State 0 is both start and final state." },
      { year: "2023", q: "Convert the following NFA to DFA using subset construction method.", marks: 10, hint: "Create a table with subsets. Start with ε-closure of start state. Compute transitions for each subset." },
      { year: "2022", q: "Prove that L = {aⁿbⁿ | n ≥ 1} is not a regular language using the Pumping Lemma.", marks: 10, hint: "Assume regular, let p=pumping length. Choose w=aᵖbᵖ. Any split xyz has y=aᵏ, so xy²z has more a's than b's." },
      { year: "2023", q: "Convert the given CFG to Chomsky Normal Form (CNF). S → ASB | ε, A → aAS | a, B → SbS | A | bb", marks: 10, hint: "Step 1: Remove ε-productions. Step 2: Remove unit productions. Step 3: Convert to CNF form." },
      { year: "2022", q: "Design a PDA for the language L = {aⁿbⁿ | n ≥ 1}", marks: 7, hint: "Push 'a' on seeing each 'a'. Pop one 'a' for each 'b'. Accept when stack is empty after all input consumed." },
      { year: "2024", q: "Design a Turing Machine that accepts the language L = {aⁿbⁿcⁿ | n ≥ 1}", marks: 10, hint: "Mark one 'a', scan right to mark one 'b', continue right to mark one 'c'. Repeat until all matched." },
      { year: "2022", q: "Convert the given Mealy Machine to Moore Machine.", marks: 7, hint: "Split states that have different outputs on different incoming transitions. Each (state, output) pair becomes a new Moore state." },
      { year: "2024", q: "Write short notes on: (a) Post Correspondence Problem (b) Church-Turing Thesis (c) NP-Completeness", marks: 10, hint: "PCP: Undecidable domino matching. CTT: Any effectively computable function can be computed by TM. NPC: In NP and NP-Hard." }
    ],
    dbms: [
      { year: "2023", q: "Describe the 3-Schema Architecture of DBMS with a neat diagram. Explain logical and physical data independence.", marks: 10, hint: "Draw three levels. Logical independence = change conceptual without changing external. Physical = change internal without changing conceptual." },
      { year: "2023", q: "Given the relation R(A,B,C,D,E) with FDs: A→BC, CD→E, B→D, E→A. Find all candidate keys and normalize to BCNF.", marks: 10, hint: "Find closure of each attribute combination. Candidate key = attribute whose closure = all attributes." },
      { year: "2022", q: "Explain ACID properties of transactions with real-world examples.", marks: 7, hint: "Use bank transaction example. Atomicity=transfer all or nothing, Consistency=balance never negative, Isolation=concurrent transfers independent, Durability=completed transfer survives crash." },
      { year: "2024", q: "Given the following schedule, draw the precedence graph and determine if it is conflict serializable.", marks: 10, hint: "Create node for each transaction. Add edge Ti→Tj if Ti's operation conflicts with Tj's later operation on same data item. No cycle = serializable." },
      { year: "2023", q: "Write SQL queries for: (a) Find all students with CGPA > 8 (b) Count students per department (c) Find departments with avg CGPA > 7.5", marks: 10, hint: "(a) WHERE (b) GROUP BY dept, COUNT(*) (c) GROUP BY dept, HAVING AVG(cgpa)>7.5" },
      { year: "2022", q: "Explain different types of Joins in SQL with examples: Inner Join, Left Outer Join, Right Outer Join, Full Outer Join.", marks: 10, hint: "Inner: matching rows only. Left: all from left + matching from right. Right: vice versa. Full: all rows from both." },
      { year: "2024", q: "Explain Two-Phase Locking (2PL) protocol. How does it ensure conflict serializability?", marks: 7, hint: "Phase 1 (growing): only acquire. Phase 2 (shrinking): only release. Lock point = max locks. Guarantees no cycles." },
      { year: "2023", q: "Differentiate B-Tree and B+ Tree with diagrams. Why is B+ Tree preferred for database indexing?", marks: 7, hint: "B+ Tree: data only at leaves, leaves linked, enables range queries. B-Tree: data at all nodes." }
    ],
    cyber: [
      { year: "2023", q: "Explain the CIA Triad with suitable real-world examples for each component.", marks: 7, hint: "Confidentiality=encryption, Integrity=hash/checksum, Availability=load balancing/redundancy. Use specific examples for each." },
      { year: "2023", q: "Explain RSA algorithm with a small numerical example. If p=5, q=11, e=3, find the public and private keys.", marks: 10, hint: "n=55, φ(n)=40, e=3, find d: 3d≡1 mod 40, d=27. Public key=(3,55), Private key=(27,55)." },
      { year: "2022", q: "Explain the following attacks: (a) Phishing (b) SQL Injection (c) Cross-Site Scripting (XSS) (d) DDoS", marks: 10, hint: "For each: define, give example, explain how it works, state prevention." },
      { year: "2024", q: "Explain the IT Act 2000. What are the major cyber offences and their punishments?", marks: 10, hint: "Mention Sections 43, 66, 66C, 66D, 66E, 67, 72. Include penalties/imprisonment for major sections." },
      { year: "2023", q: "Differentiate Symmetric and Asymmetric cryptography with examples and use cases.", marks: 7, hint: "Table comparison: keys, speed, algorithms, use cases. Mention key distribution problem in symmetric." },
      { year: "2022", q: "What is a Digital Signature? Explain how it ensures authentication, integrity, and non-repudiation.", marks: 7, hint: "Sign with private key → verify with public key. Use hash of message. Covers all three security properties." },
      { year: "2024", q: "Explain types of Firewalls with their working principles.", marks: 7, hint: "Packet Filter: IP/port check. Stateful: connection tracking. Application Gateway: deep inspection. Circuit-level: session level." },
      { year: "2023", q: "Write short notes on: (a) Social Engineering (b) Cyber Forensics (c) Web Jacking", marks: 10, hint: "Social Eng: psychological manipulation. Forensics: identify→preserve→collect→analyze→report. Web Jacking: hijacking website control." }
    ],
    iwt: [
      { year: "2023", q: "Explain the HTTP protocol. Describe the request-response cycle with all components.", marks: 7, hint: "Cover: HTTP methods (GET/POST/PUT/DELETE), status codes (200/404/500), request/response headers, stateless nature." },
      { year: "2023", q: "Write an HTML5 program to create a registration form with validation using JavaScript.", marks: 10, hint: "Include all form elements, HTML5 validation attributes (required, type=email), and JS function checking empty fields and email format." },
      { year: "2022", q: "Explain CSS Box Model with diagram. Write CSS to demonstrate margin, border, padding and content.", marks: 7, hint: "Draw the box model. Write working CSS example showing each property. Mention collapsing margins." },
      { year: "2024", q: "Explain DOM (Document Object Model) in JavaScript with an example of dynamic page manipulation.", marks: 7, hint: "DOM = tree representation of HTML. Show getElementById, querySelector, innerHTML, style, addEventListener examples." },
      { year: "2023", q: "Write a PHP program to perform CRUD (Create, Read, Update, Delete) operations on a MySQL database.", marks: 10, hint: "Show mysqli_connect, INSERT, SELECT, UPDATE, DELETE queries with proper PHP code. Include error handling." },
      { year: "2022", q: "Differentiate XML and HTML. Explain XML with DTD and an example.", marks: 7, hint: "Table comparison first. Then show XML file + corresponding DTD (<!DOCTYPE> with <!ELEMENT> declarations)." },
      { year: "2024", q: "Explain cookies and sessions in PHP. How are they different? Give implementation examples.", marks: 10, hint: "setcookie() vs session_start()+$_SESSION[]. Comparison table. Code examples for both. Security implications." },
      { year: "2023", q: "What is AJAX? Explain how it works and write a code example using JavaScript fetch API.", marks: 7, hint: "Async data exchange without page reload. Show fetch() with .then() chain. Mention XMLHttpRequest alternative." }
    ],
    linux: [
      { year: "2023", q: "Explain Linux architecture with a neat diagram. What is the role of the Kernel?", marks: 7, hint: "Four layers: Hardware, Kernel, Shell, Applications. Kernel manages: process, memory, file system, device drivers." },
      { year: "2023", q: "Write shell scripts for: (a) Check if a number is prime (b) Print Fibonacci series up to N terms", marks: 10, hint: "Prime: loop from 2 to N/2, check divisibility. Fibonacci: use two variables a=0,b=1 and add them in a loop." },
      { year: "2022", q: "Explain file permissions in Linux. How do you change permissions using chmod?", marks: 7, hint: "rwx = 4+2+1. Explain numeric and symbolic modes. Examples: chmod 755, chmod u+x, chmod g-w." },
      { year: "2024", q: "Explain the following commands with examples: grep, sed, awk, find, sort, pipe (|)", marks: 10, hint: "For each: purpose, basic syntax, 2 examples. grep=search, sed=stream edit, awk=pattern processing, find=locate files." },
      { year: "2023", q: "Write a shell script using if-else and loops that accepts a menu (1.Add 2.Subtract 3.Multiply 4.Exit) and performs operations.", marks: 10, hint: "Use read for input, case statement for menu, arithmetic with $((a+b)), while loop for repeat." },
      { year: "2022", q: "Explain process management in Linux. What commands are used to view and control processes?", marks: 7, hint: "Process states, ps aux, top, kill/kill-9, nice/renice, background (&), fg/bg commands." },
      { year: "2024", q: "What are ACLs (Access Control Lists) in Linux? How do you set and view ACLs?", marks: 7, hint: "getfacl, setfacl -m, -x commands. Explain why ACLs extend beyond basic rwx permissions." },
      { year: "2023", q: "Explain user management in Linux. Write commands to add, modify, delete users and change passwords.", marks: 7, hint: "useradd, usermod, userdel, passwd, groups, id commands with their options and examples." }
    ]
  },

  // ---- MEMORY TRICKS ----
  tricks: [
    { subject: "toc", trick: "DFA vs NFA", mnemonic: "D = Definite (one path), N = Numerous paths", detail: "DFA has exactly one transition per input. NFA can have many or none." },
    { subject: "toc", trick: "Chomsky Hierarchy", mnemonic: "UCCR = Unrestricted → Context-Sensitive → Context-Free → Regular", detail: "Or remember: 'Universal Computers Create Regular outputs' (Type 0→1→2→3)" },
    { subject: "toc", trick: "Pumping Lemma purpose", mnemonic: "PUMP IT UP to break the language!", detail: "Pumping lemma 'pumps' (repeats) a part of the string to show it no longer belongs to the language" },
    { subject: "toc", trick: "Moore vs Mealy", mnemonic: "MoORE = MOre states, MeAly = leAss states", detail: "Moore machine needs more states because output is per state. Mealy uses fewer states (output on transition)." },
    { subject: "toc", trick: "PDA memory trick", mnemonic: "PDA = Pile of Discs Arena", detail: "PDA uses a STACK (pile) to process context-free languages, unlike finite automata." },
    { subject: "dbms", trick: "3-Schema Architecture", mnemonic: "ECI = External → Conceptual → Internal", detail: "Top to bottom: External (users see), Conceptual (logical design), Internal (physical storage)" },
    { subject: "dbms", trick: "Relational Algebra", mnemonic: "σ selects Rows, π picks cOlumns", detail: "σ (sigma) = SELECT in SQL = rows. π (pi) = PROJECT in SQL = columns" },
    { subject: "dbms", trick: "Armstrong's Axioms", mnemonic: "RAT = Reflexivity, Augmentation, Transitivity", detail: "The three basic axioms from which all other FD rules are derived" },
    { subject: "dbms", trick: "Normal Forms", mnemonic: "1=1 value | 2=Full | 3=Direct | B=Complete", detail: "1NF=atomic values, 2NF=no partial dep, 3NF=no transitive dep, BCNF=all determinants are candidate keys" },
    { subject: "dbms", trick: "ACID Properties", mnemonic: "A CD is ACID (Atomicity, Consistency, Isolation, Durability)", detail: "Think of a music CD that either plays perfectly or doesn't play at all — Atomicity!" },
    { subject: "dbms", trick: "SQL Categories", mnemonic: "Dogs Make Decisions Thoughtfully = DDL, DML, DCL, TCL", detail: "DDL=structure, DML=data, DCL=permissions, TCL=transactions" },
    { subject: "cyber", trick: "CIA Triad", mnemonic: "CIA agents: keep SECRETS (C), stay HONEST (I), ALWAYS AVAILABLE (A)", detail: "Confidentiality=secrets, Integrity=honesty, Availability=always there" },
    { subject: "cyber", trick: "Symmetric vs Asymmetric", mnemonic: "Same = Symmetric | Different = Asymmetric", detail: "Symmetric uses SAME key. Asymmetric uses DIFFERENT keys (public + private)" },
    { subject: "cyber", trick: "Common Attacks", mnemonic: "Please Stop Making Dangerous Ransomware = Phishing, SQL, MITM, DoS, Ransomware", detail: "Five major attack categories every cybersecurity student must know" },
    { subject: "cyber", trick: "IT Act Sections", mnemonic: "43=Access | 66=Crime | 67=Obscene | 72=Breach", detail: "Section 43=unauthorized access, 66=hacking offences, 67=obscene material, 72=confidentiality breach" },
    { subject: "iwt", trick: "CSS Box Model", mnemonic: "My Big Purple Cat = Margin, Border, Padding, Content", detail: "From outside to inside: Margin (empty space), Border (line), Padding (breathing room), Content (actual content)" },
    { subject: "iwt", trick: "Session vs Cookie", mnemonic: "Sessions=Safe=Server | Cookies=Client", detail: "Sessions store data on server (more secure). Cookies store data on client browser (less secure, 4KB limit)" },
    { subject: "iwt", trick: "CSS Specificity", mnemonic: "Important IDs are Classy Elements", detail: "!important > ID > Class > Element — higher specificity wins styling conflicts" },
    { subject: "iwt", trick: "HTTP Methods", mnemonic: "GET = Grab (from URL), POST = Post secretly (in body)", detail: "GET data visible in URL, cached, bookmarkable. POST hidden in body, used for sensitive data/forms" },
    { subject: "linux", trick: "chmod Numbers", mnemonic: "4=Read, 2=Write, 1=eXecute → 7=ALL (4+2+1)", detail: "755=rwxr-xr-x, 644=rw-r--r--, 777=rwxrwxrwx. Add up: r+w=6, r+x=5, r+w+x=7" },
    { subject: "linux", trick: "Linux Architecture", mnemonic: "HKSA = Hardware → Kernel → Shell → Applications", detail: "Bottom to top: Hardware is base, Kernel manages it, Shell is user interface, Applications run on top" },
    { subject: "linux", trick: "Comparison Operators", mnemonic: "EQ-NE-GT-LT-GE-LE = Equal, Not-equal, Greater, Less, ≥, ≤", detail: "In shell scripting: [ $a -eq $b ] for numbers. For strings use = and !=" },
    { subject: "linux", trick: "grep vs sed vs awk", mnemonic: "Grep=Get, Sed=Substitute, Awk=Analyze", detail: "grep: search/find patterns. sed: stream editor/replace text. awk: process columns/fields in structured data" }
  ]
};
