# Smart BP Doctor - Premium AI Healthcare App

Smart BP Doctor is a state-of-the-art, AI-powered healthcare application designed to monitor blood pressure, diabetes, heart rate, and overall health. It features a premium, hospital-grade UI with glassmorphism design and smooth animations.

## 🚀 Features

- **AI Doctor Assistant**: GPT-4o powered chatbot for medical guidance and symptom detection.
- **AI Food Analyzer**: Upload photos of food to get calorie and sugar risk analysis.
- **Health Tracking**: Comprehensive logging for BP, Sugar, Heart Rate, and BMI.
- **Premium UI**: Apple-level design with Dark/Light mode support.
- **Multi-language**: Support for English, Tamil, and Sinhala.
- **Emergency System**: SOS button with live location sharing.
- **Secure**: Biometric login, Firebase Auth, and encrypted health data.

## 🛠 Tech Stack

- **Frontend**: React Native (Expo), NativeWind (Tailwind), Expo Router.
- **Backend**: Node.js, Express.js.
- **Database**: Firebase (Firestore & Auth).
- **AI**: OpenAI API (GPT-4o & Vision).
- **Charts**: React Native Chart Kit.

## 📦 Project Structure

```text
smart-bp-doctor/
├── frontend/             # React Native Mobile App
│   ├── app/              # Expo Router Screens
│   ├── components/       # Reusable UI Components
│   ├── services/         # Firebase & API Integration
│   └── store/            # State Management (Zustand)
└── backend/              # Express.js API
    ├── src/controllers/  # Business Logic
    ├── src/routes/       # API Endpoints
    └── src/config/       # Middleware & Config
```

## 🛠 Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. Create a `.env` file based on `.env.example`.
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npx expo start`

## 📄 License
This project is for demonstration purposes. AI advice is not a replacement for professional medical care.
