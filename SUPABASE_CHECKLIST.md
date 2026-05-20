# Supabase Setup Checklist

## 🎯 Getting Started

### Step 1: Create Supabase Account
- [ ] Go to [supabase.com](https://supabase.com)
- [ ] Sign up or sign in
- [ ] Create a new organization (if first time)
- [ ] Create a new project with:
  - [ ] Name: `smart-residence-management`
  - [ ] Strong database password (save it!)
  - [ ] Region: Choose nearest to you
  - [ ] Pricing: Free tier (OK for development)
- [ ] Wait for project initialization (2-5 minutes)

---

## 📋 Step 2: Gather Credentials

Go to your Supabase project dashboard and collect:

### Database Connection
- [ ] **DATABASE_URL**: Project Settings → Database → Connection Pooling
  - Format: `postgresql://postgres:[PASSWORD]@[HOST].supabase.co:5432/postgres`
  - Copy the entire connection string

### API Keys
- [ ] **NEXT_PUBLIC_SUPABASE_URL**: Project Settings → API → Project URL
  - Format: `https://[PROJECT].supabase.co`
  
- [ ] **NEXT_PUBLIC_SUPABASE_ANON_KEY**: Project Settings → API → Anon/Public Key
  - This is visible in browser (safe to expose)
  
- [ ] **SUPABASE_SERVICE_ROLE_KEY**: Project Settings → API → Service Role Key
  - ⚠️ KEEP SECRET! Never commit to repository

---

## 🔧 Step 3: Configure Environment Variables

- [ ] Edit `.env.local` file in project root
- [ ] Add all credentials collected above:
  ```env
  NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  DATABASE_URL=postgresql://postgres:password@yourproject.supabase.co:5432/postgres
  JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
  JWT_REFRESH_SECRET=your_super_secret_refresh_key_here_min_32_chars
  ```
- [ ] Save `.env.local`
- [ ] Do NOT commit `.env.local` to git

---

## 📦 Step 4: Install & Setup Database

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push schema to Supabase
npx prisma db push
```

- [ ] Run `npm install` - installs all packages including Supabase client
- [ ] Run `npx prisma generate` - creates Prisma client
- [ ] Run `npx prisma db push` - creates all tables in Supabase
  - You'll see output showing tables being created
  - Answer "Y" when asked to confirm

### Verify Database
- [ ] Go to Supabase Dashboard
- [ ] Click **SQL Editor**
- [ ] Run: `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';`
- [ ] You should see all tables listed (users, students, rooms, etc.)

Alternatively:
- [ ] Run `npx prisma studio` to open visual database browser
- [ ] Visit `http://localhost:5555`
- [ ] Verify all tables are present

---

## 🚀 Step 5: Start Development Server

```bash
npm run dev
```

- [ ] Run development server
- [ ] Open `http://localhost:3000` in browser
- [ ] You should see the landing page with navigation

---

## ✅ Step 6: Test Authentication

### Test Registration
1. [ ] Navigate to `http://localhost:3000/auth/register`
2. [ ] Fill in form:
   - [ ] First Name: `John`
   - [ ] Last Name: `Doe`
   - [ ] Student ID: `STU001`
   - [ ] Username: `johndoe`
   - [ ] Email: `john.doe@example.com`
   - [ ] Password: `TestPassword123!`
3. [ ] Click **Register**
4. [ ] You should be redirected to `/dashboard/student`

### Verify in Database
1. [ ] Go to Supabase Dashboard
2. [ ] Click **SQL Editor**
3. [ ] Run: `SELECT id, username, email, role FROM users;`
4. [ ] You should see your newly created user
5. [ ] Copy user ID for next test

### Test Login
1. [ ] Logout or open incognito window
2. [ ] Navigate to `http://localhost:3000/auth/login`
3. [ ] Enter:
   - [ ] Username: `johndoe`
   - [ ] Password: `TestPassword123!`
4. [ ] Click **Login**
5. [ ] You should be redirected to `/dashboard/student`
6. [ ] Check browser DevTools → Application → LocalStorage
7. [ ] You should see `authToken` saved

---

## 📁 Step 7: Setup Storage (Optional - for File Uploads)

### Create Storage Buckets
1. [ ] Go to Supabase Dashboard
2. [ ] Click **Storage** (left sidebar)
3. [ ] Click **Create a new bucket**
4. [ ] Create bucket: `maintenance-images`
   - [ ] Public bucket (toggle on)
5. [ ] Repeat for:
   - [ ] `avatars` - Public bucket
   - [ ] `documents` - Public bucket

### Create Storage Policies
For each bucket:
1. [ ] Click bucket name
2. [ ] Click **Policies**
3. [ ] Click **New Policy**
4. For public read:
   - [ ] Name: "Public read"
   - [ ] Target roles: `authenticated`
   - [ ] Expression: `true`
5. For authenticated write:
   - [ ] Name: "Authenticated write"
   - [ ] Target roles: `authenticated`
   - [ ] Expression: `true`

---

## 🔐 Step 8: Enable Row Level Security (Optional - for Production)

For production security, enable RLS on tables:

1. [ ] Go to Supabase Dashboard
2. [ ] Click **SQL Editor**
3. [ ] Run for each table you want to protect:
   ```sql
   ALTER TABLE students ENABLE ROW LEVEL SECURITY;
   ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
   ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
   ```
4. [ ] Create policies to restrict data access
   - Example: Students can only see their own records

---

## 🚢 Step 9: Deployment (When Ready)

### Prepare for Deployment
- [ ] Test all features locally
- [ ] Make sure `.env.local` is NOT in git
- [ ] Check `.gitignore` includes `.env.local`
- [ ] Run `npm run build` to test production build
- [ ] Verify no build errors

### Deploy to Vercel
1. [ ] Push code to GitHub
2. [ ] Go to [vercel.com](https://vercel.com)
3. [ ] Click **New Project**
4. [ ] Import GitHub repository
5. [ ] Add environment variables in Vercel dashboard:
   - [ ] `NEXT_PUBLIC_SUPABASE_URL`
   - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - [ ] `SUPABASE_SERVICE_ROLE_KEY`
   - [ ] `DATABASE_URL`
   - [ ] `JWT_SECRET`
   - [ ] `JWT_REFRESH_SECRET`
6. [ ] Click **Deploy**
7. [ ] Test at production URL

---

## 🔍 Troubleshooting

### Problem: "Cannot connect to database"
```
Solution:
1. Verify DATABASE_URL in .env.local
2. Check Supabase project is running
3. Restart dev server: npm run dev
```

### Problem: "Supabase client not initialized"
```
Solution:
1. Check NEXT_PUBLIC_SUPABASE_URL exists in .env.local
2. Check NEXT_PUBLIC_SUPABASE_ANON_KEY is correct
3. Verify no typos in URLs
```

### Problem: "User registered but can't log in"
```
Solution:
1. Run: npx prisma studio
2. Check users table has the new record
3. Try login with exact username used in registration
4. Check password is correct (case-sensitive)
```

### Problem: "Prisma db push fails"
```
Solution:
1. Make sure DATABASE_URL is correct
2. Run: npx prisma generate
3. Check PostgreSQL version (need 12+)
4. Run: npx prisma migrate dev --name init
```

### Problem: "Files won't upload to storage"
```
Solution:
1. Verify storage buckets created
2. Check bucket policies are set
3. Verify bucket is set to public
4. Check file size (max 25MB default)
```

---

## ✨ Next Steps

Once setup is complete:

1. [ ] Review [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed guide
2. [ ] Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for project structure
3. [ ] Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for commands
4. [ ] Start building features!

---

## 📚 Useful Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm start                      # Start production server

# Database
npx prisma studio            # Open database UI
npx prisma generate          # Generate Prisma client
npx prisma db push           # Push schema to database
npx prisma migrate dev       # Create new migration
npx prisma migrate reset     # Reset database (CAUTION!)

# Formatting
npm run format               # Format code with Prettier
npm run lint                 # Run ESLint
```

---

## 🎓 Learning Resources

- [Supabase Docs](https://supabase.com/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Next.js Docs](https://nextjs.org/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

---

**Status**: Ready for setup  
**Last Updated**: May 2026  
**Supabase Version**: 2.38.0+
