# 🗄️ HomeBase Backend

Database setup and API configuration for HomeBase.

## 🎯 Architecture

HomeBase uses a **serverless backend** architecture:

- **Database**: Supabase (PostgreSQL + Real-time)
- **Auth**: Supabase Auth
- **API**: Fly.io (optional API server for custom endpoints)
- **Storage**: Supabase Storage (for future file uploads)

## 🚀 Quick Setup

### 1. Supabase Setup (Required)

1. **Create Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose organization and region
   - Set database password (save this!)

2. **Run Database Migration**
   - Go to SQL Editor in Supabase dashboard
   - Copy contents of `supabase-schema.sql`
   - Paste and click "Run"
   - ✅ All tables, policies, and triggers created

3. **Get API Credentials**
   - Go to Project Settings → API
   - Copy:
     - Project URL
     - `anon` public key
   - Add these to frontend `.env.local`

4. **Enable Realtime**
   - Go to Database → Replication
   - Enable replication for: `groceries`, `tasks`, `events`

5. **Configure Auth**
   - Go to Authentication → Providers
   - Enable Email provider
   - Set Site URL to your Netlify URL
   - Add redirect URLs

### 2. Fly.io Setup (Optional - for custom API)

Currently, HomeBase uses Supabase for everything. Fly.io is optional if you want custom API endpoints.

**Skip this unless you need custom backend logic.**

If you need it later:

1. **Install Fly CLI**
```bash
# Mac/Linux
curl -L https://fly.io/install.sh | sh

# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex
```

2. **Login**
```bash
fly auth login
```

3. **Deploy**
```bash
cd backend
fly launch
fly deploy
```

## 📊 Database Schema

### Tables
- **households** - Household info with invite codes
- **profiles** - User profiles (extends auth.users)
- **groceries** - Grocery list items
- **tasks** - To-do items
- **events** - Calendar events
- **user_preferences** - Theme settings

### Security
- Row Level Security (RLS) on all tables
- Users only see their household's data
- Auto-generated invite codes
- Secure authentication

## 🔐 Environment Variables

### For Frontend (Netlify)
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
NEXT_PUBLIC_SITE_URL=https://your-app.netlify.app
```

### For Backend (Fly.io) - If Using
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (service role, not anon!)
DATABASE_URL=postgresql://...
```

## 🔄 Database Migrations

### Initial Setup
Run `supabase-schema.sql` once in Supabase SQL Editor.

### Future Updates
When you need to change the schema:

1. Write SQL in a new file: `migrations/001_add_feature.sql`
2. Test locally
3. Run in Supabase SQL Editor
4. Commit to GitHub

## 🧪 Testing Database

### Test Invite Code System
```sql
-- Create a household
INSERT INTO households (name) VALUES ('Test Home');

-- Check invite code was generated
SELECT invite_code FROM households WHERE name = 'Test Home';
```

### Test RLS Policies
```sql
-- As a user, try to access another household's data
-- Should return empty (blocked by RLS)
```

## 📁 File Structure

```
backend/
├── supabase-schema.sql      # Database setup
├── migrations/              # Future schema changes
├── api/                     # Fly.io API (optional)
│   ├── src/
│   │   └── index.ts
│   ├── Dockerfile
│   └── fly.toml
├── scripts/
│   └── seed-data.sql        # Sample data for testing
└── README.md
```

## 🔧 Supabase Dashboard

Access your dashboard:
- Database: `https://supabase.com/dashboard/project/[project-id]`
- Auth: `https://supabase.com/dashboard/project/[project-id]/auth/users`
- Storage: `https://supabase.com/dashboard/project/[project-id]/storage/buckets`

## 🐛 Troubleshooting

### RLS Policies Not Working
- Check user is authenticated
- Verify household_id is set in profiles table
- Test policies in SQL Editor

### Realtime Not Syncing
- Enable replication in Database → Replication
- Check browser console for errors
- Verify Supabase project is not paused

### Migration Fails
- Check for syntax errors
- Run statements one at a time
- Check error messages in SQL Editor

### Can't Create Account
- Verify email provider is enabled
- Check Site URL is correct
- Look at Auth logs in dashboard

## 📈 Scaling

Supabase free tier includes:
- 500MB database
- 1GB file storage
- 2GB bandwidth
- Unlimited API requests

When you outgrow free tier:
- Pro: $25/month (8GB database, 100GB bandwidth)
- Custom pricing for enterprise

## 🔗 Resources

- [Supabase Docs](https://supabase.com/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Fly.io Docs](https://fly.io/docs/)

## 🚀 Next Steps

1. ✅ Create Supabase project
2. ✅ Run database migration
3. ✅ Get API credentials
4. ✅ Add credentials to frontend
5. ✅ Deploy frontend to Netlify
6. ✅ Test the app!

---

**Database powered by Supabase | API ready for Fly.io**
