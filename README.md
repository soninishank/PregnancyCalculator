# 🌸 Period Calendar & Tracker (Holistic Health Platform)

A professional, feature-rich, and beautiful women's health application built with React Native and Expo. It supports period tracking, fertility (TTC), and pregnancy journeys with a premium aesthetic and system-level integrations.

---

## ✨ Key Features

### 🔄 Multi-Mode Support
Seamlessly switch between different health journeys in Settings:
- **Period Tracker**: Daily cycle management with smart prediction.
- **Fertility (TTC)**: Precision logs for conception (BBT, Cervical Mucus).
- **Pregnancy Journey**: Weekly milestones, fruit-size comparisons, and kick counters.

### 🧘‍♀️ Cycle Syncing
Personalized lifestyle, nutrition, and workout recommendations tailored to your current hormonal phase (Menstrual, Follicular, Ovulatory, Luteal).

### 🔒 Privacy-First
- **Biometric Lock**: Secure your data with FaceID or Fingerprint.
- **Local Storage**: Your sensitive data never leaves your device.

### 💼 Professional Tools
- **PDF Medical Reports**: Export your cycle history for doctor visits.
- **Smart Notifications**: Reminders for upcoming periods.
- **Haptic Feedback**: Premium tactile UX for all interactions.
- **Dark Mode**: Beautiful system-native dark theme support.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/expo-go) app on your physical device (optional, for testing on real hardware)

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd womens_tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run start
```

Once the development server is running, you can:
- **iOS**: Press `i` to open in the iOS Simulator (macOS only).
- **Android**: Press `a` to open in the Android Emulator or a connected device.
- **Physical Device**: Scan the QR code shown in the terminal with your **Expo Go** app (Android) or **Camera App** (iOS).

### 🧪 QA & Testing

To ensure the reliability of the cycle and pregnancy calculations, you can run the following commands:

- **Run Tests**:
  ```bash
  npm test
  ```
- **Run Linting**:
  ```bash
  npm run lint
  ```

### 🛠 Automation & Deployment

I've added professional-grade scripts to streamline your workflow:

- **Full Verification** (Lint + Logic Tests):
  ```bash
  npm run verify
  ```
- **Local Deployment to Android** (Verify + Native Run):
  ```bash
  npm run deploy:android
  ```

---

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React Native](https://lucide.dev/)
- **Charts**: [React Native Chart Kit](https://github.com/indiespirit/react-native-chart-kit)
- **Auth**: [Expo Local Authentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/)
- **Localization**: [i18next](https://www.i18next.com/)

---

## 📱 Project Structure

- `src/screens`: Main application screens (Dashboard, Calendar, Insights, Settings, Onboarding).
- `src/store`: Global state management with Zustand.
- `src/utils`: Business logic for predictions, pregnancy math, PDF generation, and haptics.
- `src/components`: Reusable UI components like the Logging Modal.

---

## ⚖️ Privacy Disclaimer
All health data is stored locally on the user's device using AsyncStorage. No personal health information is transmitted to external servers.
# PregnancyCalculator
