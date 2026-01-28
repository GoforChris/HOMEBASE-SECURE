# 🚀 Deployment Checklist

Follow these steps in order for a smooth deployment!

## Pre-Deployment ✅

- [ ] You have a GitHub account
- [ ] You have a Netlify account (free)
- [ ] You have a Supabase account (free)
- [ ] Code is ready in this repository

## Step 1: GitHub Setup (5 minutes)

- [ ] Open terminal in `homebase-deployment` folder
- [ ] Run: `git init`
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Initial commit"`
- [ ] Create repo on GitHub.com
- [ ] Run: `git remote add origin YOUR_REPO_URL`
- [ ] Run: `git push -u origin main`
- [ ] Verify files are on GitHub

## Step 2: Supabase Setup (10 minutes)

- [ ] Go to supabase.com and sign up
- [ ] Click "New Project"
- [ ] Fill in:
  - Organization: (select or create)
  - Name: `homebase`
  - Database Password: (create strong password, SAVE IT!)
  - Region: (choose closest to you)
- [ ] Wait for database to finish setting up (~2-3 minutes)
- [ ] Go to SQL Editor
- [ ] Open `backend/supabase-schema.sql` from this repo
- [ ] Copy entire file
- [ ] Paste into SQL Editor
- [ ] Click "Run"
- [ ] Verify: Should see "Success. No rows returned"
- [ ] Go to Settings → API
- [ ] Copy and save:
  - [ ] Project URL (https://xxxxx.supabase.co)
  - [ ] `anon` `public` key (starts with eyJhbGc...)
- [ ] Go to Database → Replication
- [ ] Enable replication for: groceries, tasks, events

## Step 3: Netlify Setup (10 minutes)

- [ ] Go to netlify.com and sign up with GitHub
- [ ] Click "Add new site"
- [ ] Click "Import an existing project"
- [ ] Choose "Deploy with GitHub"
- [ ] Authorize Netlify to access your repos
- [ ] Select your `homebase` repository
- [ ] Configure build settings:
  - [ ] Base directory: `frontend`
  - [ ] Build command: `npm run build` (should auto-detect)
  - [ ] Publish directory: `.next` (should auto-detect)
- [ ] Click "Add environment variables"
- [ ] Add these 3 variables:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL` = (your Supabase Project URL)
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (your Supabase anon key)
  - [ ] `NEXT_PUBLIC_SITE_URL` = `https://YOUR-SITE-NAME.netlify.app`
    - (Note: Replace YOUR-SITE-NAME after you see your actual URL)
- [ ] Click "Deploy site"
- [ ] Wait for build to complete (~2-3 minutes)
- [ ] Build successful? (Check build logs if failed)
- [ ] Note your Netlify URL (e.g., `https://cheerful-unicorn-123456.netlify.app`)

## Step 4: Update Netlify URL (2 minutes)

- [ ] Copy your Netlify URL
- [ ] Go back to Netlify site settings
- [ ] Environment variables
- [ ] Edit `NEXT_PUBLIC_SITE_URL`
- [ ] Paste your actual Netlify URL
- [ ] Save
- [ ] Trigger redeploy (Deploys → Trigger deploy → Deploy site)

## Step 5: Configure Supabase Auth (5 minutes)

- [ ] Go to Supabase Dashboard
- [ ] Click Authentication → URL Configuration
- [ ] Set Site URL: `https://your-actual-netlify-url.netlify.app`
- [ ] Add Redirect URLs:
  - [ ] `https://your-netlify-url.netlify.app/**`
  - [ ] `http://localhost:3000/**` (for local development)
- [ ] Save

## Step 6: Test Your App! (10 minutes)

- [ ] Visit your Netlify URL
- [ ] Homepage loads correctly
- [ ] Click "Get Started"
- [ ] Sign up with email/password
- [ ] Check email for confirmation (if required)
- [ ] Create a household with a name
- [ ] See your invite code
- [ ] Add a grocery item
- [ ] Add a task
- [ ] Add a calendar event
- [ ] Open app in incognito/private window
- [ ] Sign up with different email
- [ ] Join household using invite code
- [ ] Verify you see the same data
- [ ] Add item in one browser
- [ ] See it appear in other browser (real-time!)

## Step 7: Mobile Testing (5 minutes)

- [ ] Open app on your phone
- [ ] Try adding to home screen (PWA)
- [ ] Test all features on mobile
- [ ] Test swipe-to-delete on groceries

## Step 8: Custom Domain (Optional, 15 minutes)

- [ ] Buy domain (Google Domains, Namecheap, etc.)
- [ ] Go to Netlify → Domain settings
- [ ] Add custom domain
- [ ] Follow DNS instructions
- [ ] Wait for DNS propagation (up to 24 hours)
- [ ] Update Supabase Auth URLs with new domain

## Troubleshooting ❌

### Build fails on Netlify
- [ ] Check build logs in Netlify dashboard
- [ ] Verify all environment variables are set correctly
- [ ] Try changing Node version to 18 in build settings
- [ ] Clear cache and retry build

### Can't sign up
- [ ] Check Supabase Auth is enabled
- [ ] Verify Site URL matches your Netlify URL exactly
- [ ] Check browser console for errors
- [ ] Try in incognito mode

### Real-time not working
- [ ] Enable replication in Supabase (Database → Replication)
- [ ] Check browser console for WebSocket errors
- [ ] Verify Supabase project is active (not paused)

### Database errors
- [ ] Verify schema was run successfully in Supabase
- [ ] Check Supabase URL and anon key are correct
- [ ] Look at Supabase logs for errors

## Success Criteria ✨

You know it's working when:
- ✅ You can sign up and login
- ✅ You can create a household
- ✅ You can add groceries, tasks, and events
- ✅ Real-time sync works between devices
- ✅ Theme customization saves
- ✅ No console errors
- ✅ App works on mobile and desktop

## Post-Deployment 🎉

- [ ] Share app with your partner
- [ ] Add app to home screen on both phones
- [ ] Start using it for real household management!
- [ ] Gather feedback
- [ ] Plan improvements

## Maintenance Schedule

### Weekly
- [ ] Check Supabase usage (database size, bandwidth)
- [ ] Check Netlify bandwidth
- [ ] Review error logs

### Monthly
- [ ] Update dependencies (`npm update`)
- [ ] Review user feedback
- [ ] Plan new features

### As Needed
- [ ] Deploy bug fixes
- [ ] Add requested features
- [ ] Scale if usage grows

---

**Estimated Total Time: 45-60 minutes**

**Congratulations! Your app is live! 🎊**
