# Quick Start Guide

## 🚀 Setup (5 Minutes)

### 1. Get VideoSDK Credentials
1. Visit https://app.videosdk.live/
2. Sign up / Login
3. Go to **API Keys** section
4. Copy your **API Key** and **Secret**

### 2. Configure Environment
```bash
# Copy the example env file
cp .env.example .env
```

Edit `.env` file:
```env
VITE_VIDEOSDK_API_KEY=your_api_key_here
VITE_VIDEOSDK_API_SECRET=your_api_secret_here
```

### 3. Install & Run
```bash
npm install
npm run dev
```

Open http://localhost:3000

## 🎮 Test Features

### Room Switching Test
1. **Tab 1:** Join as "Alice"
2. **Tab 2:** Join as "Bob"  
3. **Tab 1:** Click "Switch to Room B"
4. Alice moves to Room B ✅

### Media Relay Test
1. **Tab 1:** Join Room A as "Alice"
2. **Tab 2:** Join Room A as "Bob"
3. **Tab 1:** Click "Start Media Relay"
4. **Tab 3:** Join Room B as "Charlie"
5. Charlie sees Alice's stream ✅

## 📚 Full Documentation

See [README.md](./README.md) for complete details.
