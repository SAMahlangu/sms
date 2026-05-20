# Smart Residence Management System - Development Guide

## 🎯 Project Overview

This is a full-stack Next.js application for AI-powered student residence management. It's designed as a premium SaaS platform for universities and student accommodations with separate dashboards for students, admins, managers, and maintenance staff.

## 📋 Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn
- PostgreSQL 14+

### 1. Setup Environment

```bash
# Copy example environment file
cp .env.example .env.local

# Edit .env.local with your database credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/smart_residence"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Supabase Database

```bash
# Create a .env.local file with your Supabase credentials
# See .env.example for required variables

# Your database is automatically created with Supabase
# (No migrations needed - use Supabase Console to manage schema)
```

**Note**: This project uses Supabase as the database backend. Set up your Supabase project and add credentials to `.env.local` as shown in `.env.example`.

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## 🧭 Project Structure

```
src/
├── app/                           # Next.js App Router
│   ├── api/                      # API routes and server actions
│   │   ├── auth/                # Authentication endpoints
│   │   ├── admin/               # Admin operations
│   │   ├── students/            # Student endpoints
│   │   ├── maintenance/         # Maintenance endpoints
│   │   └── ai/                  # AI features
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/               # Dashboard routes (protected)
│   │   ├── student/             # Student dashboard
│   │   ├── admin/               # Admin dashboard
│   │   ├── manager/             # Manager dashboard
│   │   ├── maintenance/         # Maintenance dashboard
│   │   └── layout.tsx
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
│
├── components/                   # Reusable React components
│   ├── ui/                      # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── index.ts
│   ├── shared/                  # Shared components
│   │   ├── sidebar.tsx
│   │   ├── navbar.tsx
│   │   └── providers/
│   ├── cards/                   # Specialized card components
│   ├── charts/                  # Chart components (Recharts)
│   └── forms/                   # Form components
│
├── lib/                         # Utilities and helpers
│   ├── auth.ts                  # JWT and auth utilities
│   ├── db.ts                    # Supabase database wrapper
│   ├── supabase.ts              # Supabase client initialization
│   ├── supabase-auth.ts         # Supabase authentication functions
│   ├── validation.ts            # Zod schemas for validation
│   ├── ai.ts                    # AI algorithms and utilities
│   └── utils.ts                 # General utilities
│
├── types/                       # TypeScript types and interfaces
│   ├── index.ts
│   ├── auth.ts
│   ├── student.ts
│   ├── admin.ts
│   ├── maintenance.ts
│   └── common.ts
│
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts
│   ├── useNotifications.ts
│   └── index.ts
│
├── services/                    # API service clients
│   ├── api.ts                   # Axios/Fetch client
│   ├── auth.ts
│   ├── student.ts
│   ├── admin.ts
│   └── ai.ts
│
├── styles/                      # Global styles
│   └── globals.css
│
└── .env.example                 # Environment variables template
```

## 🔐 Authentication Flow

1. **User Registration** - Create account via `/auth/register` or `/auth/supabase-register`
2. **Login** - Get JWT tokens via `/auth/login` or `/auth/supabase-login`
3. **Token Storage** - Tokens stored in localStorage
4. **Protected Routes** - Middleware checks JWT validity
5. **Role-Based Access** - Different dashboards per role

### Available Roles
- `STUDENT` - Student dashboard `/dashboard/student`
- `ADMIN` - Admin dashboard `/dashboard/admin`
- `RESIDENCE_MANAGER` - Manager dashboard `/dashboard/manager`
- `MAINTENANCE_STAFF` - Maintenance dashboard `/dashboard/maintenance`

## 📊 Database Schema

### Core Models

**User**
- Authentication and profile data
- Role-based access control
- Active status tracking

**Student**
- Student profile linked to User
- Academic information (year, department)
- Room allocation tracking
- Emergency contacts

**ResidenceBlock**
- Building/block information
- Floor and room management
- Gender restrictions

**Room**
- Room details and amenities
- Capacity and occupancy tracking
- Availability status
- Rent information

**Accommodation**
- Student applications
- Room allocation status
- Preference tracking

**MaintenanceRequest**
- Issue submission and tracking
- Priority and status management
- Staff assignment
- Image attachments

**Payment**
- Student payment records
- Semester and status tracking
- Payment methods

**Notification**
- Real-time notifications
- Announcement distribution

**Announcement**
- Admin broadcasts
- Targeted messaging (all/block-specific)

## 🤖 AI Features

### 1. Room Allocation Algorithm
Located in `src/lib/ai.ts`

```typescript
import { recommendRoomAllocation } from '@/lib/ai'

const recommendations = recommendRoomAllocation({
  studentId: 'student123',
  gender: 'Male',
  yearOfStudy: 1,
  availableRooms: rooms
})
```

Features:
- Gender matching (40%)
- Occupancy optimization (30%)
- Academic year preference (20%)
- Additional preferences (10%)

### 2. Predictive Maintenance
Analyzes maintenance patterns and predicts trends

```typescript
import { predictMaintenanceTrends } from '@/lib/ai'

