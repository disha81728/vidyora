# 📱 Web & Android App Setup Guide (RGPV Study App)

Your app runs **both on the Web (Desktop + Mobile Browser)** and can be installed or compiled as an **Android App** from the same codebase!

---

## 🌐 Option 1: Run on Web / Phone Right Now (PWA — Zero Build Tools!)

1. **Desktop browser:** Open `index.html` directly, OR run a local HTTP server:
   - With Python: `python -m http.server 8080`
   - With VS Code: click **"Go Live"** (Live Server extension)
2. **Android phone (Install like a native app with offline support):**
   - Serve the folder over Wi-Fi (`http://YOUR_PC_IP:8080`) or host free on GitHub Pages / Netlify.
   - Open the URL in **Google Chrome** on Android.
   - Tap **⋮ Menu** → **Install App** / **Add to Home Screen**.
   - Launch from your home screen — works **offline** via Service Worker (`sw.js`) and PWA icons (`icons/icon-192.png`, `icons/icon-512.png`)!

> 💡 Use **Analytics → Export Backup / Import Backup** anytime to transfer your progress, flashcards SRS, notes, and bookmarks between PC and phone.

---

## 📦 Option 2: Build a Real Android `.apk` File (Capacitor)

### Prerequisites (Install once)
1. **Node.js (LTS)** — https://nodejs.org
2. **Android Studio** (includes Android SDK & Java JDK) — https://developer.android.com/studio

### Step-by-Step Build Commands
```bash
cd C:\Users\DISHA\.gemini\antigravity\scratch\RGPV_StudyApp

# 1. Initialize npm and install Capacitor
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Initialize Capacitor pointing at this folder
npx cap init "RGPV Study App" "com.rgpv.studyapp" --web-dir="."

# 3. Create Android project & sync files
npx cap add android
npx cap sync android

# 4. Open in Android Studio
npx cap open android
```

### Generate the `.apk` in Android Studio
1. Wait for Gradle sync to finish.
2. Click **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
3. Once complete, click **locate** — your APK is at:
   `android/app/build/outputs/apk/debug/app-debug.apk`
4. Transfer `app-debug.apk` to your Android phone and tap to install!

### Updating the APK Later
Whenever you edit notes/quizzes/UI:
```bash
npx cap sync android
# Then rebuild APK in Android Studio
```
