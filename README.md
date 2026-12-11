# I Love Maker v3 — सेटअप गाइड

फोल्डर:
- `web/`  → PWA (GitHub Pages पर चढ़ाना है)
- `android/` → Android Studio प्रोजेक्ट (Kotlin) — असली "Open with" और APK के लिए

## 1) Firebase सेट करना (लॉगिन/रजिस्टर के लिए, मुफ़्त)
1. console.firebase.google.com → **Add project**।
2. **Build → Authentication → Get started → Sign-in method**: **Google** और **Email/Password** दोनों Enable करें।
3. **Build → Firestore Database → Create database**। फिर **Rules** में यह चिपकाकर Publish करें:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }
  }
}
```
4. **Project settings → Your apps → Web (</>)** → ऐप रजिस्टर करें → जो `firebaseConfig` दिखे उसकी कीमतें `web/js/firebase-config.js` में भरें।
5. **Authentication → Settings → Authorized domains** में `आपका-यूज़रनेम.github.io` जोड़ें।

## 2) PWA को GitHub Pages पर डालना
`web/` के अंदर की सारी फाइलें (फोल्डर `js` समेत) रिपॉज़िटरी की root में डालें → Settings → Pages → Branch `main` / root → Save।

## 3) Android ऐप (Open with + APK)
1. Android Studio में **Open** → `android` फोल्डर चुनें → Sync होने दें (Gradle 8.7 माँगे तो हाँ)।
2. Firebase में **Add app → Android**: package `com.mayank.ilovemaker`, SHA-1 डालें (Android Studio → Gradle पैनल → `app > Tasks > android > signingReport` से मिलेगा)।
3. Firebase → Authentication → Google → **Web client ID** कॉपी करके `app/src/main/res/values/strings.xml` में `web_client_id` की जगह चिपकाएँ।
4. `web/js/firebase-config.js` भरने के बाद `web/` की सारी फाइलें `android/app/src/main/assets/www/` में दोबारा कॉपी करें (web में कोई भी बदलाव करो तो यही करना है)।
5. फोन जोड़कर **Run ▶**। रिलीज़ के लिए **Build → Generate Signed Bundle/APK → APK**। वही APK GitHub **Releases** में डालें।

ऐप इंस्टॉल होने के बाद किसी भी PDF/Word/Excel/PPT/फोटो को दबाने पर **I Love Maker** "Open with" की सूची में आएगा। पहली बार "Always" चुनिए तो हर बार यही खुलेगा।
