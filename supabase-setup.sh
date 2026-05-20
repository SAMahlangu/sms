#!/bin/bash

# Smart Residence Management System - Supabase Setup Script
# Run this to quickly set up Supabase with your project

echo "🚀 Smart Residence Management System - Supabase Setup"
echo "======================================================"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📋 Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "✅ Created .env.local"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env.local with your Supabase credentials"
    echo "   You need:"
    echo "   - NEXT_PUBLIC_SUPABASE_URL"
    echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    echo "   - SUPABASE_SERVICE_ROLE_KEY"
    echo "   - DATABASE_URL"
    echo ""
    read -p "Press Enter once you've updated .env.local..."
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🔧 Generating Prisma client..."
npx prisma generate

echo ""
echo "🗄️  Pushing schema to Supabase..."
npx prisma db push

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start dev server: npm run dev"
echo "2. Visit http://localhost:3000"
echo "3. Test registration at /auth/register"
echo "4. View database at http://localhost:5555 (prisma studio)"
echo ""
echo "For more info, see SUPABASE_SETUP.md"
