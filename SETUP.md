# Wabyz Outfit — Setup Guide

## Prerequisites
- Node.js 20+
- Firebase CLI: `npm install -g firebase-tools`
- Vercel CLI: `npm install -g vercel`

## Environment Variables
Copy `.env.example` to `.env` and fill in:
- Firebase config from Firebase Console
- Gemini API key from Google AI Studio
- Cloud Function URL (after deploying functions)

## Development
```bash
npm install
npm run dev
```

## Deploy

### Web (Vercel)
```bash
npm run deploy:vercel
```

### Web (Firebase Hosting)
```bash
npm run deploy:firebase
```

### Cloud Functions
```bash
cd functions && npm install
npm run deploy:functions
```

### Android
```bash
npm run cap:add:android   # first time only
npm run cap:sync          # after each build
npm run cap:open          # open in Android Studio
```
