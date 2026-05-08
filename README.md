# 🛰️ SpacePulse AI Dashboard

SpacePulse AI Dashboard is a premium, production-grade React application that provides real-time International Space Station (ISS) tracking, latest technology/space news, and an AI-powered assistant restricted to dashboard telemetry.

![SpacePulse Dashboard Mockup](https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200)

## 🚀 Features

### 1. ISS Live Tracking
- **Real-time Position:** Fetches ISS location every 15 seconds.
- **Trajectory Path:** Visualizes the orbital path on an interactive dark-themed map.
- **Speed Calculation:** Uses the Haversine formula to calculate orbital velocity in km/h.
- **Astronaut Data:** Displays the current crew members aboard the ISS.
- **Reverse Geocoding:** Identifies the nearest landmass or ocean below the station.

### 2. News Dashboard
- **Category Filtering:** Browse news across Technology, Space, AI, and Science.
- **Search & Sort:** Instantly search through articles.
- **Modern UI:** Glassmorphism cards with lazy loading and hover animations.

### 3. AI Chatbot
- **Context-Aware:** Restricted to answering questions based on live ISS data and news.
- **Mistral 7B Powered:** Uses the `Mistral-7B-Instruct-v0.2` model via Hugging Face Inference API.
- **Futuristic UI:** Floating chat interface with typing indicators and auto-scroll.

### 4. Data Visualizations
- **Velocity Chart:** Real-time line chart showing ISS speed fluctuations.
- **News Distribution:** Pie chart visualizing content across categories.

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **State Management:** Zustand (with Persistence)
- **Animations:** Framer Motion
- **Maps:** Leaflet.js & React-Leaflet
- **Charts:** Recharts
- **AI:** Hugging Face Inference API
- **Notifications:** React Hot Toast

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd SpacePulse-AI-Dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_NEWS_API_KEY=your_news_api_key
   VITE_AI_TOKEN=your_hf_token
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```

## 🌐 Deployment (Vercel)

The project is optimized for Vercel deployment.

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` to deploy.
3. Ensure you add the environment variables in the Vercel Dashboard.

## 📜 License

MIT License. Built for educational and research purposes.
