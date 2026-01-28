# 🏠 HomeBase - Deployment Ready

Complete household management app with separate frontend and backend for easy deployment.

## 📁 Repository Structure

```
homebase-deployment/
├── frontend/          # Next.js app → Deploy to Netlify
├── backend/           # Database & API → Supabase + Fly.io
└── README.md         # This file
```

## 🚀 Quick Start Deployment

### 1️⃣ Push to GitHub

```bash
# In this directory
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/homebase.git
git push -u origin main
```

### 2️⃣ Setup Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create account
2. Click "New Project"
3. Name: `homebase`, Set password
4. Wait for database to provision (~2 min)
5. Go to SQL Editor
6. Copy `backend/supabase-schema.sql` and run it
7. Go to Settings → API, copy:
   - Project URL
   - `anon` public key

### 3️⃣ Deploy Frontend to Netlify (5 minutes)

1. Go to [netlify.com](https://netlify.com) and login with GitHub
2. Click "Add new site" → "Import an existing project"
3. Choose your GitHub repository
4. Set base directory: `frontend`
5. Build command: `npm run build` (auto-detected)
6. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
   NEXT_PUBLIC_SITE_URL=https://your-app.netlify.app
   ```
7. Click "Deploy site"
8. Wait 2-3 minutes for build

### 4️⃣ Configure Supabase Auth

1. In Supabase Dashboard → Authentication → URL Configuration
2. Set Site URL: `https://your-app.netlify.app`
3. Add Redirect URLs: `https://your-app.netlify.app/**`

### 5️⃣ Test Your App! 🎉

Visit your Netlify URL and:
- Sign up for an account
- Create a household
- Add some groceries
- Create a task
- Add a calendar event
- Open in another browser/device and see real-time sync!

## 📚 Detailed Guides

- **Frontend**: See `frontend/README.md` for Netlify deployment details
- **Backend**: See `backend/README.md` for Supabase and Fly.io setup

## 🔧 Local Development

### Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
# Add your Supabase credentials
npm run dev
```

Visit http://localhost:3000

### Backend (Optional API)
```bash
cd backend/api
npm install
cp ../.env.example .env
# Add your Supabase credentials
npm run dev
```

API runs on http://localhost:3001

## 🌐 Architecture

```
┌─────────────┐
│   Users     │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  Netlify (Frontend) │ ← Next.js App
│  your-app.netlify   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Supabase (Backend) │ ← PostgreSQL + Realtime
│  Database + Auth    │
└─────────────────────┘
       ▲
       │
┌──────┴──────────────┐
│  Fly.io (Optional)  │ ← Custom API endpoints
│  Custom API Server  │
└─────────────────────┘
```

## 💰 Costs

### Free Tier (Perfect for Starting)
- **Netlify**: 100GB bandwidth/month (FREE)
- **Supabase**: 500MB database, 1GB storage (FREE)
- **Fly.io**: $5/month credit (covers small API) (FREE for hobby)
- **Domain**: $12/year (optional)

**Total: $0-12/year** ✅

### When You Scale
- Netlify Pro: $19/month (if you exceed free limits)
- Supabase Pro: $25/month (8GB database, 100GB bandwidth)
- Fly.io: ~$5-10/month for small API

## 🔐 Security Checklist

Before going live:

- [ ] Changed all default passwords
- [ ] Environment variables set in Netlify (not in code)
- [ ] Supabase RLS policies enabled (already done in schema)
- [ ] HTTPS enabled (automatic on Netlify)
- [ ] Auth redirect URLs configured in Supabase
- [ ] Service role key kept secret (never in frontend)

## 🐛 Troubleshooting

### Build fails on Netlify
- Check build logs in Netlify dashboard
- Verify environment variables are set
- Try clearing cache and rebuilding

### Can't sign up/login
- Check Supabase Auth is enabled
- Verify Site URL in Supabase settings
- Check redirect URLs match your Netlify URL

### Real-time not working
- Enable replication in Supabase Database settings
- Check browser console for errors
- Verify Supabase project is active (not paused)

### Database connection issues
- Verify Supabase URL and anon key are correct
- Check Supabase project status
- Ensure schema was run successfully

## 📱 PWA Installation

Your app is a Progressive Web App! Users can:
1. Visit your Netlify URL on mobile
2. Tap "Share" → "Add to Home Screen"
3. App installs like a native app
4. Works offline (with cached data)

## 🚀 Going to Production

### Before Launch
1. Get custom domain (optional but recommended)
2. Set up monitoring (Netlify Analytics or Google Analytics)
3. Test on multiple devices and browsers
4. Have friends/family test
5. Set up error tracking (Sentry)

### After Launch
1. Monitor Netlify bandwidth
2. Check Supabase database size
3. Watch for errors in logs
4. Collect user feedback
5. Plan for scaling if needed

## 📊 Monitoring

### Netlify
- Dashboard shows deploys, bandwidth, errors
- Analytics available on Pro plan
- Build logs for debugging

### Supabase
- Database size and connections
- API usage
- Auth activity
- Realtime connections

### Fly.io (if used)
- API response times
- Error rates
- Memory/CPU usage

## 🔄 Updates & Maintenance

### Deploying Updates
```bash
git add .
git commit -m "Update: description"
git push
```

Netlify automatically deploys on push to `main`!

### Database Migrations
1. Write new migration in `backend/migrations/`
2. Test locally
3. Run in Supabase SQL Editor
4. Document changes

## 📞 Support

- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Fly.io**: [fly.io/docs](https://fly.io/docs)

## 🎯 Next Steps

1. [ ] Push code to GitHub
2. [ ] Create Supabase project
3. [ ] Run database schema
4. [ ] Deploy to Netlify
5. [ ] Configure Auth
6. [ ] Test the app
7. [ ] Share with your household!

---

**Made with ❤️ for couples managing their home together**

**Ready to deploy in under 15 minutes!**