const predictions = predictMaintenanceTrends(maintenanceData)
```

### 3. Occupancy Analytics
Forecasts occupancy rates and overcrowding risks

```typescript
import { predictOccupancy } from '@/lib/ai'

const analysis = predictOccupancy({
  totalRooms: 200,
  occupiedRooms: 180,
  historicalData: [...],
})
```

## 🛠️ Key Features

### Student Portal
- View room allocation and status
- Submit maintenance requests
- Track payments
- View announcements
- Request visitors
- Report complaints
- Chat support

### Admin Dashboard
- Student management
- Room and building management
- Occupancy analytics
- Maintenance oversight
- Payment tracking
- Broadcast announcements
- Generate reports

### AI-Powered Features
- Intelligent room allocation
- Maintenance prediction
- Occupancy forecasting
- Smart chatbot assistance

### Analytics
- Real-time dashboards
- Occupancy trends
- Maintenance metrics
- Payment analytics
- Building performance

## 🎨 Design System

### Colors
- Primary: Deep Blue (#003366)
- Accent: Cyan (#00B4D8) & Emerald (#06D6A0)
- Dark: Custom dark palette for dark mode
- Light: Soft gray backgrounds

### Components
- Glassmorphism cards with soft shadows
- Smooth animations using Framer Motion
- Responsive grid layouts
- Interactive charts with Recharts
- Accessible form inputs

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 📱 Mobile Optimization

- Responsive sidebar navigation
- Touch-friendly buttons and inputs
- Optimized forms for mobile
- Mobile-first design approach
- Fast loading and performance

## 🚀 Development Workflow

### Adding a New API Endpoint

1. **Define types** in `src/types/`
2. **Create validation schema** in `src/lib/validation.ts`
3. **Create API route** in `src/app/api/`
4. **Create service** in `src/services/`
5. **Create component** in `src/components/`

### Example: Adding Student Maintenance API

```typescript
// src/app/api/students/maintenance-requests/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { maintenanceRequestSchema } from '@/lib/validation'
import db from '@/lib/db'

export async function POST(request: NextRequest) {
  const token = request.headers.get('Authorization')?.split(' ')[1]
  const decoded = verifyToken(token)
  
  if (!decoded) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const validated = maintenanceRequestSchema.parse(body)

  const maintenanceRequest = await db.insert('maintenance_requests', {
    ...validated,
    studentId: decoded.id,
  })

  return NextResponse.json({ data: maintenanceRequest }, { status: 201 })
}
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage

# Run linting
npm run lint
```

## 📦 Building for Production

```bash
# Build optimized bundle
npm run build

# Start production server
npm start
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Deploy directly from GitHub
# Set environment variables in Vercel dashboard
# Push to main branch
```

### Other Platforms
- AWS Amplify
- Heroku
- Self-hosted servers

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh tokens
- `POST /api/auth/logout` - Logout

### Students
- `GET /api/students/profile` - Get student profile
- `GET /api/students/accommodations` - Get application status
- `GET /api/students/maintenance-requests` - List requests
- `POST /api/students/maintenance-requests` - Submit request
- `GET /api/students/notifications` - Get notifications
- `GET /api/students/payments` - Get payment status

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/students` - List all students
- `GET /api/admin/rooms` - List all rooms
- `GET /api/admin/maintenance-requests` - Maintenance overview
- `POST /api/admin/announcements` - Broadcast announcement

### AI
- `POST /api/ai/allocate-rooms` - Get room recommendations
- `GET /api/ai/predictions` - Get AI predictions
- `POST /api/ai/chat` - Chat with AI assistant

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check Supabase connection
# Verify NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
# Use Supabase Console to manage database schema
```

### Authentication Issues
```bash
# Clear localStorage
# Check JWT_SECRET in .env.local
# Verify token expiration times
```

### Build Errors
```bash
# Clear build cache
rm -rf .next
npm run build
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [shadcn/ui](https://ui.shadcn.com/)

## 📝 Best Practices

1. **Type Safety** - Always use TypeScript types
2. **Validation** - Validate inputs with Zod schemas
3. **Error Handling** - Implement proper error boundaries
4. **Loading States** - Show loading skeletons
5. **Performance** - Use React.memo and useMemo appropriately
6. **Accessibility** - Follow WCAG guidelines
7. **Security** - Never expose sensitive data in client
8. **Code Organization** - Keep components small and focused

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit pull request

## 📄 License

MIT License - Free to use for educational and commercial purposes

## 🎓 Learning Path

1. Review Supabase database schema in the console
2. Explore API routes
3. Study component hierarchy
4. Learn state management patterns
5. Implement features following existing patterns

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Status**: Active Development
