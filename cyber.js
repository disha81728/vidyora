// ============================================================
// RGPV CS-503(C): Cyber Security — Detailed Topic Notes
// Shivani & Textbook Edition (Units 1 to 5, Topic-by-Topic)
// ============================================================

(function () {
  if (typeof APP_DATA === 'undefined') return;
  APP_DATA.notes = APP_DATA.notes || {};

  APP_DATA.notes.cyber = [
    // ==================== UNIT 1 ====================
    {
      unit: 1,
      title: "Introduction to Cyber Crime, Spoofing, Salami & Web Jacking",
      topics: [
        {
          title: "1.1 Cyber Security, CIA Triad & Challenges of Cyber Crime",
          marks: "7–10 Marks",
          content: `### 📌 What is Cyber Crime & Cyber Security?
- **Cyber Crime:** Any unlawful act where a computer, network, or digital device is either the **tool** (e.g., phishing, online fraud), the **target** (e.g., hacking, DDoS), or **both**.
- **Cyber Security:** The practice of defending computers, servers, mobile devices, networks, and electronic data from malicious attacks using technical, administrative, and legal controls.

### 🛡️ The CIA Triad & Security Pillars
1. **Confidentiality:** Ensures sensitive data is disclosed ONLY to authorized users.
   *Example:* Encrypting student grades and banking traffic using HTTPS (TLS) and AES.
2. **Integrity:** Ensures data remains accurate, trustworthy, and **cannot be modified undetectably** in transit or storage.
   *Example:* Verifying software downloads with SHA-256 checksums and Digital Signatures.
3. **Availability:** Ensures systems, networks, and data are reliably accessible whenever authorized users need them.
   *Example:* Redundant servers, RAID storage, daily backups, and Anti-DDoS scrubbing.
4. **AAA + Non-Repudiation:** **A**uthentication (proving identity) → **A**uthorization (granting access) → **A**ccounting (audit logs) + **Non-Repudiation** (sender cannot deny sending a signed message).

### ⚠️ Challenges in Controlling Cyber Crime (Shivani Classic Question!)
1. **Anonymity & Spoofing:** Attackers hide behind VPNs, Tor, proxy chains, and spoofed IP/email headers.
2. **Borderless / Cross-Jurisdictional Nature:** An attacker in one country compromises a server in a second country affecting victims in a third — laws differ across nations.
3. **Volatile Digital Evidence:** Logs, RAM state, and IP bindings vanish quickly unless preserved immediately.
4. **Rapidly Evolving Attack Tools:** Zero-day vulnerabilities and automated botnets outpace traditional patching.
5. **Under-Reporting:** Banks and corporations often hesitate to report breaches out of reputational fear.`
        },
        {
          title: "1.2 Classifications of Cyber Crime: E-Mail Spoofing, Spamming & Internet Time Theft",
          marks: "7–10 Marks",
          content: `### 📊 Four Broad Classifications of Cyber Crime
1. **Against Individuals:** Cyberstalking, harassment, phishing, identity theft, online defamation.
2. **Against Property:** Credit card fraud, software piracy, intellectual property theft, ransomware.
3. **Against Organizations:** Network intrusion, corporate espionage, DDoS extortion, SQL injection.
4. **Against Society / Government:** Cyber terrorism, attacks on power grids/banking networks, child exploitation.

---

### 📧 1. E-Mail Spoofing
- **Definition:** Forging the email header (\`From:\` address) so a fraudulent message appears to originate from a trusted sender (such as your bank, college principal, or CEO).
- **Why Possible?** The original **SMTP (Simple Mail Transfer Protocol)** does not verify sender identity natively!
- **Example:** Receiving an urgent mail seemingly from \`registrar@rgpv.ac.in\` asking to pay exam fee via a fake UPI link.
- **Defenses:** **SPF** (lists authorized mail server IPs), **DKIM** (cryptographic signature on mail headers), **DMARC** (policy enforcing SPF+DKIM alignment).

### 📩 2. Email Spamming (Junk Mail Flooding)
- **Definition:** Sending unsolicited bulk emails simultaneously to millions of recipients for phishing, malware delivery, or scams.
- **Harm:** Wastes bandwidth/storage, spreads trojans/ransomware via attachments, and hosts phishing URLs.

### ⏱️ 3. Internet Time Theft
- **Definition:** Unauthorized usage of Internet hours or bandwidth paid for by another victim by stealing their ISP login credentials, Wi-Fi key, or broadband session.
- **Historical & Modern Examples:** Cracking a neighbor's WEP/WPA2 Wi-Fi password, using a victim's corporate VPN/ISP account without consent, or hijacking cloud compute quotas (*cryptojacking*).
- **Legal Status:** Punishable under **Section 43 & Section 66 of the IT Act, 2000**.`
        },
        {
          title: "1.3 Salami Attacks, Web Jacking, Online Frauds & Software Piracy",
          marks: "7–10 Marks (Very Frequent Shivani Topics!)",
          content: `### 🍕 1. Salami Attacks / Salami Slicing Technique
- **Definition:** A stealthy financial cybercrime in which an attacker steals **tiny, unnoticeable amounts** (like ₹0.50 or 1 paisa of interest rounding) repeatedly across millions of accounts over months or years.
- **Why Called "Salami"?** Just like slicing paper-thin slices from a salami log — nobody notices one thin slice missing, yet the thief accumulates a huge sum!
- **Classic Worked Example:** A bank programmer modifies the interest calculation script so fractions below \`₹0.01\` (e.g., \`₹124.568\` → \`0.8 paise\` truncated) are silently transferred into a dummy account. Across 5 million customer accounts daily, that generates lakhs of rupees invisibly!
- **Prevention:** Automated reconciliation audits, code review / separation of duties, and integrity checks on financial rounding logic.

---

### 🕸️ 2. Web Jacking
- **Definition:** Derived from *hijacking* — an attacker **forcefully takes control** of a legitimate website by cracking hosting/registrar credentials, exploiting CMS flaws, or poisoning DNS, and either **alters its content** (defacement) or **redirects visitors** to a malicious clone site!
- **How It Works:** Victim opens \`bank.com\` → sees a fake notice *"Website moved! Click here"* or an identical fake login page capturing credentials.
- **Prevention:** Two-Factor Authentication (2FA) on domain registrar & hosting panels, DNSSEC, HTTPS/TLS certificates, and regular security patching.

---

### 💳 3. Online Frauds & Software Piracy
- **Online Frauds:** Fake e-commerce stores, KYC/OTP vishing scams, auction fraud, lottery/job scams, and credit-card skimming.
- **Software Piracy:** Unauthorized copying, cracking, distributing, or selling copyrighted software (violates **Copyright Act** & **IT Act**):
  - *Softlifting:* Installing one single-user license on 20 office PCs.
  - *Counterfeiting:* Selling fake packaged CDs/license keys.
  - *Internet Piracy:* Uploading cracked installers/keygens on torrent/warez sites (often bundled with **Trojans/Ransomware**!).`
        }
      ]
    },

    // ==================== UNIT 2 ====================
    {
      unit: 2,
      title: "Cyber Attacks, Vulnerabilities, Cryptography & Session Hijacking",
      topics: [
        {
          title: "2.1 Network Intrusions, Password Sniffing, Identity Theft & Session Hijacking",
          marks: "7–10 Marks",
          content: `### 📌 1. Computer Network Intrusions & Password Sniffing
- **Network Intrusion:** Unauthorized access or entry into an organization's network by exploiting unpatched services, weak passwords, or open ports.
- **Password Sniffing:** Using packet capture tools (*Wireshark*, *tcpdump*) on shared/unencrypted networks (such as public Wi-Fi or HTTP) to intercept plaintext usernames and passwords (\`HTTP\`, \`Telnet\`, \`FTP\` transmit passwords unencrypted!).
  *Prevention:* Always enforce **HTTPS, SSH, SFTP** (encrypted protocols) and switch networks rather than hubs.

### 📌 2. Identity Theft & Virtual Crime
- **Identity Theft:** Fraudulently obtaining and misusing another person's personal identifiers (Aadhar, PAN, OTP, credit card, digital signature, or social login) for financial gain or impersonation (**Punishable under IT Act Sec 66C & 66D**).
- **Cyber Terrorism:** Premeditated, politically/ideologically motivated cyber attacks targeting national critical infrastructure (power grids, banking, defense, railways) to cause mass panic or disruption (**IT Act Sec 66F — up to Life Imprisonment**).
- **Cyber Crime Perception:** How society, victims, and law enforcement perceive cyber risks (often underestimated compared to physical crime because there is no visible violence, leading to weak hygiene!).

### 📌 3. Session Hijacking (Cookie / Token Theft)
HTTP is stateless, so websites assign a logged-in user a secret **Session ID** stored in a cookie (\`PHPSESSID\`).
1. **Attack:** Attacker steals the victim's valid Session ID via **XSS** (\`document.cookie\`), **Packet Sniffing** on unencrypted HTTP, or **Session Fixation** (forcing victim to log in with a known session ID).
2. **Result:** Attacker sends that stolen cookie to the server and is **instantly logged in as the victim** without ever knowing the password!
3. **Prevention:** Mark session cookies with **\`HttpOnly\`** (blocks JS/XSS access), **\`Secure\`** (HTTPS only), **\`SameSite=Strict\`**, and regenerate Session ID immediately after login!`
        },
        {
          title: "2.2 SQL Injection, Cross-Site Scripting (XSS) & Social Engineering",
          marks: "10 Marks",
          content: `### 💉 1. SQL Injection (SQLi) — Attack & Fix
Occurs when untrusted user input is concatenated directly into a database SQL query:
\`\`\`php
// VULNERABLE PHP CODE:
$query = "SELECT * FROM users WHERE username = '" . $_POST['user'] . "' AND password = '" . $_POST['pass'] . "'";
\`\`\`
- **Attack Input:** Attacker types **\`' OR '1'='1' -- \`** in username.
- **Executed SQL:** \`SELECT * FROM users WHERE username = '' OR '1'='1' -- ' AND password = ''\` → Condition \`'1'='1'\` is ALWAYS TRUE, bypassing authentication!
- **Prevention:** Use **Parameterized Prepared Statements** (\`mysqli_prepare\` / PDO) + strict input validation + least-privilege DB account!

### 🎯 2. Cross-Site Scripting (XSS)
Attacker injects malicious client-side JavaScript into a trusted website so it executes inside victims' browsers:
- **Stored (Persistent) XSS:** Malicious \`<script>\` saved inside a DB comment/profile executes for EVERY user loading that page!
- **Reflected XSS:** Script inside a crafted URL parameter echoed back immediately in search results.
- **DOM-based XSS:** Vulnerable frontend JS writes \`location.search\` directly into \`element.innerHTML\`.
- **Prevention:** HTML-encode untrusted output (\`htmlspecialchars()\`), use \`textContent\` instead of \`innerHTML\`, and enable **Content-Security-Policy (CSP)** headers.

### 🎭 3. Social Engineering Techniques
Exploits human trust/fear rather than software bugs:
- **Phishing / Spear Phishing / Whaling:** Deceptive emails/fake sites (*Spear* = targeted individual; *Whaling* = senior executives).
- **Pretexting:** Creating a fake scenario/authority role ("IT support verifying account").
- **Baiting:** Dropping malware-infected USB drives or offering fake free downloads.
- **Tailgating:** Following authorized staff through restricted doors.
- **Dumpster Diving:** Recovering sensitive printouts/passwords from trash.`
        },
        {
          title: "2.3 Cryptography Basics: Symmetric (DES/AES), Asymmetric (RSA) & Hashing",
          marks: "10 Marks (High-Scoring Numerical!)",
          content: `### 📌 Symmetric vs Asymmetric Encryption
| Feature | Symmetric Cryptography | Asymmetric (Public Key) |
|---|---|---|
| **Keys** | **Same single shared key** for encrypt & decrypt | **Two keys:** Public Key (open) + Private Key (secret) |
| **Speed** | **Very Fast** (bulk file/stream encryption) | **Slow** (large modular math) |
| **Algorithms** | **AES (128/192/256-bit), DES (56-bit), 3DES** | **RSA, ECC, Diffie-Hellman** |

- **DES vs AES:** DES uses a 64-bit block & 56-bit key across 16 Feistel rounds (now obsolete). **AES** uses a 128-bit block with 128/192/256-bit keys (10/12/14 rounds of \`SubBytes → ShiftRows → MixColumns → AddRoundKey\`).

---

### 🔢 RSA Algorithm — Complete Worked Example
**Given:** \`p = 5\`, \`q = 11\`, \`e = 3\`, Plaintext \`M = 9\`.
1. \`n = p × q = 5 × 11 = 55\`
2. \`φ(n) = (p − 1)(q − 1) = 4 × 10 = 40\`
3. Check \`gcd(e, φ(n)) = gcd(3, 40) = 1\` ✓
4. Find Private Key \`d\`: \`(d × 3) ≡ 1 (mod 40)\`. Since \`27 × 3 = 81 = 2(40) + 1\`, **\`d = 27\`**.
   - **Public Key:** \`(3, 55)\` | **Private Key:** \`(27, 55)\`
5. **Encrypt:** \`C = Mᵉ mod n = 9³ mod 55 = 729 mod 55 = 14\`
6. **Decrypt & Verify:** \`M = Cᵈ mod n = 14²⁷ mod 55 = 9\` ✓!

### 🔏 Cryptographic Hash Functions
- Fixed-length one-way digital fingerprint: **MD5** (128-bit), **SHA-1** (160-bit), **SHA-256** (256-bit).
- Used for **integrity verification**, **salted password storage**, and **Digital Signatures**.`
        }
      ]
    },

    // ==================== UNIT 3 ====================
    {
      unit: 3,
      title: "Cyber Law, IT Act 2000, Offences, Cyber IPR & Penalties",
      topics: [
        {
          title: "3.1 Cyber Crime, Criminal Justice & Objectives of IT Act 2000",
          marks: "7–10 Marks",
          content: `### 📌 Cyber Crime and Criminal Justice
Traditional criminal laws (like the Indian Penal Code — IPC 1860) were built around *physical* objects, physical presence, and paper documents. Cybercrimes challenged criminal justice because digital theft happens without touching physical property, across borders, leaving intangible electronic traces.

### 📜 The Information Technology (IT) Act, 2000 (Amended in 2008)
Enacted on **17 October 2000** (based on the UNCITRAL Model Law on E-Commerce) to provide legal infrastructure for e-commerce and punish cybercrimes in India.

**Core Objectives of the IT Act, 2000:**
1. Grant **legal recognition** to electronic transactions, emails, and e-commerce contracts.
2. Give **legal validity to Digital Signatures** (and Electronic Signatures after 2008).
3. Facilitate **e-Governance** (electronic filing of government forms, licenses, payments).
4. Establish a **Cyber Appellate Tribunal** and **Adjudicating Officers** for swift dispute resolution.
5. Define specific **cyber offences and penalties** and amend the **IPC 1860**, **Indian Evidence Act 1872**, **Bankers' Books Evidence Act**, and **RBI Act**.`
        },
        {
          title: "3.2 Key Sections & Penalties Under IT Act 2000 (Hacking, Fraud, Vandals, Privacy)",
          marks: "10 Marks (Most Repeated Unit 3 Question!)",
          content: `### 📋 Important Sections of IT Act 2000 (Shivani Exam Table)

| Section | Offence / Subject | Penalty / Punishment |
|---|---|---|
| **Sec 43** | **Unauthorized Access / Damage:** Accessing a computer without permission, downloading/copying data, introducing viruses/worms, or denying access | Civil **compensation** to affected victim |
| **Sec 43A** | **Failure to Protect Sensitive Personal Data:** Corporate negligence in maintaining reasonable security practices | Compensation to affected individuals |
| **Sec 65** | **Tampering with Computer Source Documents:** Concealing/destroying/altering source code required by law | Up to **3 yrs jail** or **₹2 lakh fine** (or both) |
| **Sec 66** | **Hacking / Computer-Related Offences:** Dishonestly/fraudulently committing any act listed in Sec 43 | Up to **3 yrs jail** or **₹5 lakh fine** (or both) |
| **Sec 66A** | *Sending offensive/annoying messages* | **Struck Down** as unconstitutional (*Shreya Singhal v. UOI, 2015*) |
| **Sec 66B** | **Dishonestly receiving stolen computer resource** or device | Up to **3 yrs jail** / **₹1 lakh fine** |
| **Sec 66C** | **Identity Theft:** Fraudulently using another's password, digital signature, or unique ID | Up to **3 yrs jail** + **₹1 lakh fine** |
| **Sec 66D** | **Cheating by Personation:** Online fraud / fake profiles / phishing scams | Up to **3 yrs jail** + **₹1 lakh fine** |
| **Sec 66E** | **Violation of Privacy:** Capturing, publishing, or transmitting images of private body parts without consent | Up to **3 yrs jail** or **₹2 lakh fine** |
| **Sec 66F** | **Cyber Terrorism:** Threatening India's unity, integrity, security, or attacking Critical Information Infrastructure | Up to **Life Imprisonment** |
| **Sec 67 / 67A** | Publishing **obscene (67)** or **sexually explicit (67A)** material electronically | **3–5 yrs (67)** / **5–7 yrs (67A)** + heavy fine |
| **Sec 67B** | **Child Pornography (CSAM):** Creating, browsing, or transmitting child sexual abuse material | **5–7 yrs jail** + **₹10 lakh fine** |
| **Sec 72** | **Breach of Confidentiality & Privacy:** Disclosing electronic records obtained under statutory powers without consent | Up to **2 yrs jail** / **₹1 lakh fine** |

### 🎯 Specific Syllabus Terms Explained
- **Teenage Web Vandals:** Young/novice hackers (*"script kiddies"*) defacing school/government websites or launching DDoS tools for thrill, fame, or revenge without grasping severe legal penalties under Sec 43/66.
- **Cyber Defamation & Email Abuse:** Publishing false, reputation-damaging statements online or sending threatening/stalking emails (**IPC Sec 499/500, 354D, 507 + IT Act**).`
        },
        {
          title: "3.3 Cyber IPR, Content-Related Cyber Crimes & Future Trends",
          marks: "7 Marks",
          content: `### 📌 Cyber Intellectual Property Rights (IPR) Issues
Intellectual Property covers intangible creations of the mind protected legally in cyberspace:
1. **Copyright Infringement:** Protects original software source code, UI designs, ebooks, music, and videos. Violated by **software piracy**, torrent sharing, and copying proprietary code.
2. **Domain Name & Trademark Disputes (Cybersquatting):** Registering a domain name matching a famous brand (e.g., \`tatacars-india.com\`) in bad faith to extort money or divert customers. Resolved via **UDRP / INDRP**.
3. **Software Patents:** Protects novel, non-obvious technical inventions and hardware-software processes (20-year protection).
4. **Hyperlinking, Deep Linking & Framing Disputes:** Embedding another website's content inside your own HTML \`<iframe>\` without permission to hijack ad revenue.

### 📌 Content-Related Cyber Crimes & Future Trends
- **Content Crimes:** Hate speech, cyberbullying, morphed/deepfake defamation, obscene content (Sec 67), and illegal gambling/narcotics marketplaces.
- **Intermediary Liability (Sec 79):** Platforms (ISPs, social networks) enjoy "Safe Harbor" immunity from user content ONLY IF they exercise due diligence and promptly take down unlawful content upon receiving official notice.
- **Future Trends:** AI-powered deepfake phishing, IoT botnets, Ransomware-as-a-Service (RaaS), Cloud misconfigurations, and **India's Digital Personal Data Protection (DPDP) Act**.`
        }
      ]
    },

    // ==================== UNIT 4 ====================
    {
      unit: 4,
      title: "Digital Evidence, Indian Evidence Act 1872, Digital Signatures & Forensics",
      topics: [
        {
          title: "4.1 Indian Evidence Act 1872, Electronic Records & Section 65B Certificate",
          marks: "10 Marks (Must-Know Unit 4 Question!)",
          content: `### 📌 Status of Electronic Records as Legal Evidence
Before 2000, Indian courts only recognized physical paper documents and handwritten signatures. The **IT Act 2000** amended the **Indian Evidence Act, 1872** (Sections 3, 17, 22A, 45A, 65A, **65B**, 67A, 73A, 85A–85C, 88A) to put electronic records (emails, WhatsApp chats, CCTV footage, server logs, ATM receipts) on equal legal footing with paper!

### 📜 Section 65A & Section 65B (Admissibility of Electronic Evidence)
Because digital files can be copied or edited invisibly, you CANNOT simply hand a raw printout or pen drive to a judge without authentication!
Under **Section 65B(1)**, any electronic printout or digital copy stored on media is deemed a **document** admissible in court **without producing the original server**, **ONLY IF** all conditions of **Section 65B(2)** & **65B(4)** are met:

**4 Mandatory Conditions under Sec 65B(2):**
1. The computer producing the output was **regularly used** to store/process info during that period by a person having lawful control over it.
2. Information of that kind was **regularly fed** into the computer in the ordinary course of activities.
3. Throughout that period, the computer was **operating properly** (or any brief glitch did not affect accuracy of the electronic record).
4. The reproduced output accurately mirrors the information fed into the computer.

**Mandatory Section 65B(4) Certificate:**
A written **Certificate** signed by the responsible person occupying an official position in relation to the device, identifying the electronic record, describing how it was produced, giving particulars of the device, and certifying compliance with Sec 65B(2)! *(Landmark Supreme Court ruling: **Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal, 2020** reaffirmed 65B(4) certificate is mandatory when original device isn't produced!).*

- **Management & Retention of Electronic Records (IT Act Sec 6 & 7):** Records satisfy legal retention rules if they remain **accessible** for future reference, retained in their original/accurate format, and store origin/destination/date-time metadata.`
        },
        {
          title: "4.2 Digital Signatures, Secure Electronic Messages & PKI",
          marks: "7–10 Marks",
          content: `### 📌 Digital Signature (IT Act Sec 2(1)(p) & Sec 3)
A **Digital Signature** authenticates an electronic record using **Asymmetric Cryptography + Cryptographic Hashing** (far stronger than a scanned image of a handwritten signature!).

#### ⚙️ How Digital Signature Works (Step-by-Step):
\`\`\`text
[ SENDER ]                                               [ RECEIVER ]
Message M ──► SHA-256 ──► Hash H1                        Receive (M, Signature S)
                            │                              ├──► SHA-256(M) ──► Hash H2
                Encrypt w/ SENDER PRIVATE KEY              └──► Decrypt S w/ SENDER PUBLIC KEY ──► Hash H1
                            ▼                                                     │
                      Signature S ───────(Sent with M)────────────────────► Compare: H1 == H2 ? ✓
\`\`\`
1. **Signing (Sender):** Computes hash \`H1 = SHA256(M)\`, encrypts \`H1\` with **Sender's Private Key** to create Signature \`S\`.
2. **Verification (Receiver):** Decrypts \`S\` using **Sender's Public Key** to recover \`H1\`, computes \`H2 = SHA256(M)\` independently, and checks \`H1 == H2\`.
3. **Three Guarantees:**
   - **Authentication:** Only holder of the private key could have created \`S\`.
   - **Integrity:** Even a 1-character edit to \`M\` changes \`H2\`, failing verification immediately.
   - **Non-Repudiation:** Sender cannot deny signing!

### 🔐 Secure Electronic Records & Digital Certificates (PKI)
- **Certifying Authorities (CAs):** Licensed by the **Controller of Certifying Authorities (CCA)** in India (e.g., eMudhra, NIC) to issue **X.509 Digital Signature Certificates (DSC)** binding a user's real identity to their Public Key.
- **Secure Electronic Record (IT Act Sec 14 & 15):** Any electronic record to which a prescribed security procedure (like hashing + digital signature + timestamp) has been applied to guarantee it was not altered since creation.`
        },
        {
          title: "4.3 Digital Forensics Process & Chain of Custody",
          marks: "7 Marks",
          content: `### 🔍 What is Cyber / Digital Forensics?
The scientific process of **identifying, preserving, recovering, analyzing, and presenting digital evidence** from computers, mobiles, and networks in a forensically sound manner acceptable to courts.

### ⚙️ Five Phases of Digital Forensics Investigation
1. **Identification:** Determine which devices, cloud accounts, and volatile sources (RAM, open network sockets) contain relevant evidence.
2. **Preservation (Golden Rule: NEVER work on original evidence!):**
   - Connect suspect drive through a **Hardware Write-Blocker** so zero bytes are altered.
   - Create a bit-for-bit forensic clone image (using \`dd\`, FTK Imager, or EnCase).
   - Compute cryptographic **SHA-256 / MD5 hash** of BOTH original and clone — identical hashes prove exact integrity!
   - Maintain a strict **Chain of Custody** log (who handled the evidence, when, where, and why).
3. **Collection:** Extract system logs, deleted files, browser histories, registry hives, and mobile backups from the clone.
4. **Analysis:** Timeline correlation, file carving, keyword indexing, and malware inspection.
5. **Presentation & Reporting:** Produce an objective forensic report with hash proofs and Sec 65B certificate.`
        }
      ]
    },

    // ==================== UNIT 5 ====================
    {
      unit: 5,
      title: "Security Tools, Malware, Proxies, DoS/DDoS, Buffer Overflow & Defenses",
      topics: [
        {
          title: "5.1 Proxy Servers, Anonymizers, Firewalls & IDS/IPS",
          marks: "7–10 Marks",
          content: `### 📌 1. Proxy Servers & Anonymizers
- **Proxy Server:** An intermediary server sitting between a client and the destination internet server:
  \`Client → Proxy Server → Target Website\`
  - **Legitimate Uses:** Caching frequently visited pages, filtering blocked/malicious URLs in colleges/offices, hiding internal LAN IP addresses, logging web usage.
  - **Attacker Misuse:** Attackers chain multiple open/compromised proxies or **Anonymizers** (e.g., **Tor Onion Routing** — bouncing traffic through 3 encrypted volunteer relays: Entry → Middle → Exit) to mask their true IP address during attacks, making attribution difficult!

---

### 📌 2. Firewalls & IDS/IPS Countermeasures
- **Firewall:** Enforces network security policy by inspecting and filtering inbound/outbound packets:
  1. *Packet Filtering Firewall:* Checks IP addresses, ports, and TCP/UDP flags (Layer 3–4, fast, stateless).
  2. *Stateful Inspection Firewall:* Tracks active connections in a state table so return traffic is dynamically verified.
  3. *Application-Level Gateway (Proxy Firewall):* Deeply inspects Layer 7 payloads (HTTP/FTP), blocking SQLi or disallowed uploads.
- **IDS (Intrusion Detection System) vs IPS (Intrusion Prevention System):**
  - **IDS:** Passive sensor — inspects copied network traffic and raises alerts on attacks (Signature-based vs Anomaly-based).
  - **IPS:** Inline active barrier — detects AND immediately **drops malicious packets** in real time.`
        },
        {
          title: "5.2 Password Cracking, Keyloggers, Spyware, Viruses, Worms, Trojans & Backdoors",
          marks: "7–10 Marks",
          content: `### 🔐 Password Cracking Techniques
1. **Dictionary Attack:** Tests millions of common words and leaked passwords (\`123456\`, \`password\`, \`rgpv@123\`).
2. **Brute-Force Attack:** Tries EVERY possible character combination systematically (defeated by long passwords + account lockout).
3. **Rainbow Table Attack:** Uses precomputed hash tables to reverse unsalted MD5/SHA hashes instantly (defeated by **Salted Hashing** using \`bcrypt\`/\`Argon2\`).
4. **Credential Stuffing:** Reusing leaked username/password pairs from one breached site onto banking/email accounts.

---

### 🦠 Malware & Rogue Programs Comparison
| Threat | How It Infects / Works | Defense |
|---|---|---|
| **Virus** | Attaches to host file/macro; spreads when user executes/opens infected file | Antivirus, disabling Office macros |
| **Worm** | Self-replicating network program exploiting OS bugs without user clicks (*WannaCry*) | OS patching, closing unused ports, firewall |
| **Trojan Horse** | Pretends to be useful/cracked software while hiding malicious payload | Install ONLY from official trusted sources |
| **Backdoor** | Secret hidden entry point bypassing normal authentication (left by developer or Trojan) | Code audits, FIM, firewall outbound blocks |
| **Keylogger** | Records every keystroke typed (hardware USB dongle OR software hook) to steal passwords | Endpoint EDR, MFA, virtual keyboards |
| **Spyware** | Secretly collects browsing, contacts, mic/camera data without consent | Anti-spyware, app permission audits |`
        },
        {
          title: "5.3 DoS, DDoS, Buffer Overflow, Wireless Attacks & Phishing Countermeasures",
          marks: "10 Marks",
          content: `### 💥 1. DoS & DDoS (Denial of Service / Distributed DoS)
- **DoS Attack:** One source machine overwhelms a target server's CPU, RAM, or network bandwidth so legitimate users cannot connect.
- **DDoS Attack:** An attacker commands a **Botnet** (thousands/millions of infected *zombie* PCs/IoT cameras) to flood a victim simultaneously — impossible to block with a single IP rule!
- **Major DDoS Variants:**
  - *TCP SYN Flood:* Attacker floods half-open \`SYN\` packets with spoofed IPs, exhausting server connection queue (*Mitigation: SYN Cookies*).
  - *ICMP / Smurf Attack:* Spoofs victim's IP and sends pings to broadcast address, multiplying reply floods.
  - *HTTP Flood (Layer 7):* Floods heavy search/login API pages pretending to be normal browsers (*Mitigation: WAF, CAPTCHA, Rate Limiting, CDN*).

---

### 🧠 2. Buffer Overflow Attack (Memory Corruption!)
Occurs in unsafe languages like **C / C++** when a program writes more bytes into a fixed-size stack buffer than allocated, overwriting adjacent local variables or the function **Return Address (EIP/RIP)**!

#### ✍️ Worked Vulnerable C Example:
\`\`\`c
void login() {
    char password[8];       // Allocates ONLY 8 bytes on stack!
    gets(password);         // DANGER: Reads unlimited input without bounds check!
}
\`\`\`
If attacker enters 40 bytes containing shellcode + a forged return address, \`login()\` jumps straight to executing the attacker's code when returning!
- **Defenses:** Use bounds-checked functions (\`fgets\`, \`strncpy\`), **Stack Canaries**, **ASLR** (Address Space Layout Randomization), and **DEP/NX** (non-executable stack).

---

### 📡 3. Wireless Attacks & Phishing Defenses
- **Wireless Threats:**
  - *WEP/WPA Cracking:* Weak static/TKIP keys cracked passively; always enforce **WPA2-AES** or **WPA3-SAE**.
  - *Evil Twin Attack:* Fake Wi-Fi hotspot named \`RGPV_Free_WiFi\` tricking students into connecting so attacker performs MITM sniffing.
  - *Deauthentication Flood:* Sending spoofed management frames kicking devices off legit AP onto the Evil Twin.
- **Anti-Phishing Countermeasures:** Verify exact HTTPS domain spelling, enable hardware/app **MFA** (OTP alone can be phished; FIDO2 keys block phishing!), deploy SPF/DKIM/DMARC, and run user awareness training.`
        }
      ]
    }
  ];
})();
