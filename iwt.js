// ============================================================
// RGPV CS-504(A): Internet & Web Technology (IWT) — Detailed Notes
// Shivani & Textbook Edition (Units 1 to 5, Topic-by-Topic)
// ============================================================

(function () {
  if (typeof APP_DATA === 'undefined') return;
  APP_DATA.notes = APP_DATA.notes || {};

  APP_DATA.notes.iwt = [
    // ==================== UNIT 1 ====================
    {
      unit: 1,
      title: "WWW, HTTP Protocol, Web 2.0 & Web Design Concepts",
      topics: [
        {
          title: "1.1 Internet vs WWW, Web Browsers, Web Servers & HTTP Request-Response",
          marks: "7–10 Marks",
          content: `### 🌐 Internet vs World Wide Web (WWW)
- **Internet:** Global network of interconnected hardware (routers, fiber cables, servers) communicating via **TCP/IP**. (The *highway*).
- **WWW (World Wide Web):** Collection of interlinked hypertext web pages, media, and web apps accessed over the Internet via **HTTP/HTTPS**. (The *vehicles/content* traveling on the highway!).
- **Web Browser:** Client application (Chrome, Firefox, Edge, Safari) that sends HTTP requests and parses HTML/CSS/JS via its Rendering Engine (Blink/Gecko/WebKit) + JS Engine (V8/SpiderMonkey).
- **Web Server:** Software/hardware (Apache HTTP Server, Nginx, IIS, Node.js) listening on Port **80 (HTTP)** or **443 (HTTPS)** that serves static files or delegates to backend scripts (PHP/Python).

---

### 🔄 HTTP Protocol (Request-Response Cycle)
**HTTP (HyperText Transfer Protocol)** is a **stateless** application-layer client-server protocol.
1. **DNS Resolution:** Browser resolves \`rgpv.ac.in\` → IP address.
2. **TCP Connection (+ TLS for HTTPS):** Opens socket to port 80/443.
3. **HTTP Request Sent by Browser:**
\`\`\`http
GET /results/fifth-sem.html HTTP/1.1
Host: rgpv.ac.in
User-Agent: Mozilla/5.0
Accept: text/html
\`\`\`
4. **HTTP Response Returned by Server:**
\`\`\`http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 4520

<!DOCTYPE html><html>...</html>
\`\`\`

### 📊 HTTP Methods & Status Codes
- **GET vs POST:** \`GET\` fetches data with parameters visible in URL (\`?id=5\`, max ~2–8 KB, cacheable); \`POST\` sends form/file data secretly inside the Request Body (unlimited size, non-cacheable).
- **Other Methods:** \`PUT\` (full replace), \`PATCH\` (partial update), \`DELETE\` (delete), \`HEAD\` (headers only).
- **Status Codes:** \`200 OK\`, \`201 Created\`, \`301 Moved Permanently\`, \`400 Bad Request\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`, \`500 Internal Server Error\`.`
        },
        {
          title: "1.2 Web 2.0 Features & Web Design Issues (Compatibility, Bandwidth, Cache, Resolution)",
          marks: "7–10 Marks (Classic Unit 1 Shivani Question!)",
          content: `### 🚀 Features of Web 2.0
**Web 2.0** shifted the web from static read-only brochures (Web 1.0) into interactive, collaborative platforms:
1. **User-Generated Content (UGC):** Users create/share videos, blogs, wikis, and code (YouTube, Wikipedia, GitHub).
2. **Rich Asynchronous UX (AJAX):** Pages update dynamically without reloading (Gmail, Google Maps).
3. **Social Networking & Tagging (Folksonomy):** Community sharing, likes, hashtags, comments.
4. **Web APIs & SaaS:** Software runs directly inside browsers exposing JSON/REST APIs.

---

### ⚠️ Major Web Design Issues (Explain Each Clearly in Exams!)
1. **Browser Compatibility:** Chrome, Firefox, and Safari differ subtly in CSS/JS rendering. *Solution:* Use standard HTML5, CSS resets, Flexbox/Grid, and test across browsers.
2. **Bandwidth & Download Speed:** Uncompressed images/videos waste mobile data and slow first paint. *Solution:* Compress images (WebP/AVIF), minify CSS/JS, enable Gzip/Brotli, use lazy loading.
3. **Caching Issues:** Caching speeds up repeat loads, but aggressive browser caches can serve outdated CSS/JS after updates. *Solution:* Set \`Cache-Control\` headers and filename hashing (\`app.v2.js\`).
4. **Display Resolution & Device Diversity:** Sites must adapt cleanly from 360px phones to 2560px monitors. *Solution:* Responsive design with \`viewport\` meta tag, fluid \`%\`/grid units, and \`@media\` queries.
5. **Accessibility & Navigation:** Clear menus, \`alt\` attributes for screen readers, high contrast.`
        },
        {
          title: "1.3 Website Planning, Layout, User-Centric Design, Sitemaps & Publishing",
          marks: "7 Marks",
          content: `### 🗺️ Steps in Planning, Designing & Publishing a Website
1. **Goal & Audience Analysis:** Define website purpose (e-learning, e-commerce) and target user devices.
2. **Information Architecture & Sitemap:** Map out page hierarchy:
   - *Visual HTML Sitemap:* Helps users navigate links cleanly.
   - *XML Sitemap (\`sitemap.xml\`):* Lists URLs for Google/Bing search engine crawlers.
3. **Wireframing & Page Layout:** Design visual grid (Header + Navigation Bar + Main Content + Sidebar + Footer), keeping **F-pattern** reading flow and visual hierarchy.
4. **User-Centric Design (UCD) Principles:** Consistent navigation, readable typography, minimal clicks (3-click rule), clear error feedback, fast load time.
5. **Development & Testing:** Code HTML5/CSS3/JS + backend, validate links (zero 404s), test responsiveness & forms.
6. **Publishing & Hosting:** Register domain name → Configure DNS → Upload files via FTP/Git to Web Host (Apache/Nginx/Netlify) → Enable HTTPS SSL.`
        }
      ]
    },

    // ==================== UNIT 2 ====================
    {
      unit: 2,
      title: "HTML, XHTML, Frames, Meta Tags, Entities & HTML5 Features",
      topics: [
        {
          title: "2.1 HTML Basics: Lists, Tables, Hyperlinks, Images & Frames/Framesets",
          marks: "7–10 Marks",
          content: `### 📌 Lists, Links & Images
\`\`\`html
<!-- Ordered, Unordered & Definition Lists -->
<ol type="A"><li>TOC</li><li>DBMS</li></ol>
<ul type="square"><li>Cyber</li><li>Linux</li></ul>
<dl><dt>HTML</dt><dd>HyperText Markup Language</dd></dl>

<!-- Hyperlink & Image -->
<a href="https://rgpv.ac.in" target="_blank">Visit RGPV</a>
<img src="campus.jpg" alt="RGPV Campus" width="300" height="180">
\`\`\`

### 📊 Worked HTML Table (\`rowspan\` & \`colspan\`)
\`\`\`html
<table border="1" cellspacing="0" cellpadding="8">
  <caption><strong>5th Semester Time Table</strong></caption>
  <tr><th colspan="3">Monday Schedule</th></tr>
  <tr><th>Time</th><th>Subject</th><th>Room</th></tr>
  <tr><td>10:00 AM</td><td>TOC (CS-501)</td><td rowspan="2">Lab 2</td></tr>
  <tr><td>11:00 AM</td><td>DBMS (CS-502)</td></tr>
</table>
\`\`\`

### 🖼️ Dividing Window Using Frames & Framesets (Classic RGPV PYQ!)
*(Note: Deprecated in HTML5 in favor of \`<iframe>\` and CSS Grid/Flexbox, but frequently asked in RGPV HTML exams!)*
\`\`\`html
<!DOCTYPE html>
<html>
<frameset rows="20%, 80%">
  <frame src="header.html" name="topFrame" noresize>
  <frameset cols="25%, 75%">
    <frame src="menu.html" name="leftMenu">
    <frame src="home.html" name="mainContent">
  </frameset>
  <noframes><body>Your browser does not support frames.</body></noframes>
</frameset>
</html>
\`\`\``
        },
        {
          title: "2.2 HTML Forms, XHTML, Meta Tags & Character Entities",
          marks: "7–10 Marks",
          content: `### 📝 Complete HTML Registration Form Example
\`\`\`html
<form action="submit.php" method="POST">
  Name: <input type="text" name="fullname" required placeholder="Enter name"><br>
  Email: <input type="email" name="email" required><br>
  Password: <input type="password" name="pwd" minlength="6" required><br>
  Gender:
  <input type="radio" name="gen" value="F" checked> Female
  <input type="radio" name="gen" value="M"> Male<br>
  Skills:
  <input type="checkbox" name="skill" value="SQL"> SQL
  <input type="checkbox" name="skill" value="Linux"> Linux<br>
  Semester:
  <select name="sem"><option value="5">5th Sem</option><option value="6">6th Sem</option></select><br>
  <input type="submit" value="Register"> <input type="reset" value="Clear">
</form>
\`\`\`

### 🔍 HTML vs XHTML, Meta Tags & Character Entities
- **HTML vs XHTML:** HTML allows uppercase tags, omitted closing tags (\`<br>\`, \`<p>\`), and unquoted attributes. **XHTML** enforces strict XML syntax: lowercase tags only, every tag closed (\`<br />\`), strict nesting, quoted attributes, mandatory root \`<html>\` with \`xmlns\`.
- **Meta Tags (Placed inside \`<head>\` — invisible metadata for browser/SEO):**
  - \`<meta charset="UTF-8">\` (character encoding)
  - \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\` (mobile scaling)
  - \`<meta name="description" content="RGPV 5th Sem Notes">\` (search snippet)
  - \`<meta name="keywords" content="TOC, DBMS, IWT">\`
- **Character Entities:** Escape reserved or special characters:
  \`&lt;\` (\`<\`), \`&gt;\` (\`>\`), \`&amp;\` (\`&\`), \`&quot;\` (\`"\`), \`&nbsp;\` (non-breaking space), \`&copy;\` (\`©\`).`
        },
        {
          title: "2.3 HTML5 Overview, Semantic Elements, Multimedia, Canvas & Storage",
          marks: "7–10 Marks",
          content: `### 🌟 Key Features Introduced in HTML5
1. **Simple Doctype:** \`<!DOCTYPE html>\` (replaces complex HTML4/XHTML DTD URLs).
2. **Semantic Elements:** Meaningful layout tags replacing generic \`<div>\` soup:
   - \`<header>\` (banner/logo), \`<nav>\` (links), \`<main>\` (primary content), \`<section>\`, \`<article>\` (independent post), \`<aside>\` (sidebar), \`<footer>\`.
3. **Native Multimedia (Zero Flash/Plugins):**
   \`\`\`html
   <audio controls><source src="notes.mp3" type="audio/mpeg"></audio>
   <video width="360" controls poster="thumb.jpg">
     <source src="lecture.mp4" type="video/mp4">
   </video>
   \`\`\`
4. **2D Graphics via \`<canvas>\` & \`<svg>\`:**
   \`\`\`html
   <canvas id="c" width="220" height="100"></canvas>
   <script>
     const ctx = document.getElementById('c').getContext('2d');
     ctx.fillStyle = '#6C63FF';
     ctx.fillRect(10, 10, 100, 60);
   </script>
   \`\`\`
5. **New Form Input Types & Attributes:** \`email\`, \`date\`, \`time\`, \`number\`, \`range\`, \`color\`, \`required\`, \`placeholder\`, \`pattern\`.
6. **Client-Side Web Storage:** \`localStorage\` (persists across sessions, ~5–10 MB) vs \`sessionStorage\` (per tab) — vastly better than 4 KB cookies!
7. **Browser Architecture:** User Interface → Browser Engine → Rendering Engine (parses HTML into **DOM Tree** + CSS into **CSSOM** → Render Tree → Layout → Paint) + Networking + JS Interpreter + Data Persistence.`
        }
      ]
    },

    // ==================== UNIT 3 ====================
    {
      unit: 3,
      title: "CSS3 (Box Model, Positioning, Layouts) & JavaScript (DOM, Validation)",
      topics: [
        {
          title: "3.1 CSS Syntax, Types (Inline/Internal/External) & Selectors",
          marks: "7–10 Marks",
          content: `### 🎨 Need for CSS (Cascading Style Sheets)
Separates **Content/Structure (HTML)** from **Presentation/Styling (CSS)** — enabling consistent site-wide styling from a single \`.css\` file, faster page caching, and responsive mobile layouts.

### 📌 Three Types of CSS (With Precedence Order)
1. **Inline CSS (Highest priority, avoid for bulk styling):**
   \`<h1 style="color: #6C63FF; font-size: 24px;">RGPV</h1>\`
2. **Internal (Embedded) CSS (Inside \`<head>\` for single page):**
   \`<style> body { background-color: #f4f6ff; } </style>\`
3. **External CSS (Best Practice — shared across entire site):**
   \`<link rel="stylesheet" href="css/style.css">\`

### 🎯 CSS Selectors & Specificity
- **Universal:** \`* { box-sizing: border-box; }\`
- **Element / Type:** \`p { line-height: 1.6; }\`
- **Class (reusable):** \`.btn { padding: 10px; }\`
- **ID (unique):** \`#header { background: navy; }\`
- **Descendant vs Child:** \`div p\` (any \`p\` inside \`div\`) vs \`div > p\` (direct child only)
- **Pseudo-class / Pseudo-element:** \`a:hover { color: red; }\`, \`p::first-line { font-weight: bold; }\`
- **Specificity Rule:** \`!important > Inline (1000) > ID (100) > Class/Attr/Pseudo (10) > Element (1)\`.`
        },
        {
          title: "3.2 CSS Box Model, Positioning, Flexbox, Grid & Media Queries",
          marks: "10 Marks",
          content: `### 📦 CSS Box Model (Outside → Inside: Margin → Border → Padding → Content)
Every HTML element renders as a rectangular box:
\`\`\`css
.box {
  width: 220px;           /* Content width */
  padding: 15px;          /* Space between content & border */
  border: 5px solid #6C63FF;
  margin: 20px;           /* Outer space separating neighboring elements */
}
/* Rendered visible width (default content-box) = 220 + 2(15) + 2(5) = 260px */
/* With box-sizing: border-box; total width remains 220px! */
\`\`\`

### 📍 CSS Positioning Properties
1. **\`static\` (Default):** Flows normally in document order (\`top/left\` ignored).
2. **\`relative\`:** Offset relative to its own normal position without leaving gaps for others.
3. **\`absolute\`:** Removed from normal flow; positioned relative to nearest non-static ancestor.
4. **\`fixed\`:** Pinned to the browser viewport (stays visible while scrolling, e.g., floating help button).
5. **\`sticky\`:** Scrolls normally until hitting threshold (\`top: 0\`), then sticks like \`fixed\`.

### 📐 CSS3 Modern Layouts & Responsive Design
\`\`\`css
/* Flexbox (1D row or column alignment) */
.nav { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }

/* CSS Grid (2D rows + columns) */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

/* Responsive Media Query */
@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}
\`\`\``
        },
        {
          title: "3.3 JavaScript Fundamentals, DOM Manipulation & Form Validation",
          marks: "10 Marks (Guaranteed Coding Question!)",
          content: `### ⚡ JavaScript Core & DOM (Document Object Model)
JavaScript makes web pages interactive in the browser. When HTML loads, the browser builds the **DOM Tree** (an object hierarchy where \`document\` is root, and every tag/attribute/text is a node).

**Common DOM Operations:**
\`\`\`javascript
// 1. Selecting elements
const el = document.getElementById('status');
const cards = document.querySelectorAll('.card');

// 2. Updating content & CSS styles
el.textContent = 'Form Submitted!';
el.style.color = '#43C6AC';
el.classList.add('highlight');

// 3. Creating & adding new elements
const item = document.createElement('li');
item.textContent = 'Study Unit 3';
document.getElementById('list').appendChild(item);

// 4. Event Handling
document.getElementById('myBtn').addEventListener('click', () => {
  alert('Button Clicked!');
});
\`\`\`

---

### ✍️ Complete Worked Example: Client-Side Form Validation in JavaScript (RGPV PYQ!)
\`\`\`html
<form onsubmit="return validateStudentForm()">
  Name: <input type="text" id="sname"><br>
  Email: <input type="text" id="semail"><br>
  Password: <input type="password" id="spass"><br>
  Confirm: <input type="password" id="scpass"><br>
  <button type="submit">Register</button>
</form>

<script>
function validateStudentForm() {
  const name = document.getElementById('sname').value.trim();
  const email = document.getElementById('semail').value.trim();
  const pass = document.getElementById('spass').value;
  const cpass = document.getElementById('scpass').value;

  if (name === '') { alert('Name cannot be empty!'); return false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Invalid email format!'); return false; }
  if (pass.length < 6) { alert('Password must be >= 6 characters!'); return false; }
  if (pass !== cpass) { alert('Passwords do not match!'); return false; }
  return true; // Allows form submission!
}
</script>
\`\`\``
        }
      ]
    },

    // ==================== UNIT 4 ====================
    {
      unit: 4,
      title: "XML, DTD, XML Schema, XPath, XSLT & AJAX",
      topics: [
        {
          title: "4.1 XML Structure, XML vs HTML, Namespaces & Well-Formed Rules",
          marks: "7–10 Marks",
          content: `### 📌 What is XML?
**XML (eXtensible Markup Language)** is a platform-independent markup language designed to **store, structure, and exchange data** (unlike HTML, which displays data).

**5 Mandatory Rules for Well-Formed XML:**
1. Must have an XML declaration prolog: \`<?xml version="1.0" encoding="UTF-8"?>\`.
2. Must contain **exactly ONE root element** wrapping all other elements.
3. Every opening tag MUST have a closing tag (or self-close \`<br/>\`).
4. Tags are **strictly case-sensitive** (\`<Student>\` ≠ \`<student>\`).
5. Elements must nest properly without overlap, and all attribute values must be inside quotes.

### 📊 XML vs HTML Comparison
| Feature | XML | HTML |
|---|---|---|
| **Purpose** | Data **storage & transport** | Data **presentation / UI** |
| **Tags** | **Custom, user-defined** (\`<rollno>\`) | Predefined fixed tags (\`<h1>, <p>\`) |
| **Case Sensitivity** | Strictly **Case-Sensitive** | Case-insensitive |
| **Syntax Strictness** | Strict (parser halts on error) | Lenient (browser auto-fixes errors) |

### 🏷️ XML Namespaces (\`xmlns\`)
Prevents tag-name collisions when merging two XML vocabularies (e.g., \`<table>\` for HTML layout vs \`<table>\` for furniture catalog):
\`<f:table xmlns:f="https://example.com/furniture"><f:name>Study Desk</f:name></f:table>\``
        },
        {
          title: "4.2 DTD & XML Schema (XSD), XPath & XSLT (With Worked Examples)",
          marks: "10 Marks",
          content: `### 📜 1. DTD (Document Type Definition)
A well-formed XML file is called **Valid** if it also obeys the grammar defined in a **DTD** or **XML Schema**:
\`\`\`xml
<?xml version="1.0"?>
<!DOCTYPE students [
  <!ELEMENT students (student+)>
  <!ELEMENT student (name, sem, email?)>
  <!ATTLIST student rollno ID #REQUIRED>
  <!ELEMENT name (#PCDATA)>
  <!ELEMENT sem (#PCDATA)>
  <!ELEMENT email (#PCDATA)>
]>
<students>
  <student rollno="R101">
    <name>Disha</name>
    <sem>5</sem>
  </student>
</students>
\`\`\`
*(Operators: \`+\` = 1+, \`*\` = 0+, \`?\` = optional, \`#PCDATA\` = Parsed Character Data text).*

### 📐 2. XML Schema (XSD) vs DTD
**XSD** improves on DTD because XSD is written in XML itself, supports **namespaces**, and enforces **strict data types** (\`xs:integer\`, \`xs:date\`, \`xs:decimal\`) and min/max occurrence counts!
\`\`\`xml
<xs:element name="sem" type="xs:integer"/>
\`\`\`

### 🧭 3. XPath & XSLT
- **XPath:** Query path expressions for navigating XML nodes:
  - \`/students/student/name\` → all student names
  - \`//email\` → all \`<email>\` tags anywhere in document
  - \`/students/student[sem=5]/name\` → names of 5th-sem students!
- **XSLT (eXtensible Stylesheet Language Transformations):** Transforms XML data into HTML or another format using \`<xsl:template>\`, \`<xsl:for-each select="...">\`, and \`<xsl:value-of select="..."/>\`.`
        },
        {
          title: "4.3 JSON & AJAX (Asynchronous Web Requests)",
          marks: "7 Marks",
          content: `### ⚡ What is AJAX?
**AJAX (Asynchronous JavaScript and XML)** is a technique allowing web pages to communicate with a server in the **background** and update parts of the DOM **without reloading the entire page** (used in live search suggestions, chat apps, infinite scroll).

#### ⚙️ How AJAX Works (Step-by-Step):
1. User triggers an event (e.g., typing in search box or clicking button).
2. JavaScript creates an \`XMLHttpRequest\` (or calls modern \`fetch()\`) and sends an asynchronous HTTP request.
3. Server processes request and returns lightweight **JSON** (or XML/HTML).
4. JS callback receives response and updates ONLY the target DOM element.

#### ✍️ Worked Code Examples (Both Traditional XHR & Modern \`fetch\`)
\`\`\`javascript
// Method 1: Classic XMLHttpRequest (often asked in RGPV theory)
const xhr = new XMLHttpRequest();
xhr.open('GET', '/api/student.json', true);
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4 && xhr.status === 200) {
    const data = JSON.parse(xhr.responseText);
    document.getElementById('out').textContent = data.name;
  }
};
xhr.send();

// Method 2: Modern Fetch API + JSON
fetch('/api/student.json')
  .then(res => res.json())
  .then(data => { document.getElementById('out').textContent = data.name; });
\`\`\``
        }
      ]
    },

    // ==================== UNIT 5 ====================
    {
      unit: 5,
      title: "Server-Side Scripting: PHP, Arrays, Sessions/Cookies & MySQL CRUD",
      topics: [
        {
          title: "5.1 PHP Syntax, Variables, Control Structures, Functions & Arrays",
          marks: "7–10 Marks",
          content: `### 🐘 Introduction to PHP
**PHP (Hypertext Preprocessor)** is an open-source, server-side scripting language embedded inside HTML (\`<?php ... ?>\`). The server executes PHP and returns pure HTML to the browser.

### 📊 Three Types of Arrays in PHP (Frequent RGPV Question!)
\`\`\`php
<?php
// 1. Indexed (Numeric) Array
$subjects = array("TOC", "DBMS", "Cyber", "IWT", "Linux");
echo $subjects[0]; // Outputs: TOC

// 2. Associative Array (Key => Value pairs)
$marks = ["TOC" => 88, "DBMS" => 92, "Linux" => 95];
foreach ($marks as $sub => $score) {
  echo "$sub : $score <br>";
}

// 3. Multidimensional Array (Array of arrays)
$students = [
  ["name" => "Disha", "sem" => 5, "cgpa" => 9.1],
  ["name" => "Aarav", "sem" => 5, "cgpa" => 8.5]
];
echo $students[0]["name"]; // Outputs: Disha

// User-defined Function & Control Statements
function grade($m) {
  if ($m >= 85) return "A+";
  elseif ($m >= 70) return "A";
  else return "B";
}
?>
\`\`\``
        },
        {
          title: "5.2 Form Handling (GET/POST), Cookies & Sessions in PHP",
          marks: "10 Marks",
          content: `### 📨 Handling HTML Forms in PHP
PHP provides superglobal arrays **\`$_GET\`** (reads URL query params) and **\`$_POST\`** (reads HTTP body params).
\`\`\`php
<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = htmlspecialchars(trim($_POST["username"])); // Prevents XSS!
  echo "Welcome, " . $name;
}
?>
\`\`\`

### 🍪 Cookies vs 🔐 Sessions (With Working Code!)
| Feature | Cookie | Session |
|---|---|---|
| **Storage Location** | Client's Browser | **Web Server** |
| **Max Data Size** | **4 KB** limit | Unlimited (server disk/RAM) |
| **Security** | Low (user can inspect/edit) | **High** (browser only holds \`PHPSESSID\`) |
| **Lifespan** | Persists until set \`expiry\` timestamp | Ends when browser closes or \`session_destroy()\` |

\`\`\`php
<?php
// --- COOKIE EXAMPLE ---
setcookie("theme", "dark", time() + (86400 * 7), "/"); // Valid for 7 days
if (isset($_COOKIE["theme"])) { echo "Theme: " . $_COOKIE["theme"]; }

// --- SESSION EXAMPLE ---
session_start(); // Must be at VERY TOP of file before any HTML!
$_SESSION["user"] = "Disha";
$_SESSION["logged_in"] = true;

// Reading session on dashboard.php
echo "Logged in as " . $_SESSION["user"];

// Logout (logout.php)
session_unset();
session_destroy();
?>
\`\`\``
        },
        {
          title: "5.3 PHP & MySQL Database Connectivity (Complete CRUD Program)",
          marks: "10 Marks (Guaranteed Exam Code!)",
          content: `### 🗄️ Establishing PHP ↔ MySQL Connection & Performing Full CRUD
Using the modern **\`mysqli\`** extension (with Prepared Statements to prevent SQL Injection!):

\`\`\`php
<?php
// Step 1: Connect to MySQL Database
$conn = mysqli_connect("localhost", "root", "", "rgpv_db");
if (!$conn) {
  die("Connection Failed: " . mysqli_connect_error());
}

// Step 2: CREATE (Insert Student safely using Prepared Statement)
$stmt = $conn->prepare("INSERT INTO students (rollno, name, branch) VALUES (?, ?, ?)");
$roll = 501; $name = "Disha"; $branch = "CSE";
$stmt->bind_param("iss", $roll, $name, $branch);
$stmt->execute();

// Step 3: READ (Select & Display all rows in HTML table)
$res = mysqli_query($conn, "SELECT rollno, name, branch FROM students");
echo "<table border='1'><tr><th>Roll</th><th>Name</th><th>Branch</th></tr>";
while ($row = mysqli_fetch_assoc($res)) {
  echo "<tr><td>" . $row['rollno'] . "</td><td>" . htmlspecialchars($row['name']) . "</td><td>" . $row['branch'] . "</td></tr>";
}
echo "</table>";

// Step 4: UPDATE
$upd = $conn->prepare("UPDATE students SET branch = ? WHERE rollno = ?");
$newBranch = "IT";
$upd->bind_param("si", $newBranch, $roll);
$upd->execute();

// Step 5: DELETE
$del = $conn->prepare("DELETE FROM students WHERE rollno = ?");
$del->bind_param("i", $roll);
$del->execute();

mysqli_close($conn);
?>
\`\`\``
        }
      ]
    }
  ];
})();
