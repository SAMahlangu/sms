# Supabase Setup Guide

## 🚀 Quick Start with Supabase

This guide walks you through setting up your Smart Residence Management System with Supabase as the backend.

### What is Supabase?

Supabase is an open-source Firebase alternative that provides:
- **PostgreSQL Database** - Powerful relational database
- **Authentication** - Built-in user management with JWT
- **Real-time Subscriptions** - Live database updates
- **Storage** - File uploads and management
- **Edge Functions** - Serverless functions

---

## 📋 Prerequisites

1. **Supabase Account** - Sign up at [supabase.com](https://supabase.com)
2. **PostgreSQL** - Already included with Supabase
3. **Node.js 18+** - For local development
4. **npm or yarn** - Package manager

---

## ⚙️ Step 1: Create Supabase Project

### 1.1 Create Organization & Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Sign in or create account
3. Click **"New project"**
4. Fill in project details:
   - **Name**: `smart-residence-management`
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose nearest to your location
   - **Pricing Plan**: Free tier is fine for development

5. Wait for project to initialize (2-5 minutes)

### 1.2 Get Connection Credentials

Once your project is ready:

1. Go to **Project Settings** (bottom left gear icon)
2. Click **Database**
3. Under **Connection strings**, select **PostgreSQL**
4. Copy the connection string (looks like):
   ```
   postgresql://postgres:[password]@[host].supabase.co:5432/postgres
   ```

5. Go to **API Settings** tab
6. Copy:
   - **Project URL** (API URL)
   - **Anon Key** (public API key)
   - **Service Role Key** (secret, keep safe!)

---

## 🔧 Step 2: Configure Environment Variables

### 2.1 Update .env.local

```bash
# Copy example file
cp .env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
# Supabase URLs and Keys
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Service role key (SECRET - never expose in frontend)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here_min_32_chars

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

---

## 📦 Step 3: Install Dependencies

```bash
npm install
```

This installs:
- `@supabase/supabase-js` - Supabase client library
- `@supabase/auth-helpers-nextjs` - Next.js authentication
- All other dependencies

---

## 🗄️ Step 4: Set Up Database Schema

### 4.1 Create Tables in Supabase

Use the Supabase Dashboard SQL Editor to create your tables. Refer to the database schema defined in your `SCHEMA.md` or create tables matching your application needs.

**Example: Create Users Table**
```sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  firstName TEXT,
  lastName TEXT,
  phone TEXT,
  role VARCHAR(50) DEFAULT 'STUDENT',
  passwordHash TEXT,
  isActive BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 4.2 Verify Database Creation

1. Go to Supabase Dashboard
2. Click **SQL Editor**
3. Run: `SELECT * FROM information_schema.tables WHERE table_schema = 'public';`
4. You should see all your tables created


---

## 🔐 Step 5: Setup Authentication

### How Authentication Works

Your system uses a **hybrid approach**:

1. **Supabase Auth** - Handles user registration/login
2. **JWT Tokens** - Custom tokens for your API
3. **Supabase Database** - Stores user data in PostgreSQL via direct client calls

### Flow Diagram

```
User Registration
    ↓
Supabase Auth creates user
    ↓
Supabase client inserts user into database
    ↓
Generate JWT tokens
    ↓
Return tokens to frontend
    ↓
Frontend stores in localStorage
    ↓
Use tokens for API requests
```

---

## 🚀 Step 6: Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## ✅ Step 7: Test the Application

### Test Registration

1. Go to `http://localhost:3000/auth/register`
2. Fill in the form:
   - First Name: `John`
   - Last Name: `Doe`
   - Student ID: `STU001`
   - Username: `johndoe`
   - Email: `john@example.com`
   - Password: `SecurePassword123!`
3. Click **Register**

### Verify User Created

Go to Supabase Dashboard:
1. Click **SQL Editor**
2. Run:
   ```sql
   SELECT id, username, email, role FROM users LIMIT 10;
   ```

You should see your newly created user!

### Test Login

1. Go to `http://localhost:3000/auth/login`
2. Enter username: `johndoe`
3. Enter password: `SecurePassword123!`
4. Click **Login**
5. You should be redirected to `/dashboard/student`

---

## 📁 Storage Setup (Optional)

If you want to handle file uploads (maintenance images, etc.):

### Create Storage Buckets

Go to Supabase Dashboard:
1. Click **Storage** (left sidebar)
2. Click **Create a new bucket**
3. Create these buckets:
   - `maintenance-images` - For maintenance request photos
   - `avatars` - For user profile pictures
   - `documents` - For documents/reports

### Set Bucket Permissions

For each bucket, click **Policies** and set:
- Public read access (so images display in browser)
- Authenticated write access (only logged-in users can upload)

---

## 🔄 Real-time Features (Optional)

Supabase provides real-time updates using PostgreSQL's notify system.

Example - Listen to maintenance requests in real-time:

```typescript
import { supabaseService } from '@/services/supabase'

// Subscribe to changes
const subscription = supabaseService.subscribeToChanges(
  'maintenance_requests',
  (payload) => {
    console.log('New maintenance request:', payload.new)
  }
)

// Cleanup
supabaseService.unsubscribeFromChanges(subscription)
```

---

## 🐛 Troubleshooting

### Issue: "Connection refused"

**Solution:**
```bash
# Check your DATABASE_URL in .env.local
# Make sure it matches Supabase connection string
# Restart dev server: npm run dev
```

### Issue: "Auth user created but not in database"

**Solution:**
The Prisma schema might not have synced. Run:
```bash
# Check Supabase SQL Editor for table creation
# Or use Supabase Dashboard to verify tables exist
```

### Issue: "Supabase client not initialized"

**Solution:**
Check `.env.local` has these variables:
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### Issue: "Can't upload files"

**Solution:**
1. Create storage buckets in Supabase Dashboard
2. Set proper bucket policies
3. Check file size limits (25MB default)

---

## 📚 Key Files

| File | Purpose |
|------|---------|
| `src/lib/supabase.ts` | Supabase client initialization |
| `src/lib/db.ts` | Database wrapper with Supabase client |
| `src/lib/supabase-auth.ts` | Authentication utilities |
| `src/services/supabase.ts` | Storage and real-time services |
| `.env.local` | Environment variables (LOCAL ONLY) |

---

## 🚢 Deployment to Production

### Deploy to Vercel

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Add Supabase integration"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click **New Project**
   - Import your GitHub repository

3. **Add Environment Variables**
   - Go to project **Settings > Environment Variables**
   - Add all variables from `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `DATABASE_URL`
     - `JWT_SECRET`
     - `JWT_REFRESH_SECRET`

4. **Deploy**
   - Click **Deploy**
   - Wait for build to complete

### Production Checklist

- [ ] Set `NODE_ENV=production` in Supabase variables
- [ ] Use strong JWT secrets (minimum 32 characters)
- [ ] Keep service role key secret (never commit)
- [ ] Enable Supabase project security in Dashboard
- [ ] Set up backups in Supabase Dashboard
- [ ] Configure SSL/TLS in Supabase
- [ ] Review RLS (Row Level Security) policies
- [ ] Test authentication flow in production

---

## 🔐 Security Best Practices

### 1. Never Commit Secrets

Use `.env.local` (not committed):
```env
SUPABASE_SERVICE_ROLE_KEY=secret_key
DATABASE_URL=postgresql://...
JWT_SECRET=secret
```

### 2. Use Row Level Security (RLS)

In Supabase SQL Editor, enable RLS on sensitive tables:
```sql
-- Enable RLS on students table
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- Only users can see their own data
CREATE POLICY "Users can view own data"
  ON students FOR SELECT
  USING (auth.uid() = user_id);
```

### 3. Keep Service Role Key Safe

Only use `SUPABASE_SERVICE_ROLE_KEY` in server-side code (API routes).

### 4. Validate All Inputs

Use Zod schemas to validate user input:
```typescript
import { loginSchema } from '@/lib/validation'

const validated = loginSchema.parse(body)
```

---

## 📖 Additional Resources

- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Supabase Auth Helpers](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

---

## 🎯 Next Steps

1. ✅ Create Supabase project
2. ✅ Configure environment variables
3. ✅ Push database schema
4. ✅ Test authentication
5. 📝 Build API endpoints
6. 🎨 Build UI components
7. 🧪 Test features
8. 🚢 Deploy to production

---

**Last Updated**: May 2026  
**Supabase Version**: 2.38.0+  
**Next.js Version**: 14.0.0+
