# iNotebook Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend) - RECOMMENDED

#### Step 1: Prepare Backend for Deployment

1. **Create a MongoDB Atlas Account** (Free tier available)
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a new cluster
   - Get your connection string
   - Whitelist all IPs (0.0.0.0/0) for access

2. **Update backend files**:

Create `backend/.env` file:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=Mohitisagoodboy
PORT=8000
```

Update `backend/db.js`:
```javascript
const mongoose = require('mongoose');
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/inotebook";

const connectToMongo = async () => {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');
}

module.exports = connectToMongo;
```

Update `backend/index.js` port:
```javascript
const port = process.env.PORT || 8000;
```

3. **Deploy Backend to Render**:
   - Go to https://render.com and sign up
   - Click "New +" → "Web Service"
   - Connect your GitHub repository (you'll need to push code to GitHub first)
   - Select the `backend` folder
   - Configure:
     - Name: inotebook-backend
     - Environment: Node
     - Build Command: `npm install`
     - Start Command: `node index.js`
     - Add Environment Variables:
       - `MONGODB_URI`: your MongoDB Atlas connection string
       - `JWT_SECRET`: Mohitisagoodboy
   - Click "Create Web Service"
   - Copy the deployed URL (e.g., https://inotebook-backend.onrender.com)

#### Step 2: Deploy Frontend to Vercel

1. **Update API URLs in frontend**:
   
Create `src/config.js`:
```javascript
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
```

Update all fetch calls in:
- `src/context/notes/NoteState.js`
- `src/components/Login.js`
- `src/components/Signup.js`

Replace `http://localhost:8000` with `${API_URL}` and import `API_URL` from config.

2. **Deploy to Vercel**:
   - Go to https://vercel.com and sign up
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Create React App
     - Root Directory: ./
     - Environment Variables:
       - `REACT_APP_API_URL`: your Render backend URL
   - Click "Deploy"

---

### Option 2: Deploy Both to Heroku

1. **Install Heroku CLI**:
```bash
brew install heroku/brew/heroku
heroku login
```

2. **Create Heroku Apps**:
```bash
# For Backend
cd backend
heroku create inotebook-backend-yourname
heroku addons:create mongolab:sandbox
heroku config:set JWT_SECRET=Mohitisagoodboy
git init
git add .
git commit -m "Backend deployment"
heroku git:remote -a inotebook-backend-yourname
git push heroku main

# For Frontend
cd ..
heroku create inotebook-frontend-yourname
heroku config:set REACT_APP_API_URL=https://inotebook-backend-yourname.herokuapp.com
git add .
git commit -m "Frontend deployment"
git push heroku main
```

---

### Option 3: Deploy to Railway

1. Go to https://railway.app
2. Sign up and create new project
3. Add MongoDB database
4. Deploy backend:
   - Connect GitHub repo
   - Select backend folder
   - Add environment variables
5. Deploy frontend:
   - Create new service
   - Connect GitHub repo
   - Add REACT_APP_API_URL variable

---

## 📋 Pre-Deployment Checklist

- [ ] Push code to GitHub
- [ ] Set up MongoDB Atlas account
- [ ] Update all API URLs to use environment variables
- [ ] Test backend endpoints
- [ ] Update CORS settings in backend to allow your frontend domain
- [ ] Create .env files with proper values
- [ ] Add .env to .gitignore
- [ ] Build and test locally: `npm run build`

---

## 🔧 Quick GitHub Setup

```bash
cd /Users/mohityadav/Desktop/inotebook2
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/inotebook.git
git push -u origin main
```

---

## 🌐 Update CORS for Production

In `backend/index.js`, update CORS:

```javascript
const allowedOrigins = [
  'http://localhost:3000',
  'https://your-frontend-domain.vercel.app'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
```

---

## 🎉 Post-Deployment

After deployment:
1. Test signup functionality
2. Test login functionality
3. Test CRUD operations on notes
4. Test dark mode persistence
5. Test on mobile devices

---

## 💡 Tips

- Use environment variables for all sensitive data
- Enable GitHub Actions for automatic deployments
- Set up monitoring (e.g., Sentry for error tracking)
- Add a custom domain
- Enable HTTPS
- Set up database backups

---

## 🆘 Common Issues

**Issue**: CORS errors
**Solution**: Make sure backend CORS includes your frontend domain

**Issue**: MongoDB connection fails
**Solution**: Check if IP is whitelisted in MongoDB Atlas

**Issue**: Environment variables not working
**Solution**: Restart the deployed service after adding variables

**Issue**: Build fails
**Solution**: Check Node version compatibility and run `npm install` locally first
