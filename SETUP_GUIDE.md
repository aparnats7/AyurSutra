# 🔧 AyurSutra Setup Guide

Complete step-by-step guide to set up and run the AyurSutra application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Either:
  - Local MongoDB installation - [Download](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas account (free) - [Sign up](https://www.mongodb.com/cloud/atlas/register)
- **Git** - [Download](https://git-scm.com/downloads)
- **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

## Step 1: MongoDB Setup

### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   sudo systemctl start mongod
   ```
3. MongoDB will run on `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/ayursutra?retryWrites=true&w=majority
   ```

## Step 2: Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Copy the example file
   cp .env.example .env
   ```

4. **Configure .env file**
   Open `.env` and update:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ayursutra
   # OR for MongoDB Atlas:
   # MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ayursutra
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```
   This will create demo data including:
   - Admin, Doctor, Therapist, and Patient accounts
   - Sample therapies and appointments
   - Inventory items
   - Articles and recommendations

6. **Start the backend server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # OR production mode
   npm start
   ```

7. **Verify backend is running**
   - Open browser to `http://localhost:5000`
   - You should see: `{"message":"AyurSutra API is running 🌿","status":"healthy"}`

## Step 3: Frontend Setup

1. **Open new terminal and navigate to frontend**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   The `.env` file should already exist with:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Open browser to `http://localhost:5173`
   - You should see the AyurSutra homepage

## Step 4: Test the Application

### Login with Demo Accounts

1. **Patient Account**
   - Email: `rahul@ayursutra.com`
   - Password: `password123`
   - Access: Patient dashboard, assessments, recommendations

2. **Doctor Account**
   - Email: `meera@ayursutra.com`
   - Password: `password123`
   - Access: Doctor dashboard, appointments, patient management

3. **Therapist Account**
   - Email: `rajesh@ayursutra.com`
   - Password: `password123`
   - Access: Therapist dashboard, session management

4. **Admin Account**
   - Email: `admin@ayursutra.com`
   - Password: `password123`
   - Access: Admin dashboard, user management, system reports

### Test Key Features

1. **As Patient:**
   - Complete health assessment
   - View AI recommendations
   - Book a consultation
   - Browse therapies

2. **As Doctor:**
   - View appointments
   - Confirm/manage appointments
   - View therapy sessions

3. **As Therapist:**
   - View scheduled sessions
   - Mark sessions as complete

4. **As Admin:**
   - View dashboard statistics
   - Manage users
   - View all system data

## Troubleshooting

### Backend Issues

**Problem: MongoDB connection error**
```
Solution:
- Verify MongoDB is running
- Check MONGO_URI in .env file
- For Atlas: verify IP whitelist and credentials
```

**Problem: Port 5000 already in use**
```
Solution:
- Change PORT in .env to another port (e.g., 5001)
- Update VITE_API_URL in frontend/.env accordingly
```

**Problem: JWT authentication errors**
```
Solution:
- Ensure JWT_SECRET is set in .env
- Clear browser localStorage and login again
```

### Frontend Issues

**Problem: API connection errors**
```
Solution:
- Verify backend is running on port 5000
- Check VITE_API_URL in frontend/.env
- Check browser console for CORS errors
```

**Problem: Build errors**
```
Solution:
- Delete node_modules and package-lock.json
- Run npm install again
- Clear npm cache: npm cache clean --force
```

### Database Issues

**Problem: Seed script fails**
```
Solution:
- Ensure MongoDB is running
- Drop existing database: use ayursutra; db.dropDatabase()
- Run seed script again
```

## Development Tips

### Hot Reload
- Backend: Uses nodemon for auto-restart on file changes
- Frontend: Vite provides instant hot module replacement

### Database Management
```bash
# View MongoDB data
mongo  # or mongosh for newer versions
use ayursutra
db.users.find()
db.patients.find()
```

### API Testing
Use tools like:
- Postman
- Thunder Client (VS Code extension)
- curl commands

Example:
```bash
# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"rahul@ayursutra.com","password":"password123"}'
```

## Production Deployment

### Backend (Heroku/Railway/Render)
1. Create account on hosting platform
2. Connect GitHub repository
3. Set environment variables:
   - MONGO_URI (MongoDB Atlas)
   - JWT_SECRET
   - NODE_ENV=production
4. Deploy

### Frontend (Vercel/Netlify)
1. Build frontend:
   ```bash
   npm run build
   ```
2. Set environment variable:
   - VITE_API_URL=https://your-backend-url.com/api
3. Deploy dist folder

## Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

## Support

For issues or questions:
1. Check this setup guide
2. Review error messages carefully
3. Check browser console and terminal logs
4. Verify all environment variables are set correctly

---

Happy coding! 🌿
