# 🏠 HomeBase Frontend

Next.js 15 frontend application for HomeBase household management.

## 🚀 Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### Quick Deploy Steps

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose your GitHub repo
   - Netlify will auto-detect Next.js settings

3. **Configure Environment Variables**

Go to Site Settings → Environment Variables and add:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
```

4. **Deploy**
   - Click "Deploy site"
   - Done! Your app is live

## 📦 Build Settings (Auto-detected)

```
Build command: npm run build
Publish directory: .next
Node version: 18.x
```

## 🔧 Local Development

```bash
npm install
cp .env.local.example .env.local
# Add your Supabase credentials to .env.local
npm run dev
```

Visit http://localhost:3000

## 🌐 Custom Domain (Optional)

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS records
4. SSL automatically configured by Netlify

## 🔄 Automatic Deploys

Every push to `main` branch automatically deploys.

## 📱 Features

- ✅ Grocery lists with real-time sync
- ✅ To-do lists with priorities
- ✅ Shared calendar
- ✅ Theme customization
- ✅ PWA support (installable)
- ✅ Mobile responsive

## 🐛 Troubleshooting

### Build fails
- Set Node version to 18.x in Netlify settings
- Clear cache and retry
- Check build logs

### Environment variables not working
- Ensure they start with `NEXT_PUBLIC_`
- Redeploy after adding
- Check for typos

### Supabase connection issues
- Verify URL and anon key
- Check Supabase project is active
- Ensure database is set up (see backend repo)

## 📚 Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Supabase Client
- Framer Motion
- date-fns

## 🔗 Related

- **Backend**: homebase-backend (database setup)
- **Database**: Supabase (hosted)

---

Made with ❤️ | Deployed on Netlify
