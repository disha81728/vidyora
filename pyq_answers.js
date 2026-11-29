// ============================================================
// RGPV 5th Sem — Full Model Answers for All 40 PYQs
// Attaches structured 7-mark / 10-mark model answers to APP_DATA.pyqs
// ============================================================

(function attachModelAnswers() {
  if (typeof APP_DATA === 'undefined' || !APP_DATA.pyqs) return;

  const MODEL_ANSWERS = {
    toc: [
      `1. **Concept:** States represent remainder mod 3 (\`q0 = 0\`, \`q1 = 1\`, \`q2 = 2\`).
2. **Tuple:** M = ({q0, q1, q2}, {0, 1}, δ, q0, {q0}).
3. **Transition Rule:** Reading bit \`b\` updates remainder: \`next = (2 * rem + b) % 3\`.
   - From \`q0\`: on \`0 → q0\`, on \`1 → q1\`
   - From \`q1\`: on \`0 → q2\`, on \`1 → q0\`
   - From \`q2\`: on \`0 → q1\`, on \`1 → q2\`
4. **Verification:** Test \`"110"\` (decimal 6): \`q0 --1--> q1 --1--> q0 --0--> q0\` (Accepted ✓). Test \`"101"\` (5): \`q0 --1--> q1 --0--> q2 --1--> q2\` (Rejected ✓).`,

      `1. **Subset Construction Steps:**
   - Start state of DFA = \`ε-closure(q0)\` (call it state \`A\`).
   - For each new DFA state \`S\` and each symbol \`a ∈ Σ\`, compute \`δ'(S, a) = ε-closure(∪_{q∈S} δ(q, a))\`.
   - Repeat until no new subsets appear.
2. **Final States:** Any subset containing at least one NFA final state becomes a DFA final state.
3. **Recheck Tip:** Check that the DFA has exact outgoing edges for EVERY alphabet symbol from EVERY subset state.`,

      `1. **Assumption:** Suppose \`L = {aⁿbⁿ | n ≥ 1}\` is regular with pumping length \`p\`.
2. **Choose string:** \`w = aᵖbᵖ ∈ L\` (\`|w| = 2p ≥ p\`).
3. **Split \`w = xyz\`:** By Pumping Lemma, \`|xy| ≤ p\` and \`|y| ≥ 1\`. Since first \`p\` symbols are all \`a\`'s, \`y = aᵏ\` (\`k ≥ 1\`).
4. **Pump \`i = 2\`:** \`xy²z = a^(p+k)bᵖ\`. Since \`k ≥ 1\`, count of \`a\` > count of \`b\`, so \`xy²z ∉ L\`!
5. **Conclusion:** Contradiction! Therefore \`L\` is **NOT regular**. ✓`,

      `1. **Step 1 — Remove ε-productions:** Nullable = \`{S}\`. Add new alternatives omitting \`S\` wherever \`S\` appears, then drop \`S → ε\`.
2. **Step 2 — Remove Unit Productions:** Replace \`B → A\` by \`A\`'s non-unit RHS rules (\`A → aAS | a\`).
3. **Step 3 — Remove Useless Symbols:** Keep only generating and reachable symbols from \`S\`.
4. **Step 4 — Convert to CNF:**
   - Replace terminals inside long RHS (e.g., \`a\`) with dummy non-terminals (\`X_a → a\`).
   - Break rules of length ≥ 3 (e.g., \`A → X_a A S\`) into binary rules (\`A → X_a R1\`, \`R1 → A S\`).
5. **Recheck:** Every rule is strictly \`A → BC\` or \`A → a\`.`,

      `1. **Idea:** Push \`'a'\` onto stack for every \`'a'\` read; pop \`'a'\` for every \`'b'\` read.
2. **6-Tuple:** \`M = ({q0, q1, q2}, {a, b}, {a, Z0}, δ, q0, Z0, {q2})\`.
3. **Transitions:**
   - \`δ(q0, a, Z0) = (q0, aZ0)\` and \`δ(q0, a, a) = (q0, aa)\`
   - \`δ(q0, b, a) = (q1, ε)\`
   - \`δ(q1, b, a) = (q1, ε)\`
   - \`δ(q1, ε, Z0) = (q2, Z0)\` (Accept!)
4. **Trace \`"aabb"\`:** Push a, push a → pop on b, pop on b → see \`Z0\` → accept at \`q2\`. ✓`,

      `1. **Idea:** Equal \`a\`, \`b\`, \`c\` requires marking one of each per pass (\`a → X\`, \`b → Y\`, \`c → Z\`).
2. **Algorithm:**
   - \`q0\`: Replace leftmost \`a\` with \`X\`, move Right to \`q1\`. If \`Y\` seen, verify only \`Y\` and \`Z\` remain and move to \`q_accept\`.
   - \`q1\`: Skip \`a\`s and \`Y\`s; replace first \`b\` with \`Y\`, move Right to \`q2\`.
   - \`q2\`: Skip \`b\`s and \`Z\`s; replace first \`c\` with \`Z\`, move Left (\`q3\`) back to \`X\`, then step Right to \`q0\`.
3. **Why TM needed:** Finite Automata & single-stack PDA cannot match 3 independent counts \`{aⁿbⁿcⁿ}\`.`,

      `1. **Rule:** Moore output depends ONLY on state, whereas Mealy output depends on (state + input).
2. **Conversion Steps:**
   - Inspect incoming transitions to each Mealy state \`q\`.
   - If \`q\` receives outputs \`0\` and \`1\` on different incoming edges, split \`q\` into \`q_0\` (output \`0\`) and \`q_1\` (output \`1\`).
   - Duplicate outgoing transitions of \`q\` for both \`q_0\` and \`q_1\`.
   - If initial state gets split, pick either or add a new start state outputting \`ε\` or initial output.
3. **Recheck:** Output length for an input of length \`n\` becomes \`n + 1\` in Moore (vs \`n\` in Mealy).`,

      `- **(a) Post Correspondence Problem (PCP):** Given two lists of strings A and B, find a sequence of indices i1, i2, …, ik such that A[i1]…A[ik] = B[i1]…B[ik]. Proven **undecidable** by reduction from Halting Problem.
- **(b) Church-Turing Thesis:** Any function computable by an effective mechanical algorithm can be computed by a Turing Machine.
- **(c) NP-Completeness:** A problem L is NP-Complete if (1) L ∈ NP (verifiable in polynomial time) and (2) every problem in NP reduces to L in polynomial time (NP-Hard). Examples: SAT, 3-SAT, TSP.`
    ],
    dbms: [
      `1. **Three Levels (ECI):**
   - **External Level (View):** Tailored views for different users (hides irrelevant tables).
   - **Conceptual Level (Logical):** Describes entire DB structure, entities, relationships, and constraints.
   - **Internal Level (Physical):** Describes disk storage, file organization, and B+ Tree indexes.
2. **Data Independence:**
   - **Logical:** Ability to alter Conceptual Schema (e.g., add a column) without changing External Views.
   - **Physical:** Ability to change Internal Schema (e.g., add an index or move files) without changing Conceptual Schema.`,

      `1. **Candidate Key Finding:** Compute closures:
   - \`A⁺ = {A, B, C, D, E}\` (since \`A→BC\`, \`B→D\`, \`CD→E\`). Thus \`{A}\` is a Candidate Key!
   - Since \`E→A\`, \`E⁺ = {E, A, B, C, D}\` ⇒ \`{E}\` is a Candidate Key!
   - Check \`BC\`: \`B→D\`, \`CD→E\`, \`E→A\` ⇒ \`{B, C}⁺ = {A,B,C,D,E}\` ⇒ \`{BC}\` is minimal ⇒ Candidate Key!
   - Check \`CD\`: \`CD→E→A→BC\` ⇒ \`{C, D}\` is also a Candidate Key!
2. **Normal Form Check:** Look at \`B → D\`. \`B\` is NOT a superkey, and \`D\` IS prime (part of \`{CD}\`). So \`B → D\` satisfies 3NF (RHS prime) but **violates BCNF**!
3. **BCNF Decomposition:** Split out violating FD \`B → D\`: \`R1(B, D)\` and \`R2(A, B, C, E)\`. Verify lossless join via common key \`B\`.`,

      `1. **Atomicity (All or Nothing):** Either all operations of a fund transfer (debit + credit) commit, or none take effect on crash.
2. **Consistency:** Total balance across accounts A + B remains identical before and after the transaction.
3. **Isolation:** Concurrent transactions execute without seeing each other's intermediate uncommitted states.
4. **Durability:** Once committed, transaction updates survive power failure via write-ahead logs.`,

      `1. **Precedence Graph Rules:** Draw one node per transaction \`Ti\`. Add directed edge \`Ti → Tj\` whenever \`Ti\` performs an operation before \`Tj\` on the same item X, and at least one is a Write (\`RW\`, \`WR\`, or \`WW\`).
2. **Cycle Test:**
   - If the graph is **acyclic (no cycle)** → Schedule is **Conflict Serializable**, and topological sort gives the equivalent serial order.
   - If **any cycle exists** (e.g., \`T1 → T2 → T1\`) → **NOT Conflict Serializable**.
3. **Tip:** You can test your exact schedule live in the **Answer Rechecker** tab!`,

      `\`\`\`sql
-- (a) Students with CGPA > 8
SELECT * FROM students WHERE cgpa > 8;

-- (b) Count students per department
SELECT dept, COUNT(*) AS total_students
FROM students
GROUP BY dept;

-- (c) Departments with average CGPA > 7.5
SELECT dept, AVG(cgpa) AS avg_cgpa
FROM students
GROUP BY dept
HAVING AVG(cgpa) > 7.5;
\`\`\``,

      `- **INNER JOIN:** Returns only rows with matching keys in both tables.
  \`SELECT * FROM Emp E INNER JOIN Dept D ON E.did = D.did;\`
- **LEFT OUTER JOIN:** All rows from Left table + matching rows from Right (NULL if unmatched).
- **RIGHT OUTER JOIN:** All rows from Right table + matching rows from Left (NULL if unmatched).
- **FULL OUTER JOIN:** Combines Left and Right outer joins — keeps all rows from both tables.`,

      `1. **Two Phases:**
   - **Growing Phase:** Transaction may acquire locks (\`S\` shared or \`X\` exclusive) but **cannot release** any lock.
   - **Shrinking Phase:** Transaction may release locks but **cannot acquire** any new lock.
2. **Why Serializable:** The moment a transaction holds all needed locks (its **lock point**) defines a strict serialization order, guaranteeing an acyclic precedence graph.
3. **Variants:** Strict 2PL holds exclusive locks until \`COMMIT/ABORT\` to avoid cascading rollbacks.`,

      `| Feature | B-Tree | B+ Tree |
|---|---|---|
| Data Pointers | Stored in internal + leaf nodes | Stored ONLY in leaf nodes |
| Leaf Linking | Leaves not linked | Leaves linked as sorted doubly-linked list |
| Search Speed | Can finish early at internal node | Always reaches leaf (uniform depth) |
| Range Queries | Slow (requires tree traversal) | **Very Fast** (scan linked leaves) |
**Why preferred:** Higher fanout in internal nodes (more keys per disk block) and fast sequential range scans.`
    ],
    cyber: [
      `1. **Confidentiality:** Ensures data is readable only by authorized parties. *Mechanism:* AES/RSA encryption, access control. *Example:* HTTPS banking login.
2. **Integrity:** Ensures data is accurate and not altered in transit or storage. *Mechanism:* SHA-256 hash, Digital Signatures. *Example:* Verifying software checksums.
3. **Availability:** Ensures systems and data remain accessible to authorized users when needed. *Mechanism:* Redundant servers, backups, DDoS protection.`,

      `1. \`n = p × q = 5 × 11 = 55\`
2. \`φ(n) = (p - 1)(q - 1) = 4 × 10 = 40\`
3. Public exponent \`e = 3\`. Check \`gcd(3, 40) = 1\` ✓.
4. Find private \`d\`: \`3 × d ≡ 1 (mod 40)\`. Testing \`d = 27\`: \`3 × 27 = 81 = 2×40 + 1 ≡ 1 (mod 40)\` ✓.
5. **Public Key:** \`(e, n) = (3, 55)\` | **Private Key:** \`(d, n) = (27, 55)\`.
6. **Verify (e.g. M=9):** \`C = 9³ mod 55 = 729 mod 55 = 14\`. Decrypt: \`14²⁷ mod 55 = 9\` ✓.`,

      `- **(a) Phishing:** Deceptive emails/fake login sites tricking users into revealing credentials. *Defense:* Domain verification, MFA.
- **(b) SQL Injection:** Injecting SQL syntax like \`' OR '1'='1\` into form inputs to alter queries. *Defense:* Parameterized prepared statements.
- **(c) XSS (Cross-Site Scripting):** Injecting malicious JavaScript into web pages viewed by other users. *Defense:* Input sanitization & output HTML encoding.
- **(d) DDoS:** Distributed bots flooding target servers to exhaust bandwidth/CPU. *Defense:* Rate limiting, CDN/WAF filtering.`,

      `The **Information Technology Act, 2000** (amended 2008) provides India's legal framework for e-commerce, electronic records, and cybercrime:
- **Sec 43:** Unauthorized access, data theft, or virus introduction (civil compensation).
- **Sec 66:** Computer-related offences committed dishonestly/fraudulently (up to 3 yrs jail / ₹5 lakh fine).
- **Sec 66C:** Identity theft (fraudulent use of password/digital signature).
- **Sec 66D:** Cheating by personation using computer resource.
- **Sec 66E:** Violation of privacy (capturing/publishing private images).
- **Sec 67 / 67A:** Publishing obscene or sexually explicit electronic material.
- **Sec 72:** Breach of confidentiality and privacy.`,

      `| Parameter | Symmetric | Asymmetric |
|---|---|---|
| Keys Used | Single shared secret key | Public key + Private key pair |
| Speed | Very fast (bulk data) | Slower (math intensive) |
| Key Distribution | Hard (needs secure channel) | Easy (public key shared openly) |
| Examples | AES, DES, 3DES | RSA, ECC, Diffie-Hellman |`,

      `1. **Process:** Sender hashes message (\`H = SHA256(M)\`), encrypts hash using Sender's **Private Key** to form the signature.
2. **Verification:** Receiver decrypts signature with Sender's **Public Key** and compares with freshly computed \`SHA256(M)\`.
3. **Guarantees:**
   - **Authentication:** Only sender holds the private key.
   - **Integrity:** Any modification changes the hash mismatch.
   - **Non-repudiation:** Sender cannot deny signing with their private key.`,

      `1. **Packet-Filtering Firewall:** Inspects packet headers (Src/Dst IP, Port, Protocol) at Network/Transport layer using ACL rules. Fast but stateless.
2. **Stateful Inspection Firewall:** Tracks active TCP/UDP connection states in a state table; allows return traffic automatically.
3. **Application-Level Gateway (Proxy):** Acts as intermediary, inspects full application payload (HTTP/FTP), blocks SQLi/malware.
4. **Circuit-Level Gateway:** Validates TCP handshake at Session layer without inspecting payload.`,

      `- **(a) Social Engineering:** Manipulating human psychology rather than software flaws (Phishing, Pretexting, Baiting, Tailgating, Dumpster Diving).
- **(b) Cyber Forensics:** Scientific preservation and analysis of digital evidence in 5 steps: Identification → Preservation (disk imaging/hashing) → Collection → Analysis → Reporting (Sec 65B).
- **(c) Web Jacking:** Attacker forcefully hijacks DNS/control of a legitimate website, redirects users to a fake site, or replaces site content.`
    ],
    iwt: [
      `1. **HTTP:** Stateless application-layer protocol (port 80; HTTPS uses TLS on port 443).
2. **Request-Response Cycle:**
   - Client opens TCP connection and sends **HTTP Request** (Method + URL + Headers + Optional Body).
   - Server processes request and sends **HTTP Response** (Status Line like \`200 OK\`, Headers, Body/HTML).
3. **Methods:** \`GET\` (fetch, params in URL), \`POST\` (submit, params in body), \`PUT\` (update), \`DELETE\` (remove).
4. **Status Codes:** 2xx Success (200), 3xx Redirect (301), 4xx Client Error (404), 5xx Server Error (500).`,

      `\`\`\`html
<form onsubmit="return validateForm()">
  <input type="text" id="uname" required placeholder="Username">
  <input type="email" id="uemail" required placeholder="Email">
  <input type="password" id="upass" minlength="6" required>
  <button type="submit">Register</button>
</form>
<script>
function validateForm() {
  const name = document.getElementById('uname').value.trim();
  const email = document.getElementById('uemail').value.trim();
  if (name.length < 3 || !email.includes('@')) {
    alert('Invalid details!');
    return false;
  }
  return true;
}
</script>
\`\`\``,

      `1. **Box Model Layers (Outside → Inside):** **Margin** (outer gap) → **Border** → **Padding** (inner space) → **Content**.
2. **Example CSS:**
   \`div { width: 200px; padding: 20px; border: 5px solid #6C63FF; margin: 15px; }\`
3. **Total Width:** Under \`content-box\`, rendered width = \`200 + 2(20) + 2(5) = 250px\`. Using \`box-sizing: border-box\` keeps width fixed at \`200px\`.`,

      `1. **DOM:** Tree-structured object representation of an HTML document created by the browser where every tag, attribute, and text is a node.
2. **Common Methods:**
   - \`document.getElementById('title').textContent = 'Updated!';\`
   - \`document.querySelector('.box').style.background = '#6C63FF';\`
   - \`btn.addEventListener('click', () => alert('Clicked'));\``,

      `\`\`\`php
<?php
$conn = mysqli_connect("localhost", "root", "", "rgpv_db");
if (!$conn) die("Connection failed: " . mysqli_connect_error());

// CREATE
mysqli_query($conn, "INSERT INTO student(name, sem) VALUES('Disha', 5)");
// READ
$res = mysqli_query($conn, "SELECT * FROM student");
while ($row = mysqli_fetch_assoc($res)) echo $row['name'];
// UPDATE
mysqli_query($conn, "UPDATE student SET sem=6 WHERE name='Disha'");
// DELETE
mysqli_query($conn, "DELETE FROM student WHERE name='Disha'");
?>
\`\`\``,

      `| Feature | XML | HTML |
|---|---|---|
| Purpose | Data storage & transport | Data presentation |
| Tags | User-defined custom tags | Predefined fixed tags |
| Case Sensitivity | Strictly case-sensitive | Case-insensitive |
| Closing Tags | Mandatory | Optional for some |
**DTD Example:**
\`<!DOCTYPE student [ <!ELEMENT student (name, sem)> <!ELEMENT name (#PCDATA)> <!ELEMENT sem (#PCDATA)> ]>\``,

      `| Feature | Cookie | Session |
|---|---|---|
| Location | Client browser | Web server |
| Max Size | 4 KB | Unlimited (server RAM/disk) |
| Security | Lower (client editable) | High (only PHPSESSID on client) |
**PHP Code:**
- Cookie: \`setcookie("user", "Disha", time() + 3600);\`
- Session: \`session_start(); $_SESSION["user"] = "Disha";\``,

      `1. **AJAX (Asynchronous JavaScript and XML):** Updates web page sections asynchronously in the background without reloading the full page.
2. **Working:** Browser sends async HTTP request via \`fetch()\` or \`XMLHttpRequest\` → Server returns JSON/XML → JS updates DOM.
3. **Code:**
   \`fetch('/api/students.json').then(r => r.json()).then(data => { document.getElementById('out').innerText = data.name; });\``
    ],
    linux: [
      `1. **4 Layers (Bottom → Top: HKSA):**
   - **Hardware:** CPU, RAM, Disk, Network devices.
   - **Kernel:** Core OS managing Process scheduling, Memory management, File Systems, and Device Drivers.
   - **Shell:** Command-line interpreter (\`bash\`, \`sh\`, \`zsh\`) translating user commands into kernel system calls.
   - **Applications:** Compilers, utilities, browsers.`,

      `\`\`\`bash
# (a) Prime Number Check
#!/bin/bash
read -p "Enter N: " N
FLAG=0
for ((i=2; i<=N/2; i++)); do
  if [ $((N%i)) -eq 0 ]; then FLAG=1; break; fi
done
[ $FLAG -eq 0 ] && [ $N -gt 1 ] && echo "Prime" || echo "Not Prime"

# (b) Fibonacci Series
read -p "Terms: " N
A=0; B=1
echo -n "$A $B "
for ((i=3; i<=N; i++)); do
  C=$((A+B)); echo -n "$C "; A=$B; B=$C
done
\`\`\``,

      `1. **Three Permission Groups:** User/Owner (\`u\`), Group (\`g\`), Others (\`o\`).
2. **Bits:** Read \`r = 4\`, Write \`w = 2\`, Execute \`x = 1\`.
3. **Numeric Mode:** \`chmod 755 script.sh\` → \`rwxr-xr-x\` (owner=7=rwx, group=5=r-x, others=5=r-x).
4. **Symbolic Mode:** \`chmod u+x file\` (add exec for user), \`chmod g-w file\` (remove write from group).`,

      `- \`grep "CSE" file.txt\`: Searches pattern lines (\`-i\` ignore case, \`-r\` recursive).
- \`sed 's/old/new/g' file.txt\`: Stream editor — globally replaces \`old\` with \`new\`.
- \`awk '{print $1, $3}' file.txt\`: Processes structured columns (prints 1st & 3rd column).
- \`find /home -name "*.sh"\`: Locates files matching criteria.
- \`sort -n file.txt\`: Sorts lines numerically.
- **Pipe (\`|\`):** Sends stdout of left command as stdin to right command, e.g., \`cat file | grep CSE | wc -l\`.`,

      `\`\`\`bash
#!/bin/bash
while true; do
  echo "1.Add  2.Sub  3.Mul  4.Exit"
  read CH
  [ "$CH" -eq 4 ] && break
  read -p "Enter two numbers: " A B
  case $CH in
    1) echo "Sum = $((A+B))" ;;
    2) echo "Diff = $((A-B))" ;;
    3) echo "Prod = $((A*B))" ;;
    *) echo "Invalid choice" ;;
  esac
done
\`\`\``,

      `1. **Process States:** Running, Waiting/Sleeping, Stopped, Zombie.
2. **Viewing Commands:** \`ps aux\` (static snapshot), \`top\` (real-time monitor), \`pgrep name\` (find PID).
3. **Control Commands:** \`kill PID\` (SIGTERM graceful), \`kill -9 PID\` (SIGKILL force kill), \`nice -n 10 cmd\` (set priority), \`&\` (run in background), \`fg\`/\`bg\`.`,

      `1. **ACL (Access Control List):** Extends basic owner/group/other permissions to grant specific rights to individual users or groups.
2. **Commands:**
   - \`getfacl file.txt\` — View existing ACL entries.
   - \`setfacl -m u:rahul:rw file.txt\` — Grant user \`rahul\` read/write access.
   - \`setfacl -x u:rahul file.txt\` — Remove \`rahul\`'s ACL entry.`,

      `- \`sudo useradd -m john\`: Create new user \`john\` with home directory.
- \`sudo passwd john\`: Set or change password for \`john\`.
- \`sudo usermod -aG sudo john\`: Add \`john\` to secondary group \`sudo\`.
- \`sudo userdel -r john\`: Delete user and remove home directory.
- \`id john\` / \`groups john\`: Inspect UID, GID, and groups.`
    ]
  };

  Object.keys(MODEL_ANSWERS).forEach(subj => {
    const list = APP_DATA.pyqs[subj];
    const answers = MODEL_ANSWERS[subj];
    if (!list || !answers) return;
    list.forEach((item, idx) => {
      if (answers[idx]) item.modelAnswer = answers[idx];
    });
  });
})();
