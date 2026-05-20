# 🏢 AI-Powered Student Residence Management System

A modern, full-stack AI-powered residence management platform built with **Next.js**, **React**, **Tailwind CSS**, **shadcn/ui**, **Prisma ORM**, and **PostgreSQL**. Designed for universities and student accommodations to streamline room allocation, maintenance management, communication, and analytics.

## ✨ Features

### 🎓 Student Features
- Student registration and secure authentication
- Accommodation application and allocation tracking
- Digital residence profile
- Maintenance request submission with image uploads
- Real-time announcements and notifications
- Complaint reporting and tracking
- Visitor request management
- Payment tracking and history
- Support chat interface

### 👨‍💼 Admin Features
- Comprehensive student management
- Advanced room and building management
- Occupancy tracking and analytics
- Maintenance management dashboard
- Application approvals and rejections
- Payment monitoring
- Announcement broadcasting
- Advanced analytics and reports

### 🤖 AI-Powered Features
- **AI Room Allocation**: Smart recommendations based on preferences and optimization
- **Predictive Maintenance**: Detect patterns and forecast maintenance needs
- **Occupancy Analytics**: Predict overcrowding and occupancy trends
- **Smart Chatbot**: AI assistant for student support

### 🎨 UI/UX Excellence
- Premium glassmorphism design
- Smooth animations and transitions
- Dark/light mode support
- Fully responsive mobile design
- Accessible UI components
- Modern typography and color palette

## 🏗️ Project Structure

```
src/
├── app/                      # Next.js app router
│   ├── (auth)/              # Authentication pages
│   ├── (dashboard)/         # Dashboard routes
│   │   ├── student/         # Student dashboard
│   │   ├── admin/           # Admin dashboard
│   │   ├── manager/         # Manager dashboard
│   │   └── maintenance/     # Maintenance staff dashboard
│   ├── api/                 # API routes & server actions
│   │   ├── auth/
│   │   ├── students/
│   │   ├── admin/
│   │   ├── maintenance/
│   │   └── ai/
│   └── layout.tsx           # Root layout
│
├── components/              # Reusable React components
│   ├── ui/                 # UI components (shadcn/ui)
│   ├── shared/             # Shared components
│   ├── cards/              # Card components
│   ├── charts/             # Chart components
│   ├── forms/              # Form components
│   └── animations/         # Animation components
│
├── lib/                     # Utility functions
│   ├── auth.ts             # Authentication utilities
│   ├── db.ts               # Database utilities
│   ├── ai.ts               # AI utilities
│   └── validation.ts       # Validation schemas
│
├── types/                   # TypeScript types
│   ├── index.ts
│   ├── auth.ts
│   ├── student.ts
│   ├── admin.ts
│   └── maintenance.ts
│
├── hooks/                   # Custom React hooks
│   ├── useAuth.ts
│   ├── useDashboard.ts
│   └── useNotifications.ts
│
├── services/                # API services
│   ├── auth.ts
│   ├── student.ts
│   ├── admin.ts
│   └── ai.ts
│
├── styles/                  # Global styles
│   └── globals.css
│
└── prisma/                  # Database schema
    └── schema.prisma
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL 14+

### Installation

1. **Clone and setup:**
```bash
cd "Smart_Residence_Management_System"
npm install
```

2. **Setup environment variables:**
```bash
cp .env.example .env.local
# Edit .env.local with your database credentials
```

3. **Setup database:**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. **Start development server:**
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## 🔐 Authentication & Security

- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing with bcryptjs
- Protected API routes
- CORS configuration
- Session management with NextAuth

## 📊 Database Schema

The system uses Prisma ORM with PostgreSQL featuring:
- Users (Student, Admin, Manager, Maintenance Staff)
- Rooms and Residence Blocks
- Accommodation Applications
- Maintenance Requests
- Payments and Transactions
- Notifications and Announcements
- Analytics Data

## 🎨 Design System

- **Colors**: Deep blue primary, cyan/emerald accents, soft gray backgrounds
- **Typography**: Inter (body), Poppins (display)
- **Components**: Glassmorphism cards, smooth shadows, rounded corners
- **Animations**: Framer Motion for interactive transitions
- **Responsive**: Mobile-first design with Tailwind breakpoints

## 🤖 AI Integration

AI features are implemented through:
- Recommendation algorithms for room allocation
- Pattern detection for maintenance prediction
- Occupancy forecasting models
- Chatbot NLP integration

## 📱 Mobile Experience

- Responsive sidebar navigation
- Touch-friendly buttons and inputs
- Optimized performance
- Bottom navigation on mobile
- Simplified forms for mobile devices

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Students
- `GET /api/students/profile` - Get student profile
- `GET /api/students/accommodations` - Get accommodation status
- `POST /api/students/maintenance-requests` - Submit maintenance request
- `GET /api/students/notifications` - Get notifications

### Admin
- `GET /api/admin/dashboard` - Admin statistics
- `GET /api/admin/students` - List all students
- `GET /api/admin/rooms` - List all rooms
- `POST /api/admin/announcements` - Broadcast announcements

### AI
- `POST /api/ai/allocate-rooms` - AI room allocation
- `GET /api/ai/predictions` - Get AI predictions
- `POST /api/ai/chat` - AI chatbot

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: JWT + NextAuth
- **Charts**: Recharts
- **Icons**: Lucide React
- **Validation**: Zod

## 📈 Performance

- Server-side rendering for optimal performance
- Incremental Static Regeneration (ISR)
- Image optimization
- Code splitting
- Database query optimization

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage
```

## 📝 Development Guidelines

1. Use TypeScript for type safety
2. Follow component composition patterns
3. Use Tailwind CSS for styling
4. Implement proper error handling
5. Write reusable components
6. Use custom hooks for logic
7. Keep API routes clean and modular

## 🚀 Deployment

The application is ready to deploy to:
- Vercel (recommended for Next.js)
- AWS Amplify
- Heroku
- Self-hosted servers

## 📄 License

MIT License - Feel free to use for educational and commercial purposes.

## 🤝 Support

For issues and questions, please refer to the documentation or create an issue in the repository.

---

**Status**: Active Development  
**Last Updated**: May 2026  
**Version**: 1.0.0
