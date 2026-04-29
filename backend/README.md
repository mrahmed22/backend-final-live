# URAAN CAREER - Career Guidance Platform

## 🚀 Quick Start

### Option 1: One-Click Startup (Recommended)
Double-click `start-full-system.bat` - it handles everything automatically!

### Option 2: Manual Startup
```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## 🌐 Access Your Application

- **Frontend:** http://localhost:3000/ (or next available port)
- **Backend API:** http://localhost:5000/

## 🤖 Features

- ✅ Career assessments and roadmaps
- ✅ Scholarship recommendations
- ✅ AI-powered chatbot (Gemini) for career guidance
- ✅ User authentication
- ✅ Responsive design with dark mode

## 🔧 Troubleshooting

### Port Conflicts
If you see "Port XXXX already in use":
1. Run `start-full-system.bat` (handles conflicts automatically)
2. Or manually: `netstat -ano | findstr :PORT_NUMBER` then `taskkill /PID XXXX /F`

### Build Issues
```bash
# Frontend
cd frontend && npm install && npm run build

# Backend
cd backend && npm install && npm start
```

## 📁 Project Structure

```
URAAN CAREER/
├── backend/          # Node.js/Express API
├── frontend/         # React/Vite application
├── start-full-system.bat  # One-click startup
└── README.md         # This file
```

## 🎯 What's Working

- ✅ Frontend builds and runs
- ✅ Backend API with Gemini AI
- ✅ MongoDB database connection
- ✅ Automatic port conflict resolution
- ✅ All imports fixed
- ✅ Tailwind CSS configured

## 📞 Support

Your URAAN CAREER platform is now fully operational! 🎉