# War on Ground v1.0.0

A high-octane battle royale shooter inspired by Free Fire, featuring 3D combat, loot systems, and AI enemies. Built with React, Three.js, and Firebase.

## 🚀 Features
- **3D Game Engine**: Custom Three.js implementation with 360° camera and dual PC/Mobile controls.
- **Real-time Backend**: Powered by Firebase Firestore for player stats and match history.
- **Authentication**: Secure Google Sign-in via Firebase Auth.
- **Mobile Optimized**: Includes a virtual joystick and touch-swipe camera controls.
- **PC Controls**: Standard WASD + Mouse movement with pointer lock.

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS
- **3D Rendering**: Three.js
- **Animations**: Motion (framer-motion)
- **Backend**: Firebase (Auth, Firestore)
- **Icons**: Lucide React

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd war-on-ground
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔑 Configuration

### Firebase
The project is pre-configured with Firebase. The configuration is stored in `firebase-applet-config.json`. This file is automatically loaded by `src/firebase.ts`.

### Environment Variables
Create a `.env` file in the root directory based on `.env.example`:
- `GEMINI_API_KEY`: Your Google Gemini API key (required for AI features).
- `APP_URL`: The URL where the app is hosted.

## 🚀 Deployment

### Vercel
This project is optimized for Vercel. Simply import the repository and it will detect the Vite build settings. Ensure you add your `GEMINI_API_KEY` to the project environment variables in the Vercel dashboard.

### GitHub
You can push this project directly to GitHub. All necessary configurations for the game logic and Firebase integration are included in the source code.

## 🎮 Controls
- **PC**: WASD to move, Mouse to look, Space to jump, Click to shoot.
- **Mobile**: Left joystick to move, Right-side swipe to look, Crosshair button to shoot.

## 📜 License
Apache-2.0
