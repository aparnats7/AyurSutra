# ⚡ AyurSutra - Quick Start

Get AyurSutra running in 5 minutes!

## Prerequisites
- Node.js installed
- MongoDB running (local or Atlas)

## 🚀 Quick Setup

### 1. Backend Setup (Terminal 1)
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run seed
npm run dev
```

### 2. Frontend Setup (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```

### 3. Access Application
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Patient** | rahul@ayursutra.com | password123 |
| **Doctor** | meera@ayursutra.com | password123 |
| **Therapist** | rajesh@ayursutra.com | password123 |
| **Admin** | admin@ayursutra.com | password123 |

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ayursutra
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## ✅ Verify Installation

1. **Backend Health Check**
   - Visit: http://localhost:5000
   - Should see: `{"message":"AyurSutra API is running 🌿","status":"healthy"}`

2. **Frontend Check**
   - Visit: http://localhost:5173
   - Should see: AyurSutra homepage

3. **Database Check**
   ```bash
   mongo
   use ayursutra
   db.users.count()  # Should return 8
   ```

## 🎯 Test Features

### As Patient (rahul@ayursutra.com)
1. Login → Patient Dashboard
2. Click "Health Assessment"
3. Complete 3-step form
4. View personalized recommendations
5. Book consultation with doctor

### As Doctor (meera@ayursutra.com)
1. Login → Doctor Dashboard
2. View appointments
3. Confirm pending appointments
4. View therapy sessions

### As Admin (admin@ayursutra.com)
1. Login → Admin Dashboard
2. View system statistics
3. Manage users
4. View all data

## 🐛 Common Issues

**MongoDB Connection Error:**
```bash
# Start MongoDB
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

**Port Already in Use:**
```bash
# Change PORT in backend/.env to 5001
# Update VITE_API_URL in frontend/.env
```

**Dependencies Error:**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Full Documentation

- **Setup Guide:** See SETUP_GUIDE.md
- **Deployment:** See DEPLOYMENT.md
- **Features:** See README.md
- **Summary:** See PROJECT_SUMMARY.md

## 🎉 You're Ready!

Start building with AyurSutra! 🌿
