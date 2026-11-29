// ============================================================
// RGPV CS-505: Linux Lab — Detailed Topic Notes
// Shivani & Textbook Edition (Units 1 to 5, Topic-by-Topic)
// ============================================================

(function () {
  if (typeof APP_DATA === 'undefined') return;
  APP_DATA.notes = APP_DATA.notes || {};

  APP_DATA.notes.linux = [
    // ==================== UNIT 1 ====================
    {
      unit: 1,
      title: "Overview of Unix/Linux, Architecture, Installation & Kernel",
      topics: [
        {
          title: "1.1 Features, Popularity, Hardware Requirements & Installation Process",
          marks: "7 Marks",
          content: `### 🐧 Why Linux? Key Features & Popularity
Linux (created by **Linus Torvalds in 1991**) is a free, open-source, POSIX-compliant, Unix-like operating system powering over 90% of cloud servers, Android phones, and supercomputers.
- **Core Features:**
  1. **Multi-User & Multi-Tasking:** Many users run hundreds of processes concurrently with isolated permissions.
  2. **Open-Source (GPL License):** Full source code inspectable, customizable, and free of licensing fees.
  3. **Portability & Stability:** Runs on embedded IoT boards, laptops, and mainframes for years without reboots.
  4. **Strong Security Model:** Strict \`root\` vs normal user isolation, \`rwx\` permissions, ACLs, and SELinux/AppArmor.
  5. **Hierarchical Filesystem & Shell Scripting:** Everything is treated as a file; automation is built into the CLI.

### 💻 Hardware Requirements & Step-by-Step Installation Process
- **Minimum Hardware (Ubuntu/Fedora Server or Desktop):** 2 GHz Dual-Core 64-bit CPU, 2–4 GB RAM (512 MB for CLI server), 25 GB free disk space, USB/DVD boot media.
- **Installation Steps:**
  1. Download ISO and flash a bootable USB drive (Rufus / BalenaEtcher).
  2. Boot PC from USB (via BIOS/UEFI Boot Menu).
  3. Choose **Install Linux**, keyboard layout, and network setup.
  4. **Disk Partitioning:** Create root **\`/\`** (\`ext4\`), **\`swap\`** (virtual RAM partition), and optionally **\`/home\`** & **\`/boot/efi\`**.
  5. Create non-root **Admin User (\`sudo\`)** + password → Install packages & **GRUB2 Bootloader** → Reboot!`
        },
        {
          title: "1.2 Linux Architecture (HKSA) & Functions of the Kernel",
          marks: "7–10 Marks",
          content: `### 🏗️ Four Layers of Linux Architecture (Inside → Out)
\`\`\`text
+-------------------------------------------------------+
|  4. Applications & Utilities (gcc, vim, apache, bash) |
+-------------------------------------------------------+
|  3. Shell (Command Interpreter: bash, sh, zsh)        |
+-------------------------------------------------------+
|  2. Linux Kernel (Core OS running in Ring 0)          |
+-------------------------------------------------------+
|  1. Hardware (CPU, RAM, Disk, Network Interface)      |
+-------------------------------------------------------+
\`\`\`

### ⚙️ Core Functions of the Linux Kernel
The **Kernel** is the central core loaded at boot (\`/boot/vmlinuz\`) bridging software requests to physical hardware via **System Calls**:
1. **Process Management & Scheduling:** Creates/terminates processes (\`fork\`, \`exec\`), assigns CPU time slices (CFS scheduler), and handles context switches.
2. **Memory Management:** Allocates RAM dynamically, manages virtual memory & paging (\`swap\`), and isolates process memory spaces.
3. **File System Management (VFS):** Provides a unified tree interface across \`ext4\`, \`XFS\`, \`NTFS\`, and virtual \`/proc\` filesystems.
4. **Device Management (Drivers):** Communicates with keyboards, disks, GPUs, and NICs uniformly as files in \`/dev\`.
5. **Network Stack & Security:** Implements TCP/IP sockets, packet filtering (\`netfilter\`), and UID/GID privilege checks.

> 🧠 **Memory Trick:** "**HKSA**" = **H**ardware → **K**ernel → **S**hell → **A**pplications.`
        }
      ]
    },

    // ==================== UNIT 2 ====================
    {
      unit: 2,
      title: "Linux File System, Disk Layout, Commands & Filters",
      topics: [
        {
          title: "2.1 File System Layout (Boot, Super, Inode, Data) & Directory Hierarchy",
          marks: "7–10 Marks",
          content: `### 💾 Physical Layout of Linux File System
A formatted Linux partition (\`ext4\`) has 4 sequential sections:
1. **Boot Block (Block 0):** Contains the bootstrap loader code used during OS startup.
2. **Super Block:** Stores overall filesystem metadata — total block count, free blocks, block size (e.g., 4 KB), free inodes, and filesystem status flag.
3. **Inode Table:** Contains an **Inode (Index Node)** for every file/folder. Each Inode holds:
   - File type & \`rwx\` permissions, Link count, Owner UID & Group GID, File size, Timestamps (\`atime, mtime, ctime\`), and Direct/Indirect **pointers to Data Blocks**!
   *(Crucial Exam Fact: **Filename is NOT stored inside the Inode** — it is stored inside the parent directory's \`(filename, inode_num)\` table!)*
4. **Data Blocks:** Actual raw content bytes of files and directory listings.

### 📁 Standard Linux Directories (FHS)
- **\`/\`:** Root of the entire filesystem tree.
- **\`/bin\` & \`/sbin\`:** Essential user commands (\`ls, cp, cat\`) & superuser admin tools (\`fdisk, ip\`).
- **\`/etc\`:** System configuration files (\`/etc/passwd\`, \`/etc/fstab\`, \`/etc/hosts\`).
- **\`/home\` & \`/root\`:** User personal directories (\`/home/disha\`) and root home (\`/root\`).
- **\`/var\`:** Variable runtime files, logs (\`/var/log\`), web roots (\`/var/www\`).
- **\`/tmp\`:** World-writable temporary storage (protected by Sticky Bit).
- **\`/dev\` & \`/proc\`:** Hardware device files and virtual live kernel/process info.`
        },
        {
          title: "2.2 File/Process Commands, Pipes, Redirection & Filters (grep/sed/awk)",
          marks: "10 Marks",
          content: `### 🛠️ Essential Daily Linux Commands
\`\`\`bash
pwd ; ls -la             # Print working dir ; list all files with permissions & hidden (.) files
mkdir -p proj/src        # Create parent + child folders
cp -r dir1 dir2          # Copy directory recursively
mv old.txt new.txt       # Rename or move
rm -rf temp/             # Force remove directory tree
find /home -name "*.sh"  # Locate files matching pattern
chmod 755 script.sh      # rwxr-xr-x (4=r, 2=w, 1=x)
chown disha:cs file.txt  # Change owner & group
\`\`\`

### 🔀 Redirection & Pipes
- \`>\` overwrite stdout | \`>>\` append stdout | \`2>\` redirect stderr | \`<\` stdin | **\`|\` Pipe** connects stdout of left command directly to stdin of right command!

### 🔎 Power Text Filters (With Worked Output on \`emp.txt\`)
Suppose \`emp.txt\` has:
\`101 Asha CS 60000\`
\`102 Raj IT 45000\`
\`103 Neha CS 75000\`

1. **\`grep\` (Search pattern lines):**
   - \`grep -i "cs" emp.txt\` → matches lines 101 and 103 (\`-v\` inverts match, \`-n\` shows line numbers, \`-c\` counts matches).
2. **\`sed\` (Stream Editor — Replace/Delete lines):**
   - \`sed 's/IT/AI/g' emp.txt\` → replaces \`IT\` with \`AI\` globally.
   - \`sed -n '1,2p' emp.txt\` → prints lines 1 to 2 only.
3. **\`awk\` (Column/Field Processor):**
   - \`awk '{print $2, $4}' emp.txt\` → prints \`Asha 60000\`, \`Raj 45000\`, \`Neha 75000\`.
   - \`awk '$4 > 50000 {print $2}' emp.txt\` → prints \`Asha\`, \`Neha\`.
   - \`awk '{sum+=$4} END {print sum/NR}' emp.txt\` → prints average salary \`60000\`.
4. **\`wc\`, \`sort\`, \`cut\`, \`uniq\`:**
   - \`wc -l emp.txt\` (3 lines) | \`wc -w\` (12 words) | \`cut -d' ' -f2 emp.txt | sort\`.`
        }
      ]
    },

    // ==================== UNIT 3 ====================
    {
      unit: 3,
      title: "Shell Programming: Variables, Branching, Loops, Sleep & Debugging",
      topics: [
        {
          title: "3.1 Shell Variables, I/O, Conditionals (if / case) & Loops (for / while / until)",
          marks: "7–10 Marks",
          content: `### 🐚 Bash Shell Environment & Rules
- Start every script with Shebang: **\`#!/bin/bash\`**
- **Variables:** **Never put spaces around \`=\`** (\`NAME="Disha"\` ✓; \`NAME = "Disha"\` ✗!).
- **Positional Args:** \`$0\` (script name), \`$1..$9\` (arguments), \`$#\` (arg count), \`$?\` (last exit code: \`0\` = success).
- **Input / Output:** \`echo -n "Enter N: "\` and \`read N\`, or combined \`read -p "Enter N: " N\`.

### 🔀 Branching & Loop Control Structures
\`\`\`bash
# 1. if-elif-else (spaces inside [ ... ] are MANDATORY!)
if [ "$N" -gt 0 ]; then
  echo "Positive"
elif [ "$N" -eq 0 ]; then
  echo "Zero"
else
  echo "Negative"
fi

# 2. case statement
case $CH in
  1) echo "Option One" ;;
  2) echo "Option Two" ;;
  *) echo "Default" ;;
esac

# 3. for, while & until loops (+ break / continue)
for (( i=1; i<=5; i++ )); do
  [ $i -eq 3 ] && continue   # Skips 3!
  echo $i
done

C=1
while [ $C -le 3 ]; do
  echo "While: $C"
  C=$((C + 1))
done

until [ $C -le 1 ]; do       # Runs UNTIL condition becomes TRUE!
  C=$((C - 1))
  echo "Until: $C"
done
\`\`\``
        },
        {
          title: "3.2 The sleep Command, Script Debugging (sh -x) & 7 Lab Scripts",
          marks: "10 Marks (Guaranteed Practical/Theory!)",
          content: `### ⏱️ \`sleep\` Command & Debugging Techniques (Syllabus Unit 3!)
- **\`sleep\` Command:** Pauses script execution for a specified duration before running the next command (useful in polling loops, countdowns, or waiting for services to start):
  \`sleep 5\` (5 seconds) | \`sleep 2m\` (2 minutes) | \`sleep 0.5\` (500 ms).
- **Debugging Shell Scripts:**
  1. **\`bash -x script.sh\`** (or \`sh -x script.sh\` or \`set -x\` inside script): **Execution Trace Mode** — prints EVERY command expanded with actual variable values (prefixed by \`+\`) right before executing it!
  2. **\`bash -n script.sh\`**: **Syntax Check (Dry Run)** — parses script for missing \`fi\`/\`done\`/\`esac\` without actually executing commands!
  3. **\`set -e\` / \`set -u\`**: Exit immediately on command error (\`-e\`) or undefined variable (\`-u\`).

---

### 📜 7 Solved RGPV Lab Scripts (Practice All!)

\`\`\`bash
# 1. Prime Check
#!/bin/bash
read -p "Enter N: " N
FLAG=0
for (( i=2; i<=N/2; i++ )); do
  if [ $((N % i)) -eq 0 ]; then FLAG=1; break; fi
done
[ $FLAG -eq 0 ] && [ "$N" -gt 1 ] && echo "Prime" || echo "Not Prime"

# 2. Factorial
read -p "Enter N: " N
FACT=1
for (( i=1; i<=N; i++ )); do FACT=$((FACT * i)); done
echo "Factorial = $FACT"

# 3. Fibonacci Series
read -p "Terms: " N
A=0; B=1
for (( i=1; i<=N; i++ )); do
  echo -n "$A "; C=$((A + B)); A=$B; B=$C
done; echo ""

# 4. File Line/Word/Char Counter
read -p "Filename: " F
[ -f "$F" ] && wc -l -w -c "$F" || echo "File not found!"

# 5. Palindrome String Checker
read -p "String: " S
REV=$(echo "$S" | rev)
[ "$S" = "$REV" ] && echo "Palindrome" || echo "Not Palindrome"

# 6. Largest of 3 Numbers
read -p "Enter A B C: " A B C
if [ $A -ge $B ] && [ $A -ge $C ]; then echo "$A largest"
elif [ $B -ge $C ]; then echo "$B largest"
else echo "$C largest"; fi

# 7. Menu Calculator (while + case)
while true; do
  echo "1.Add 2.Sub 3.Mul 4.Exit"; read CH
  [ "$CH" -eq 4 ] && break
  read -p "A B: " A B
  case $CH in
    1) echo $((A+B)) ;; 2) echo $((A-B)) ;; 3) echo $((A*B)) ;; *) echo "Invalid" ;;
  esac
done
\`\`\``
        }
      ]
    },

    // ==================== UNIT 4 ====================
    {
      unit: 4,
      title: "System Calls, File Management, Process Creation & Memory",
      topics: [
        {
          title: "4.1 System Calls vs Library Functions, POSIX & File System Calls",
          marks: "7–10 Marks",
          content: `### ⚙️ System Calls vs Library Functions & POSIX
- **System Call:** Low-level interface requesting a privileged service directly from the **Linux Kernel** (triggers User Mode → Kernel Mode switch via trap/syscall). Examples: \`open()\`, \`read()\`, \`write()\`, \`fork()\`, \`execve()\`.
- **Library Function:** User-space wrapper/utility in C standard library (\`libc\`) such as \`printf()\`, \`fopen()\`, \`strlen()\`, \`malloc()\`. *Note:* \`fopen()\` internally buffers I/O in user space and calls \`open()\` + \`read()\` system calls!
- **POSIX (Portable Operating System Interface):** IEEE standard defining common system call APIs (\`fork\`, \`open\`, \`pthread\`) so C programs written for Linux compile seamlessly across Unix/macOS/BSD.

### 📂 Five Core Kernel File System Calls (Unbuffered I/O via File Descriptors)
Standard pre-opened File Descriptors (FDs): \`0 = stdin\`, \`1 = stdout\`, \`2 = stderr\`.
1. **\`fd = open(path, flags, mode)\`:** Opens/creates file (\`O_RDONLY\`, \`O_WRONLY\`, \`O_RDWR\`, \`O_CREAT\`). Returns integer FD (or \`-1\` on error).
2. **\`n = read(fd, buf, count)\`:** Reads up to \`count\` bytes from \`fd\` into buffer \`buf\`. Returns bytes read (\`0\` = EOF).
3. **\`n = write(fd, buf, count)\`:** Writes \`count\` bytes from \`buf\` to \`fd\`.
4. **\`lseek(fd, offset, whence)\`:** Moves read/write offset pointer (\`SEEK_SET\`, \`SEEK_CUR\`, \`SEEK_END\`).
5. **\`close(fd)\`:** Releases file descriptor back to kernel table.

#### ✍️ Worked C Example (Copy File Using Raw System Calls):
\`\`\`c
#include <fcntl.h>
#include <unistd.h>
int main() {
  char buf[1024]; int n;
  int in = open("src.txt", O_RDONLY);
  int out = open("dst.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
  while ((n = read(in, buf, sizeof(buf))) > 0) write(out, buf, n);
  close(in); close(out);
  return 0;
}
\`\`\``
        },
        {
          title: "4.2 Process Creation/Termination (fork, exec, wait) & Memory Allocation",
          marks: "10 Marks",
          content: `### 🔄 Process Lifecycle System Calls: \`fork()\`, \`exec()\`, \`wait()\`, \`exit()\`
1. **\`pid_t pid = fork();\`**
   Clones the current process into an exact **Child Process** (copy-on-write memory). Returns **once in Parent** (child's PID > 0) and **once in Child** (returns **\`0\`**)! Returns \`-1\` on failure.
2. **\`execvp() / execl()\`:**
   Replaces the current process's code/data segments with a **brand-new program** (e.g., \`/bin/ls\`) while keeping the same PID!
3. **\`wait(&status)\`:**
   Suspends Parent until a child terminates and collects its exit code (prevents **Zombie** processes!).
4. **\`exit(status)\` / \`_exit()\`:**
   Terminates process cleanly, closes file descriptors, and notifies parent with \`SIGCHLD\`.

#### ✍️ Worked C Example: Fork + Exec + Wait Pattern (How Bash Runs Commands!)
\`\`\`c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main() {
  pid_t pid = fork();
  if (pid == 0) {
    char *args[] = {"ls", "-la", NULL};
    execvp("ls", args);  // Child becomes 'ls -la'
  } else if (pid > 0) {
    wait(NULL);          // Parent waits for child to finish
    printf("Child finished!\\n");
  }
  return 0;
}
\`\`\`

### 🧠 Process Monitoring, Signals & Dynamic Memory Allocation
- **States:** Running (\`R\`), Sleeping (\`S\`/\`D\`), Stopped (\`T\`), **Zombie (\`Z\`)** (child exited, parent didn't call \`wait()\`), **Orphan** (parent exited first; adopted by PID 1 \`systemd\`).
- **Commands:** \`ps aux\`, \`top\`, \`kill -9 PID\` (\`SIGKILL\`), \`nice -n 10 cmd\`.
- **Memory Allocation Handling:** Kernel expands process heap via **\`brk()\` / \`sbrk()\`** or maps anonymous pages via **\`mmap()\`**; C library **\`malloc()\` / \`calloc()\` / \`realloc()\` / \`free()\`** manage user-space heap chunks efficiently on top of those system calls!`
        }
      ]
    },

    // ==================== UNIT 5 ====================
    {
      unit: 5,
      title: "Linux Administration, Security, ACLs & Server Configuration",
      topics: [
        {
          title: "5.1 User/Group Management, Permissions (chmod/umask/SUID) & ACLs",
          marks: "10 Marks",
          content: `### 👥 User & Group Administration
- **\`/etc/passwd\`:** User details (\`disha:x:1000:1000:Disha:/home/disha:/bin/bash\`).
- **\`/etc/shadow\`:** Encrypted password hashes + aging rules (root-only).
- **\`/etc/group\`:** Secondary groups.
\`\`\`bash
sudo useradd -m -s /bin/bash rahul   # Add user + home directory
sudo passwd rahul                    # Set password
sudo usermod -aG sudo rahul          # Append user to sudo group
sudo userdel -r rahul                # Remove user + home dir
\`\`\`

### 🔐 File Permissions, \`umask\`, Special Bits & ACLs
- **\`r = 4, w = 2, x = 1\`** across User (\`u\`), Group (\`g\`), Others (\`o\`).
  \`chmod 755 app.sh\` → \`-rwxr-xr-x\` | \`chmod u+x,g-w file\`.
- **\`umask 022\`:** Subtracted from defaults: new files get \`666 − 022 = 644\`, new dirs get \`777 − 022 = 755\`.
- **Special Bits:** **SUID (\`4xxx\`)** runs binary as owner (e.g., \`passwd\`); **SGID (\`2xxx\`)** inherits folder group; **Sticky Bit (\`1xxx\`)** on \`/tmp\` prevents deleting others' files.
- **ACLs (Fine-grained permissions for extra users/groups):**
  - \`getfacl report.txt\` (view ACLs)
  - \`setfacl -m u:rahul:rw report.txt\` (grant Rahul read+write)
  - \`setfacl -x u:rahul report.txt\` (remove ACL entry)`
        },
        {
          title: "5.2 Configuring Linux Servers: Web (Apache/Nginx), Firewall, Proxy & DNS",
          marks: "7–10 Marks (Important Unit 5 Admin Topic!)",
          content: `### 🌐 1. Linux as a Web Server (Apache2 / Nginx)
- **Install & Manage Service:**
  \`\`\`bash
  sudo apt update && sudo apt install apache2 -y   # or nginx
  sudo systemctl enable --now apache2
  sudo systemctl status apache2
  \`\`\`
- **Configuration Files:** Site root typically \`/var/www/html/index.html\`; VirtualHost configs in \`/etc/apache2/sites-available/\` (Apache) or \`/etc/nginx/sites-available/\` (Nginx) listening on Port **80 (HTTP)** / **443 (HTTPS)**.

### 🛡️ 2. Linux as a Firewall (\`iptables\` / \`ufw\`)
Linux kernel includes **Netfilter** packet filtering controlled via \`iptables\` or simplified \`ufw\` (Uncomplicated Firewall):
\`\`\`bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp     # Permit SSH remote admin
sudo ufw allow 80,443/tcp # Permit HTTP & HTTPS traffic
sudo ufw enable && sudo ufw status verbose
\`\`\`

### 🔁 3. Linux as a Proxy Server (Squid) & DNS Server (BIND9)
- **Squid Proxy Server:** Caches web assets locally to save campus/office bandwidth and blocks prohibited URLs via ACL rules in \`/etc/squid/squid.conf\` (default Port **3128**).
  *ACL Example:* \`acl blocked dstdomain .socialsite.com\` → \`http_access deny blocked\`.
- **BIND9 DNS Server:** Resolves hostnames to IPs using forward & reverse zone files configured in \`/etc/bind/named.conf.local\` (\`A\`, \`MX\`, \`CNAME\`, \`NS\` records) on Port **53**.
- **Essential Networking Commands:** \`ip addr\` / \`ifconfig\`, \`ping\`, \`ss -tulnp\` / \`netstat\`, \`dig\` / \`nslookup\`, \`ssh user@host\`.`
        }
      ]
    }
  ];
})();
