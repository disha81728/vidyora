// ============================================================
// RGPV CS-502: Database Management Systems (DBMS) — Detailed Notes
// Shivani & Textbook Edition (Units 1 to 5, Topic-by-Topic)
// ============================================================

(function () {
  if (typeof APP_DATA === 'undefined') return;
  APP_DATA.notes = APP_DATA.notes || {};

  APP_DATA.notes.dbms = [
    // ==================== UNIT 1 ====================
    {
      unit: 1,
      title: "DBMS Concepts, Architecture, DBA, Data Models & ER Diagrams",
      topics: [
        {
          title: "1.1 DBMS vs File System, Advantages & Data Independence",
          marks: "7–10 Marks",
          content: `### 📌 Database Approach vs Traditional File Processing System
Before DBMS, organizations stored data in separate OS flat files (e.g., *Accounts.txt*, *Library.txt*, *Exam.txt*). This caused severe operational issues solved by a **DBMS**:

| Dimension | Traditional File System | DBMS Approach |
|---|---|---|
| **Redundancy** | Same student record copied across 4 files | Normalized single source of truth |
| **Inconsistency** | Address updated in Hostel file, forgotten in Exam file | Centralized update keeps all views consistent |
| **Data Isolation** | Hard to write programs merging files in different formats | Uniform SQL query interface |
| **Integrity Constraints** | Coded repeatedly in every C/Java app | Enforced automatically by DBMS (\`CHECK\`, \`FK\`) |
| **Atomicity** | Crash during transfer leaves partial debit/credit | Transactions ensure All-or-Nothing rollback |
| **Concurrent Access** | Two clerks editing same file overwrite each other | Locking & MVCC allow safe multi-user access |
| **Security** | Coarse OS file read/write only | Role/column/view-level \`GRANT\` privileges |

### 📌 Schemas, Instances & Three-Schema Architecture
- **Schema:** Overall logical design/blueprint of the database (rarely changes — like variable types in C).
- **Instance:** Actual snapshot of data stored at a particular moment (changes every insert/update).

\`\`\`text
External Level (User Views):   [ Student_View ]     [ Admin_View ]
                                       ↕  Logical Data Independence
Conceptual Level (Logical):    [ All Tables, Attributes, Constraints ]
                                       ↕  Physical Data Independence
Internal Level (Physical):     [ Disk Blocks, Heap Files, B+ Trees ]
\`\`\`

1. **Logical Data Independence:** Ability to modify Conceptual Schema (e.g., add \`Email\` column or split table) **without rewriting External Views or user applications**.
2. **Physical Data Independence:** Ability to change Internal Storage (e.g., create B+ Tree index, change file compression, move to SSD) **without modifying Conceptual tables or SQL queries**.`
        },
        {
          title: "1.2 Database Languages, Overall DBMS Structure & Functions of DBA",
          marks: "7–10 Marks",
          content: `### 📌 Database Languages & Interfaces
- **DDL (Data Definition Language):** Defines schema (\`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\`). Output stored in **Data Dictionary (System Catalog)**.
- **DML (Data Manipulation Language):** Queries/modifies data (\`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`).
  - *Procedural DML:* User tells HOW (Relational Algebra).
  - *Non-Procedural DML:* User tells WHAT (SQL, Relational Calculus).
- **DCL & TCL:** Access control (\`GRANT\`, \`REVOKE\`) and transactions (\`COMMIT\`, \`ROLLBACK\`).

### 🏗️ Overall DBMS Structure (2 Major Subsystems)
1. **Query Processor:** DDL Interpreter → DML Compiler → **Query Optimizer** (picks cheapest execution plan) → Query Evaluation Engine.
2. **Storage Manager:** **Buffer Manager** (RAM↔Disk pages), **File Manager**, **Transaction Manager** (ACID), **Authorization & Integrity Manager**.

### 👩‍💼 Functions & Responsibilities of a DBA (Database Administrator)
The DBA is the central person controlling both data and software:
1. **Schema Definition:** Creating original tables and schemas via DDL.
2. **Storage Structure & Access Method:** Choosing indexes (B+ Tree vs Hash) and disk partitions.
3. **Schema & Physical Organization Modification:** Evolving tables safely as business needs grow.
4. **Granting User Authorization:** Creating accounts, roles, and enforcing least privilege.
5. **Integrity Constraint Specification & Backup/Recovery:** Scheduling periodic backups and testing crash recovery plans.
6. **Performance Monitoring:** Analyzing slow queries and tuning indexes.`
        },
        {
          title: "1.3 Alternative Data Models: Hierarchical, Network, Relational & Object-Oriented",
          marks: "7 Marks (Important Unit 1 Theory!)",
          content: `### 📌 What is a Data Model?
A **Data Model** is a collection of conceptual tools for describing data, relationships, semantics, and consistency constraints.

### 📊 Comparison of Major Data Models
| Feature | Hierarchical Model | Network Model | Relational Model | Object-Oriented Model |
|---|---|---|---|---|
| **Structure** | **Tree** (strict parent-child \`1:N\`) | **Graph** (allows \`M:N\` via owner-member sets) | **2D Tables** (Relations / Tuples) | **Objects & Classes** (OODBMS) |
| **Many-to-Many?** | Not directly (causes duplication) | **Yes** (multi-parent links) | **Yes** (via junction table + FK) | **Yes** (object references) |
| **Querying** | Pointer navigation | Pointer navigation | **Declarative SQL** | Object methods / OQL |
| **Data Independence** | Poor (depends on physical pointers) | Poor | **Very High** | Moderate–High |
| **Best Use Case** | File systems, XML DOM | Legacy telecom / IBM IDMS | Banking, ERP, Web apps | CAD/CAM, Multimedia, GIS |

- **Example:** IBM **IMS** uses Hierarchical; **CODASYL DBTG** uses Network; **Oracle/MySQL/PostgreSQL** use Relational (Codd, 1970); **ObjectDB** uses Object-Oriented.`
        },
        {
          title: "1.4 Entity-Relationship (ER) & Extended ER (EER) Model + Table Mapping",
          marks: "10 Marks (Classic RGPV Numerical!)",
          content: `### 📌 ER Model Building Blocks & Diagram Symbols
- **Entity (Rectangle):** Real-world distinguishable object (\`STUDENT\`, \`COURSE\`).
- **Weak Entity (Double Rectangle):** Depends on a strong (owner) entity for existence and primary key (e.g., \`DEPENDENT\` of \`EMPLOYEE\`). Uses **Partial Key** (dashed underline) + **Identifying Relationship** (double diamond).
- **Attribute Types (Ellipses):**
  - *Simple vs Composite:* \`Age\` vs \`Name(First, Middle, Last)\` (sub-ellipses).
  - *Single vs Multi-valued (Double Ellipse):* \`RollNo\` vs \`{PhoneNo}\`.
  - *Stored vs Derived (Dashed Ellipse):* \`DOB\` (stored) → \`Age\` (derived dynamically).
- **Mapping Cardinalities:** **\`1:1\`** (Person–Passport), **\`1:N\`** (Dept–Students), **\`M:N\`** (Students–Courses).
- **Participation Constraints:** Single line = **Partial** (optional); Double line = **Total** (every entity MUST participate).

### 🚀 Extended ER (EER) Concepts
1. **Specialization (Top-Down):** Splitting superclass \`EMPLOYEE\` into specialized subclasses \`ENGINEER\`, \`ACCOUNTANT\` (adds subclass-specific attributes).
2. **Generalization (Bottom-Up):** Merging common features of \`CAR\` and \`TRUCK\` into superclass \`VEHICLE\`.
3. **Aggregation:** Treating a relationship \`(EMPLOYEE — WORKS_ON — PROJECT)\` as a single higher-level abstract entity so \`MANAGER\` can \`MONITORS\` that combined activity!

---

### ✍️ Worked Example: Convert University ER Diagram into Relational Tables
Given: \`DEPT(<u>Did</u>, Dname)\`, \`STUDENT(<u>Roll</u>, Name, {Phone})\`, \`DEPT —(1:N)—> STUDENT\`, \`STUDENT —(M:N, Grade)— COURSE(<u>Cid</u>, Title)\`, Weak entity \`GUARDIAN(<u>GName</u>, Rel)\` owned by \`STUDENT\`:
1. **Strong Entities:**
   - \`DEPT(<u>Did</u>, Dname)\`
   - \`COURSE(<u>Cid</u>, Title)\`
2. **1:N Relationship (Put Parent PK as FK on the \`N\` side!):**
   - \`STUDENT(<u>Roll</u>, Name, Did FK references DEPT(Did))\`
3. **Multi-valued Attribute \`{Phone}\` (Own table!):**
   - \`STUDENT_PHONE(<u>Roll FK, Phone</u>)\`
4. **M:N Relationship \`ENROLLS\` (Separate Junction Table!):**
   - \`ENROLLS(<u>Roll FK, Cid FK</u>, Grade)\`
5. **Weak Entity \`GUARDIAN\` (Owner PK + Partial Key):**
   - \`GUARDIAN(<u>Roll FK, GName</u>, Rel) ON DELETE CASCADE\``
        }
      ]
    },

    // ==================== UNIT 2 ====================
    {
      unit: 2,
      title: "Relational Model, Keys, SQL-DDL/DML, Relational Algebra & Calculus",
      topics: [
        {
          title: "2.1 Relational Concepts, Intension/Extension, Keys & Integrity Constraints",
          marks: "7–10 Marks",
          content: `### 📌 Relational Model Concepts
- **Relation:** A 2D table of rows (**Tuples**) and columns (**Attributes**).
- **Domain:** Atomic pool of allowed values (e.g., \`Sem ∈ {1..8}\`).
- **Degree:** Number of columns | **Cardinality:** Number of rows.
- **Intension vs Extension:**
  - **Intension:** The **table schema** itself — fixed structure \`STUDENT(RollNo INT, Name VARCHAR)\` (time-invariant).
  - **Extension:** The **actual set of rows** currently inside the table (changes constantly!).

### 🔑 Types of Keys (With Example)
Table \`STUDENT(RollNo, Email, Aadhar, Name, DeptId)\`:
- **Super Key (SK):** Any column set uniquely identifying a row (\`{RollNo}\`, \`{RollNo, Name}\`, \`{Email, Aadhar}\`).
- **Candidate Key (CK):** **Minimal Super Key** (removing any attribute destroys uniqueness): \`{RollNo}\`, \`{Email}\`, \`{Aadhar}\`.
- **Primary Key (PK):** Chosen CK (\`RollNo\`). **Must be unique and NEVER NULL.**
- **Alternate Key:** CKs not picked as PK (\`Email\`, \`Aadhar\`).
- **Foreign Key (FK):** \`DeptId\` referencing \`DEPT(DeptId)\` to enforce cross-table links.

### 🛡️ Four Integrity Constraints
1. **Domain Constraint:** Value matches column type/range (e.g., rejecting \`CGPA = 15\` if \`CHECK (CGPA <= 10)\`).
2. **Key Constraint:** No two tuples share identical PK/UNIQUE values.
3. **Entity Integrity Constraint:** **Primary Key CANNOT be NULL** in any tuple.
4. **Referential Integrity Constraint:** Every non-null FK must match an existing PK in the referenced parent table (or be \`NULL\`). Controlled via \`ON DELETE CASCADE\` / \`SET NULL\` / \`RESTRICT\`.`
        },
        {
          title: "2.2 Fundamental & Extended Relational Algebra Operations (Solved Queries)",
          marks: "10 Marks (Guaranteed Numerical!)",
          content: `### 📌 What is Relational Algebra?
A **procedural** query language taking 1 or 2 relations as input and returning a new relation.

**Sample Tables for All Examples Below:**
- \`EMP(Eid, Name, Dept, Sal)\` = \`{(1, Asha, CS, 60k), (2, Raj, IT, 45k), (3, Neha, CS, 75k)}\`
- \`DEPT(Dept, Hod)\` = \`{(CS, Dr. Rao), (EC, Dr. Sen)}\`

### ⚙️ 6 Fundamental (Core) Operators
1. **Select (\`σ_condition(R)\`) — Horizontal Row Filter:**
   *Query:* Employees in CS earning > 65k: \`σ_{Dept='CS' ∧ Sal>65000}(EMP)\` → \`{(3, Neha, CS, 75k)}\`.
2. **Project (\`π_cols(R)\`) — Vertical Column Filter (auto-eliminates duplicates!):**
   *Query:* Distinct departments in EMP: \`π_{Dept}(EMP)\` → \`{(CS), (IT)}\`.
3. **Union (\`R ∪ S\`) & Set Difference (\`R − S\`):**
   *Requirement:* **Union Compatibility** (same degree AND matching attribute domains!).
   \`π_{Dept}(DEPT) − π_{Dept}(EMP)\` → \`{(EC)}\` (department with no employees).
4. **Cartesian Product (\`R × S\`):** Pairs every row of \`R\` (\`m\` rows) with every row of \`S\` (\`n\` rows) ⇒ \`m × n\` rows (\`3 × 2 = 6\` rows).
5. **Rename (\`ρ_{S(a1,a2)}(R)\`):** Renames table or attributes (essential for Self-Joins!).

### 🔗 Derived Operators (Intersection, Joins & Division)
- **Intersection (\`R ∩ S\`):** \`R − (R − S)\` — rows in BOTH.
- **Theta Join (\`R ⋈_θ S\`):** \`σ_θ(R × S)\` — Cartesian product followed by selection \`θ\`.
- **Natural Join (\`R ⋈ S\`):** Matches equal values on common attributes (\`Dept\`) and removes duplicate columns!
  \`EMP ⋈ DEPT\` → \`{(1, Asha, CS, 60k, Dr. Rao), (3, Neha, CS, 75k, Dr. Rao)}\`.
- **Outer Joins:** Preserve unmatched rows using \`NULL\`: **Left (\`⟕\`)** keeps \`Raj (IT, NULL)\`; **Right (\`⟖\`)** keeps \`(EC, Dr. Sen)\`; **Full (\`⟗\`)** keeps both!
- **Division (\`R ÷ S\`):** Answers *"ALL / EVERY"* queries!
  *Example:* \`ENROLLED(Sid, Cid) ÷ ALL_COURSES(Cid)\` returns students enrolled in **every single course** in \`ALL_COURSES\`.

> 🧠 **Memory Trick:** "**σ** selects **R**ows, **π** picks c**O**lumns."`
        },
        {
          title: "2.3 Relational Calculus (TRC vs DRC), QBE & SQL Joins / Assertions",
          marks: "7–10 Marks",
          content: `### 📌 Relational Calculus (Non-Procedural Query Language)
Unlike Relational Algebra (which tells *HOW* to compute), Calculus declaratively specifies **WHAT** tuples/values you want using mathematical predicate logic!

#### 1. Tuple Relational Calculus (TRC): \`{ t | P(t) }\`
Variables range over **entire rows (tuples)**:
- *Example 1:* Find names & salaries of CS employees earning > 50k:
  \`{ t.Name, t.Sal | t ∈ EMP ∧ t.Dept = 'CS' ∧ t.Sal > 50000 }\`
- *Example 2 (Existential Quantifier \`∃\` — Join):* Find employee names whose HOD is \`'Dr. Rao'\`:
  \`{ e.Name | e ∈ EMP ∧ ∃d ∈ DEPT (e.Dept = d.Dept ∧ d.Hod = 'Dr. Rao') }\`
- *Example 3 (Universal Quantifier \`∀\`):* Find students enrolled in ALL courses:
  \`{ s.Name | s ∈ STUDENT ∧ ∀c ∈ COURSE (∃e ∈ ENROLL (e.Sid = s.Sid ∧ e.Cid = c.Cid)) }\`

#### 2. Domain Relational Calculus (DRC): \`{ <x1, x2, ...> | P(x1, x2, ...) }\`
Variables range over **individual column (domain) values** instead of tuples:
- *Same CS Query:* \`{ <n, s> | ∃id, d (<id, n, d, s> ∈ EMP ∧ d = 'CS' ∧ s > 50000) }\`

#### 3. QBE (Query-By-Example)
A visual table-grid interface derived from DRC where the user types \`P.\` (Print) and example variables (\`_x\`) directly under table columns:

| EMP | Eid | Name | Dept | Sal |
|---|---|---|---|---|
| | | \`P._N\` | \`'CS'\` | \`>50000\` |

---

### 📌 SQL Joins, Assertions & Indexing (Unit 2 Syllabus)
\`\`\`sql
-- Types of SQL Joins
SELECT E.Name, D.Hod FROM EMP E INNER JOIN DEPT D ON E.Dept = D.Dept;
SELECT E.Name, D.Hod FROM EMP E LEFT OUTER JOIN DEPT D ON E.Dept = D.Dept;
-- Self Join: Find Employees & their Managers from same table
SELECT E.Name AS Employee, M.Name AS Manager
FROM EMP E JOIN EMP M ON E.MgrId = M.Eid;

-- Assertion: Database-wide constraint spanning multiple tables
CREATE ASSERTION salary_cap CHECK (
  NOT EXISTS (SELECT * FROM EMP WHERE Sal > 200000)
);
\`\`\``
        }
      ]
    },

    // ==================== UNIT 3 ====================
    {
      unit: 3,
      title: "Normalization, Functional Dependencies & Query Optimization",
      topics: [
        {
          title: "3.1 Functional Dependencies, Armstrong's Axioms & Closure (With Numerical)",
          marks: "10 Marks",
          content: `### 📌 What is a Functional Dependency (FD)?
In relation \`R\`, attribute set \`X\` functionally determines \`Y\` (**\`X → Y\`**) iff whenever two rows have the same \`X\` value, they MUST have the same \`Y\` value.
- *Example:* \`RollNo → Name\`, \`{RollNo, Cid} → Grade\`.
- **Trivial FD:** \`X → Y\` where \`Y ⊆ X\` (always true, e.g., \`AB → A\`).

### ⚙️ Armstrong's Axioms (Inference Rules)
1. **Reflexivity:** If \`Y ⊆ X\`, then \`X → Y\`.
2. **Augmentation:** If \`X → Y\`, then \`XZ → YZ\`.
3. **Transitivity:** If \`X → Y\` and \`Y → Z\`, then \`X → Z\`.
*Derived Secondary Rules:*
- **Union:** \`X→Y, X→Z ⇒ X→YZ\`
- **Decomposition:** \`X→YZ ⇒ X→Y\` and \`X→Z\`
- **Pseudo-Transitivity:** \`X→Y, WY→Z ⇒ WX→Z\`

> 🧠 **Memory Trick:** Primary axioms = **RAT** (**R**eflexivity, **A**ugmentation, **T**ransitivity).

---

#### ✍️ Worked Example: Find Attribute Closure \`X⁺\` and Candidate Keys (RGPV PYQ!)
Given \`R(A, B, C, D, E)\`, \`F = { A → BC, CD → E, B → D, E → A }\`:
- **Step 1 — Test single attributes:**
  - \`A⁺\`: Start \`{A}\` → \`A→BC\` gives \`{A,B,C}\` → \`B→D\` gives \`{A,B,C,D}\` → \`CD→E\` gives \`{A,B,C,D,E}\` = **All attributes!** ⇒ **\`{A}\` is a Candidate Key!**
  - \`E⁺\`: \`E→A\` ⇒ \`{E, A, B, C, D}\` ⇒ **\`{E}\` is a Candidate Key!**
  - \`B⁺ = {B, D}\` (not key); \`C⁺ = {C}\` (not key); \`D⁺ = {D}\` (not key).
- **Step 2 — Check pairs (excluding subsets containing \`A\` or \`E\`):**
  - \`{BC}⁺\`: \`B→D\` gives \`{B,C,D}\` → \`CD→E\` gives \`{B,C,D,E}\` → \`E→A\` gives \`{A,B,C,D,E}\`! Neither \`B⁺\` nor \`C⁺\` covers all → **\`{BC}\` is a Candidate Key!**
  - \`{CD}⁺\`: \`CD→E\` → \`E→A\` → \`A→BC\` gives all 5! Neither \`C⁺\` nor \`D⁺\` works → **\`{CD}\` is a Candidate Key!**
- **All Candidate Keys:** \`{A}, {E}, {BC}, {CD}\`. Prime Attributes = \`{A, B, C, D, E}\`.`
        },
        {
          title: "3.2 Normal Forms: 1NF, 2NF, 3NF, BCNF & 4NF (Complete Solved Decomposition)",
          marks: "10 Marks (Highest Weightage!)",
          content: `### 📌 Why Normalize? (Anomalies in Unnormalized Tables)
Unnormalized tables suffer from **Insertion Anomaly** (cannot insert new Dept without an Employee), **Deletion Anomaly** (deleting last Employee loses Dept details), and **Update Anomaly** (updating Dept location in 100 rows risks partial inconsistency).

### 📊 Normal Forms Summary Table
| Form | Exact Mathematical Rule | Plain-English Meaning |
|---|---|---|
| **1NF** | Every attribute domain holds only **atomic** (indivisible) values | "1 value per cell — no lists/arrays" |
| **2NF** | 1NF + **No Partial Dependency** (no non-prime attr depends on proper subset of any CK) | "Full dependency on the **WHOLE** Candidate Key" |
| **3NF** | 2NF + For every non-trivial \`X→Y\`: \`X\` is **Superkey** OR \`Y\` is **Prime** | "No Transitive Dependency (non-key → non-key)" |
| **BCNF** | For every non-trivial \`X→Y\`: **\`X\` MUST be a Superkey** | "Every determinant (LHS) MUST be a Superkey" |
| **4NF** | BCNF + **No non-trivial Multi-Valued Dependency (\`X ↠ Y\`)** | "Don't store 2 independent 1:N facts in one table" |

---

#### ✍️ Full Worked Example: Normalize \`PROJECT_ASSIGN\` from 1NF → BCNF
Given \`R(<u>ProjId, EmpId</u>, ProjName, EmpName, DeptId, DeptLoc, Hours)\` with FDs:
- \`{ProjId, EmpId} → Hours\`
- \`ProjId → ProjName\`
- \`EmpId → EmpName, DeptId\`
- \`DeptId → DeptLoc\`
*(Candidate Key = \`{ProjId, EmpId}\`; Prime = \`{ProjId, EmpId}\`; Non-Prime = \`{ProjName, EmpName, DeptId, DeptLoc, Hours}\`)*

1. **1NF Check:** All attributes atomic → Already in **1NF**.
2. **2NF Check:** Look at \`ProjId → ProjName\` and \`EmpId → EmpName, DeptId\`. Non-prime attributes depend on **PART** of CK \`{ProjId, EmpId}\` → **Partial Dependency! Violates 2NF!**
   **Decompose into 2NF:**
   - \`ASSIGN(<u>ProjId, EmpId</u>, Hours)\` *(in BCNF ✓)*
   - \`PROJECT(<u>ProjId</u>, ProjName)\` *(in BCNF ✓)*
   - \`EMPLOYEE(<u>EmpId</u>, EmpName, DeptId, DeptLoc)\` *(only single-attribute CK!)*
3. **3NF Check on \`EMPLOYEE\`:** Look at \`EmpId → DeptId\` and \`DeptId → DeptLoc\`. Here \`DeptId\` is NOT a superkey and \`DeptLoc\` is NOT prime → **Transitive Dependency! Violates 3NF!**
   **Decompose into 3NF / BCNF:**
   - \`EMPLOYEE(<u>EmpId</u>, EmpName, DeptId)\`
   - \`DEPARTMENT(<u>DeptId</u>, DeptLoc)\`
4. **Final BCNF Check:** In all 4 resulting tables (\`ASSIGN, PROJECT, EMPLOYEE, DEPARTMENT\`), EVERY non-trivial FD has a superkey on its LHS → **100% BCNF! ✓**

---

### 📌 Multivalued Dependency (MVD) & 4NF + Null/Dangling Tuples
- **MVD (\`X ↠ Y\`):** For one value of \`X\`, there is an independent set of \`Y\` values unrelated to \`Z\` (e.g., \`Student ↠ Course\` AND \`Student ↠ Hobby\`). Fix for **4NF**: Split into \`(Student, Course)\` and \`(Student, Hobby)\`.
- **Null-Valued & Dangling Tuples:** Poor decompositions create tuples with missing join keys (**dangling tuples**) that get silently dropped during a Natural Join or produce **spurious (fake) tuples** if the decomposition wasn't lossless!`
        },
        {
          title: "3.3 Lossless Join, Dependency Preservation & Query Optimization",
          marks: "7–10 Marks",
          content: `### 📌 1. Properties of Good Decomposition
When splitting relation \`R\` into \`R1\` and \`R2\`:
1. **Lossless-Join Property:** Joining \`R1 ⋈ R2\` must recover the EXACT original rows of \`R\` (zero fake/spurious rows!).
   - **Test:** Decomposition \`(R1, R2)\` is Lossless iff:
     **\`(R1 ∩ R2) → R1\`** OR **\`(R1 ∩ R2) → R2\`**!
   - *YES Example:* \`R(A,B,C)\`, \`F = {A→B}\`. Split \`R1(A,B), R2(A,C)\`. Common attr \`R1 ∩ R2 = A\`, and \`A → AB\` (`R1`) holds ⇒ **Lossless ✓**.
   - *NO (Lossy) Example:* Splitting \`R(A,B,C)\` into \`R1(A,B)\` and \`R2(B,C)\` when only \`A→B\` holds: common attr \`B\` is a key for NEITHER \`R1\` nor \`R2\` ⇒ **Lossy ✗**!
2. **Dependency Preservation:** Every FD in \`F\` can be enforced directly within one decomposed table \`Ri\` (no cross-table join needed!).
   - *Rule:* **3NF** always guarantees BOTH Lossless Join + Dependency Preservation; **BCNF** guarantees Lossless Join, NOT always Dependency Preservation.

---

### 📌 2. Query Processing & Optimization (Unit 3 Syllabus!)
When SQL arrives, the DBMS executes 3 phases: **Parsing & Translation → Optimization → Execution**.

#### A. Heuristic-Based Query Optimization (Algebraic Rules)
Applies syntax-tree transformation rules that almost ALWAYS reduce intermediate cost:
1. **Perform Selection (\`σ\`) as early as possible** (*Push \`σ\` down the tree!* — drastically reduces row count before Joins).
2. **Perform Projection (\`π\`) as early as possible** (*Push \`π\` down* — drops unused columns early).
3. **Combine \`σ_θ(R × S)\` into a Join \`R ⋈_θ S\`** (never materialize full \`m × n\` Cartesian product!).
4. **Cascade of \`σ\`:** \`σ_{c1 ∧ c2}(R) ≡ σ_{c1}(σ_{c2}(R))\` (allows pushing \`c1\` to table \`R\` and \`c2\` to table \`S\`).

#### ✍️ Worked Example: Optimize Query Tree
Query: Find names of CS students enrolled in DBMS (\`π_{Name}(σ_{Dept='CS' ∧ Title='DBMS'}(STUDENT ⋈ ENROLL ⋈ COURSE))\`).
- *Unoptimized:* Joins ALL students × enrollments × courses FIRST, then filters!
- *Optimized:* Push \`σ_{Dept='CS'}\` directly onto \`STUDENT\`, push \`σ_{Title='DBMS'}\` directly onto \`COURSE\`, project only \`Roll, Name\` and \`Cid\` before joining → **100× fewer rows processed!**

#### B. Cost-Estimation-Based Optimization
Estimates total execution cost using catalog statistics (disk block transfers, CPU cost, number of tuples \`n_r\`, distinct values \`V(A, r)\`, B+ Tree height) across competing plans (Nested-Loop Join vs Sort-Merge Join vs Hash Join) and picks the minimum-cost plan.`
        }
      ]
    },

    // ==================== UNIT 4 ====================
    {
      unit: 4,
      title: "Transactions, Serializability, Concurrency Control & Recovery",
      topics: [
        {
          title: "4.1 Transaction Concepts, ACID Properties & Transaction States",
          marks: "7–10 Marks",
          content: `### 📌 What is a Transaction?
A **Transaction** is a single logical unit of work accessing and possibly updating database items, delimited by \`BEGIN TRANSACTION\` and \`COMMIT\` / \`ROLLBACK\`.

### 🏦 ACID Properties (With Bank Transfer Example: Transfer ₹1000 from A to B)
1. **Atomicity ("All or Nothing"):** Either BOTH \`A = A - 1000\` AND \`B = B + 1000\` execute, or if power fails after debiting \`A\`, the DBMS rolls back so \`A\` is restored! *(Managed by Recovery Manager).*
2. **Consistency:** A transaction takes the DB from one valid state to another — total sum \`A + B\` before = \`A + B\` after, and all \`CHECK\` constraints stay satisfied.
3. **Isolation:** Even if two transfers run concurrently, neither sees intermediate inconsistent balances of the other. *(Managed by Concurrency Control Manager).*
4. **Durability:** Once \`COMMIT\` returns success, the updated balances persist permanently in non-volatile storage even if the server crashes 1 millisecond later.

### 🔄 Five Transaction States
\`\`\`text
                 ┌──► [ Partially Committed ] ──► [ Committed ]
                 │          │
[ Active ] ──────┤          ▼ (Failure)
                 └──► [ Failed ] ──► [ Aborted ] (Rolled back)
\`\`\`
- **Active:** Executing read/write operations.
- **Partially Committed:** Final statement executed, logs flushing to disk.
- **Committed:** Permanently saved.
- **Failed:** Hardware/logical error occurred; normal execution halted.
- **Aborted:** Rolled back to state before transaction started (can restart or kill).`
        },
        {
          title: "4.2 Serializability (Conflict vs View) & Recoverability of Schedules",
          marks: "10 Marks (Guaranteed Numerical!)",
          content: `### 📌 Schedules & Conflict Serializability
- **Serial Schedule:** Transactions run one after another with zero interleaving (always consistent, poor CPU/disk utilization).
- **Serializable Schedule:** Concurrent (interleaved) schedule whose effect is guaranteed equivalent to SOME serial schedule.

#### Conflicting Operations:
Two operations \`O_i\` and \`O_j\` conflict iff: (1) Different transactions (\`i ≠ j\`), (2) Same data item \`X\`, (3) At least one is a **Write** (\`RW\`, \`WR\`, or \`WW\`).

#### ✍️ Worked Example: Precedence Graph Test
Schedule \`S\`: \`R1(X), W1(X), R2(X), W2(X), R3(Y), W1(Y)\`
1. Create nodes \`T1, T2, T3\`.
2. Scan conflicts in time order:
   - On \`X\`: \`R1(X), W1(X)\` before \`R2(X), W2(X)\` ⇒ Edge **\`T1 → T2\`**.
   - On \`Y\`: \`R3(Y)\` before \`W1(Y)\` ⇒ Edge **\`T3 → T1\`**.
3. Check Graph: \`T3 → T1 → T2\` — **NO CYCLE!**
4. **Conclusion:** Conflict Serializable! Equivalent serial order (topological sort) = **\`T3 → T1 → T2\` ✓**!
*(If an edge \`T2 → T3\` also existed, cycle \`T3 → T1 → T2 → T3\` would mean NOT conflict serializable!)*

### 📌 View Serializability
Weaker (more general) than conflict serializability. Two schedules \`S1, S2\` are **View Equivalent** iff for every data item \`X\`:
1. **Initial Read:** Same transaction reads initial value of \`X\`.
2. **Updated Read (Read-From):** If \`Ti\` reads \`X\` written by \`Tj\` in \`S1\`, it must also read \`X\` written by \`Tj\` in \`S2\`.
3. **Final Write:** Same transaction performs the final \`W(X)\`.
*Note:* A schedule can be View Serializable without being Conflict Serializable ONLY if it has **Blind Writes** (writing \`X\` without reading \`X\` first).

### 📌 Recoverable vs Cascadeless Schedules
- **Recoverable:** If \`T2\` reads \`X\` written by \`T1\`, \`T1\` MUST commit **before** \`T2\` commits (prevents committing dirty data!).
- **Cascadeless (ACA):** \`T2\` cannot even *read* \`X\` written by \`T1\` until \`T1\` commits (prevents cascading rollbacks!).`
        },
        {
          title: "4.3 Concurrency Control: 2PL, Timestamp Protocols & Deadlock Handling",
          marks: "10 Marks",
          content: `### 📌 1. Lock-Based Protocols & Two-Phase Locking (2PL)
- **Shared Lock (\`S\`):** Multiple transactions can hold \`S\` locks simultaneously to read \`X\`.
- **Exclusive Lock (\`X\`):** Only ONE transaction can hold \`X\` lock on an item (blocks all \`S\` and \`X\` requests).

**Two-Phase Locking (2PL):**
1. **Growing Phase:** Transaction acquires locks; **cannot release** any lock.
2. **Shrinking Phase:** Transaction releases locks; **cannot acquire** any new lock.
- *Variants:*
  - **Conservative 2PL:** Acquires ALL locks before starting (**Deadlock-free!**, hard to predict).
  - **Strict 2PL:** Holds all \`X\` locks until \`COMMIT/ABORT\` (**Prevents cascading aborts**, industry standard).
  - **Rigorous 2PL:** Holds BOTH \`S\` and \`X\` locks until \`COMMIT/ABORT\`.

### 📌 2. Timestamp-Based Protocol
Each transaction gets a unique start timestamp \`TS(Ti)\`. Each item stores \`R-TS(X)\` (largest reader TS) and \`W-TS(X)\` (largest writer TS).
- If \`Ti\` wants \`R(X)\`: Allowed iff \`TS(Ti) ≥ W-TS(X)\`; else abort & restart \`Ti\`.
- If \`Ti\` wants \`W(X)\`: Allowed iff \`TS(Ti) ≥ R-TS(X)\` AND \`TS(Ti) ≥ W-TS(X)\` (*Thomas Write Rule* ignores obsolete writes instead of aborting!).
- **Pros:** Deadlock-free! **Cons:** Starvation of long transactions possible.

---

### 📌 3. Deadlock Prevention, Detection & Recovery
Suppose \`T1\` holds Lock A and waits for Lock B; \`T2\` holds Lock B and waits for Lock A!
- **Deadlock Prevention (Using Timestamps — Older has SMALLER TS):**
  - **Wait-Die (Non-Preemptive):** **Older waits**, Younger dies (aborts & restarts with same TS).
  - **Wound-Wait (Preemptive):** **Older wounds** (forces younger to abort), Younger waits.
- **Deadlock Detection & Recovery:** Maintain a **Wait-For Graph** (\`Ti → Tj\` if \`Ti\` waits for \`Tj\`). Periodically search for a **cycle**; if found, pick a **victim** (least work done / youngest) and roll it back.`
        },
        {
          title: "4.4 Crash Recovery: Log-Based (Deferred/Immediate) & Checkpoints",
          marks: "7–10 Marks",
          content: `### 📌 Log-Based Recovery
The DBMS writes sequential **Log Records** to stable disk before modifying database pages (**Write-Ahead Logging — WAL**):
- \`<Ti, START>\` | \`<Ti, X, old_val, new_val>\` | \`<Ti, COMMIT>\` | \`<Ti, ABORT>\`.

#### 1. Deferred Database Modification (NO-UNDO / REDO)
- Delays ALL actual DB writes until \`<Ti, COMMIT>\` is written to the log.
- **On Crash:**
  - Transactions WITHOUT \`<Ti, COMMIT>\`: Never touched the DB → **Ignore!** (No UNDO needed!).
  - Transactions WITH \`<Ti, COMMIT>\`: **REDO** (write \`new_val\` in forward log order).

#### 2. Immediate Database Modification (UNDO / REDO)
- Allows DB updates while transaction is still active (after logging \`old_val\`).
- **On Crash:**
  - Has \`<Ti, START>\` WITHOUT \`<Ti, COMMIT>\` → **UNDO(Ti)** (restore \`old_val\` scanning log **backwards**!).
  - Has \`<Ti, START>\` AND \`<Ti, COMMIT>\` → **REDO(Ti)** (apply \`new_val\` scanning **forwards**!).

#### ✍️ Worked Recovery Example
Log on crash: \`<T1,START> <T1,A,100,200> <T1,COMMIT> <T2,START> <T2,B,500,400> [CRASH!]\`
- Under **Immediate Modification:** \`T1\` has \`COMMIT\` → **REDO(T1)** (\`A = 200\`). \`T2\` never committed → **UNDO(T2)** (\`B = 500\`).

### 📌 Checkpoints
Scanning logs from the beginning of time is too slow! Periodically, the DBMS pauses, flushes all dirty buffer pages to disk, and writes \`<CHECKPOINT L>\` (list \`L\` of currently active transactions). On crash, recovery only inspects transactions active at or started after the **last checkpoint**!`
        }
      ]
    },

    // ==================== UNIT 5 ====================
    {
      unit: 5,
      title: "RDBMS Architecture (Oracle/MySQL), Advanced SQL & PL/SQL Triggers",
      topics: [
        {
          title: "5.1 RDBMS Storage Architecture, Tablespaces, Data Dictionary & Security",
          marks: "7–10 Marks",
          content: `### 📌 RDBMS Architecture (Oracle / PostgreSQL / MySQL)
An enterprise RDBMS consists of **Memory Structures**, **Background Processes**, and **Physical Files**:
- **Logical-to-Physical Storage Hierarchy:**
  **Database → Tablespace → Segment → Extent → Data Block (Page)**
  1. **Data Block:** Smallest unit of disk I/O (typically 4 KB or 8 KB).
  2. **Extent:** Contiguous group of data blocks allocated together.
  3. **Segment:** Set of extents allocated to one object (e.g., Table Segment, Index Segment).
  4. **Tablespace:** Logical container grouping segments, mapped to physical **Datafiles** (\`.dbf\`).
- **Memory & Processes:** Buffer Cache (caches hot data blocks), Redo Log Buffer, Shared Pool (caches parsed SQL plans); Background writers (**DBWR** writes dirty blocks, **LGWR** flushes redo logs on commit, **CKPT** checkpoints).
- **Dedicated vs Multi-Threaded (Shared) Server:** Dedicated assigns 1 server process per client (low latency); Shared pools dispatcher processes for thousands of lightweight connections.
- **Distributed Tools:** **Database Links** allow querying remote DB tables (\`SELECT * FROM emp@remote_db;\`), and **Snapshots / Materialized Views** cache remote query results locally.

### 📖 Data Dictionary, Dynamic Views & Security Model
- **Data Dictionary:** Read-only metadata tables describing all user tables, columns, constraints, and privileges (e.g., \`USER_TABLES\`, \`ALL_VIEWS\`, \`INFORMATION_SCHEMA\`).
- **Dynamic Performance Views (\`V$\` views):** Live telemetry of memory, locks, and active sessions (e.g., \`V$SESSION\`, \`V$LOCK\`).
- **Security & Privilege Management:**
  - **System Privileges** (\`CREATE TABLE\`, \`CREATE USER\`) vs **Object Privileges** (\`GRANT SELECT, UPDATE ON emp TO role1;\`).
  - **Roles & Profiles:** Group privileges into a **Role** (\`CREATE ROLE faculty_role;\`), and enforce password expiry / idle-time limits via **Profiles**.
  - **Invoker-Defined (\`AUTHID CURRENT_USER\`) vs Definer-Defined (\`AUTHID DEFINER\`) Rights:** Controls whether a stored procedure runs with the caller's privileges or creator's privileges!`
        },
        {
          title: "5.2 Advanced SQL Queries: Joins, LIKE/ANY/ALL/EXISTS & Hierarchical/Flashback",
          marks: "10 Marks",
          content: `### 📌 Special SQL Operators & Subqueries (With Worked Examples)
Suppose \`EMP(Eid, Name, Dept, Sal, MgrId)\` and \`DEPT(Did, Dname)\`:

\`\`\`sql
-- 1. Pattern Matching (LIKE): % = 0+ chars, _ = exactly 1 char
SELECT Name FROM EMP WHERE Name LIKE 'A%';   -- Starts with A
SELECT Name FROM EMP WHERE Name LIKE '_a%';  -- 2nd letter is 'a'

-- 2. IN, ANY, ALL
SELECT Name, Sal FROM EMP
WHERE Sal > ALL (SELECT Sal FROM EMP WHERE Dept = 'IT'); -- Greater than EVERY IT salary!

SELECT Name, Sal FROM EMP
WHERE Sal > ANY (SELECT Sal FROM EMP WHERE Dept = 'IT'); -- Greater than AT LEAST ONE IT salary

-- 3. Correlated EXISTS (Fast check for non-empty subquery!)
SELECT D.Dname FROM DEPT D
WHERE EXISTS (SELECT 1 FROM EMP E WHERE E.Dept = D.Did);

-- 4. Inline Query (Subquery inside FROM clause)
SELECT Dept, AvgSal
FROM (SELECT Dept, AVG(Sal) AS AvgSal FROM EMP GROUP BY Dept) Temp
WHERE AvgSal > 60000;

-- 5. Non-Equi Join (Join condition uses <, >, BETWEEN instead of =)
SELECT E.Name, G.Grade
FROM EMP E JOIN SALGRADE G ON E.Sal BETWEEN G.LowSal AND G.HighSal;

-- 6. Hierarchical Query (Oracle CONNECT BY)
SELECT LEVEL, LPAD(' ', LEVEL*2) || Name AS OrgChart
FROM EMP
START WITH MgrId IS NULL
CONNECT BY PRIOR Eid = MgrId;

-- 7. Flashback Query (Recover accidentally deleted/updated rows using Undo!)
SELECT * FROM EMP AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL '10' MINUTE);
\`\`\``
        },
        {
          title: "5.3 PL/SQL: Anonymous Blocks, Loops, Cursors, Triggers & Mutating Errors",
          marks: "10 Marks",
          content: `### 📌 PL/SQL Block Structure (Anonymous & Nested Blocks)
\`\`\`sql
DECLARE
  v_sal  EMP.Sal%TYPE := 50000;
  v_bonus NUMBER := 0;
BEGIN
  IF v_sal >= 50000 THEN
    v_bonus := v_sal * 0.10;
  ELSE
    v_bonus := v_sal * 0.05;
  END IF;

  FOR i IN 1..5 LOOP
    DBMS_OUTPUT.PUT_LINE('Iteration: ' || i);
  END LOOP;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Employee missing!');
END;
\`\`\`
*(Nested blocks can put inner \`DECLARE...BEGIN...EXCEPTION...END;\` inside outer \`BEGIN...END;\` for fine-grained exception handling!)*

### 🎯 Database Triggers, Mutating Table Errors & \`INSTEAD OF\` Triggers
- **Trigger:** Stored PL/SQL program fired automatically by DML (\`INSERT/UPDATE/DELETE\`) or DDL events (\`BEFORE\` vs \`AFTER\`, \`FOR EACH ROW\` vs Statement-level).
\`\`\`sql
CREATE OR REPLACE TRIGGER trg_min_sal
BEFORE INSERT OR UPDATE ON EMP
FOR EACH ROW
BEGIN
  IF :NEW.Sal < 10000 THEN
    RAISE_APPLICATION_ERROR(-20001, 'Salary cannot be below 10000!');
  END IF;
END;
\`\`\`
- **Mutating Table Error (\`ORA-04091\`):** Occurs when a **row-level (\`FOR EACH ROW\`) trigger** tries to \`SELECT\` from or modify the **very same table currently being modified** (since the table is in an inconsistent mid-change state!).
  *Fix:* Use a **Compound Trigger** or store changed keys in a package variable in the row trigger and query the table in an \`AFTER STATEMENT\` trigger!
- **\`INSTEAD OF\` Trigger:** Created specifically on **non-updatable Views** (e.g., views joining multiple tables). Tells Oracle what base-table updates to run *instead of* attempting DML directly on the complex view!`
        },
        {
          title: "5.4 Indexing (B-Tree vs B+ Tree), Data Warehousing & NoSQL",
          marks: "7 Marks",
          content: `### 📌 B-Tree vs B+ Tree Indexing
| Feature | B-Tree | B+ Tree |
|---|---|---|
| Data Pointers | Stored in **ALL** nodes (internal + leaf) | Stored **ONLY in Leaf** nodes |
| Search Cost | Can stop early at root/internal node | Uniform depth (always goes to leaf) |
| Leaf Linking | Leaves are NOT linked | Leaves linked as sorted **Doubly-Linked List** |
| Range Queries | Slow (needs tree backtracking) | **Ultra Fast** (find start key, scan leaf chain!) |
| Fanout | Lower (keys + pointers share internal blocks) | Higher (more routing keys per disk block → shorter tree!) |

### 🌐 Advanced Topics: Data Warehouse & NoSQL
- **OLTP vs OLAP (Data Warehouse):** OLTP runs live normalized daily inserts/updates; OLAP stores historical read-only summaries in **Star Schema** (central numeric **Fact Table** surrounded by **Dimension Tables**) for Business Intelligence.
- **NoSQL Categories & CAP Theorem:**
  - *CAP Theorem:* A distributed store can guarantee at most 2 of **C**onsistency, **A**vailability, **P**artition Tolerance.
  - *4 Types:* **Document** (MongoDB), **Key-Value** (Redis), **Column-Family** (Cassandra), **Graph** (Neo4j).`
        }
      ]
    }
  ];
})();
