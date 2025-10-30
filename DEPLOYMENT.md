# 🚀 AyurSutra Deployment Guide

Complete guide for deploying AyurSutra to production.

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] MongoDB Atlas database created
- [ ] Security best practices implemented
- [ ] API endpoints tested
- [ ] Frontend build tested

## Backend Deployment

### Option 1: Deploy to Render

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` directory

3. **Configure Service**
   ```
   Name: ayursutra-backend
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ayursutra
   JWT_SECRET=your_production_secret_key_here
   NODE_ENV=production
   PORT=5000
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note your backend URL: `https://ayursutra-backend.onrender.com`

### Option 2: Deploy to Railway

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure**
   - Select backend directory
   - Add environment variables (same as above)
   - Deploy

### Option 3: Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login and Create App**
   ```bash
   heroku login
   cd backend
   heroku create ayursutra-backend
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set MONGO_URI="your_mongodb_uri"
   heroku config:set JWT_SECRET="your_secret"
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## Frontend Deployment

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Configure Environment Variables**
   - Go to Vercel dashboard
   - Select your project
   - Settings → Environment Variables
   - Add: `VITE_API_URL=https://your-backend-url.com/api`

5. **Redeploy**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Configure**
   - Site settings → Environment variables
   - Add: `VITE_API_URL=https://your-backend-url.com/api`

### Option 3: Manual Deployment

1. **Build**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload**
   - Upload `dist` folder to your hosting
   - Configure environment variables
   - Set up redirects for SPA routing

## MongoDB Atlas Setup

1. **Create Cluster**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create free cluster
   - Choose region closest to your users

2. **Database Access**
   - Create database user
   - Set username and password
   - Grant read/write permissions

3. **Network Access**
   - Add IP address: `0.0.0.0/0` (allow all)
   - Or add specific IPs for better security

4. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password

5. **Seed Production Database**
   ```bash
   # Update .env with production MongoDB URI
   npm run seed
   ```

## Post-Deployment Steps

### 1. Test All Features
- [ ] User registration and login
- [ ] Patient dashboard and assessment
- [ ] Doctor dashboard and appointments
- [ ] Therapist dashboard and sessions
- [ ] Admin dashboard and management
- [ ] All API endpoints

### 2. Security Hardening

**Backend:**
```javascript
// Add rate limiting
npm install express-rate-limit

// Add helmet for security headers
npm install helmet

// Add input validation
npm install express-validator
```

**Environment Variables:**
- Use strong JWT secret (32+ characters)
- Use strong MongoDB password
- Never commit .env files

### 3. Performance Optimization

**Frontend:**
- Enable gzip compression
- Optimize images
- Lazy load components
- Use CDN for static assets

**Backend:**
- Add database indexes
- Implement caching (Redis)
- Use compression middleware

### 4. Monitoring

**Backend Monitoring:**
```bash
# Add logging
npm install winston

# Add error tracking
npm install @sentry/node
```

**Uptime Monitoring:**
- Use UptimeRobot
- Use Pingdom
- Set up alerts

### 5. Backup Strategy

**MongoDB Atlas:**
- Enable automatic backups
- Set backup frequency
- Test restore process

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ayursutra
JWT_SECRET=your_super_secret_production_key_min_32_chars
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.com/api
```

## Custom Domain Setup

### Backend (Render/Railway)
1. Go to settings
2. Add custom domain
3. Update DNS records (CNAME)
4. Enable SSL

### Frontend (Vercel/Netlify)
1. Go to domain settings
2. Add custom domain
3. Update DNS records
4. SSL automatically configured

## SSL/HTTPS

All modern hosting platforms provide free SSL certificates:
- Render: Automatic
- Railway: Automatic
- Vercel: Automatic
- Netlify: Automatic
- Heroku: Free with ACM

## Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to production
        run: |
          # Add deployment commands
```

## Troubleshooting

### Common Issues

**CORS Errors:**
```javascript
// backend/server.js
app.use(cors({
  origin: ['https://your-frontend-url.com'],
  credentials: true
}));
```

**Build Failures:**
- Check Node.js version compatibility
- Verify all dependencies are in package.json
- Check build logs for specific errors

**Database Connection Issues:**
- Verify MongoDB URI format
- Check IP whitelist in Atlas
- Verify database user credentials

**Environment Variables Not Working:**
- Redeploy after adding variables
- Check variable names (case-sensitive)
- Verify no trailing spaces

## Rollback Strategy

### Vercel/Netlify
- Go to deployments
- Select previous deployment
- Click "Promote to Production"

### Render/Railway
- Go to deployments
- Rollback to previous version

## Cost Estimation

### Free Tier (Development/Small Projects)
- MongoDB Atlas: Free (512MB)
- Render/Railway: Free tier available
- Vercel/Netlify: Free tier generous

### Paid Tier (Production)
- MongoDB Atlas: $9-25/month
- Backend Hosting: $7-25/month
- Frontend Hosting: Free-$20/month
- **Total: ~$15-70/month**

## Production Checklist

- [ ] MongoDB Atlas configured
- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (optional)
- [ ] Database seeded with initial data
- [ ] All features tested in production
- [ ] Error tracking enabled
- [ ] Monitoring set up
- [ ] Backup strategy implemented
- [ ] Documentation updated

## Support

For deployment issues:
1. Check hosting platform documentation
2. Review deployment logs
3. Verify environment variables
4. Test API endpoints individually
5. Check browser console for frontend errors

---

🎉 Congratulations on deploying AyurSutra!
