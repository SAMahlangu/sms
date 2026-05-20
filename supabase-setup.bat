@echo off
REM Smart Residence Management System - Supabase Setup Script (Windows)
REM Run this to quickly set up Supabase with your project

echo.
echo 🚀 Smart Residence Management System - Supabase Setup
echo ======================================================
echo.

REM Check if .env.local exists
if not exist .env.local (
    echo 📋 Creating .env.local from .env.example...
    copy .env.example .env.local
    echo ✅ Created .env.local
    echo.
    echo ⚠️  IMPORTANT: Edit .env.local with your Supabase credentials
    echo    You need:
    echo    - NEXT_PUBLIC_SUPABASE_URL
    echo    - NEXT_PUBLIC_SUPABASE_ANON_KEY
    echo    - SUPABASE_SERVICE_ROLE_KEY
    echo    - DATABASE_URL
    echo.
    pause
) else (
    echo ✅ .env.local already exists
)

echo.
echo 📦 Installing dependencies...
call npm install

echo.
echo 🔧 Generating Prisma client...
call npx prisma generate

echo.
echo 🗄️  Pushing schema to Supabase...
call npx prisma db push

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Start dev server: npm run dev
echo 2. Visit http://localhost:3000
echo 3. Test registration at /auth/register
echo 4. View database at http://localhost:5555 (prisma studio)
echo.
echo For more info, see SUPABASE_SETUP.md
echo.
pause
