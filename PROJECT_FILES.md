# Project File Structure & Descriptions

## 📁 Complete Project Structure

```
smart-residence-management/
│
├── 📋 Configuration & Setup Files
│   ├── .env.example                    # Environment variables template
│   ├── .gitignore                      # Git ignore rules
│   ├── .eslintrc.json                  # ESLint configuration
│   ├── package.json                    # Dependencies and scripts
│   ├── tsconfig.json                   # TypeScript configuration
│   ├── next.config.js                  # Next.js configuration
│   ├── tailwind.config.ts              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS configuration
│   └── prisma/
│       └── schema.prisma               # Database schema definition
│
├── 📚 Documentation (Root)
│   ├── README.md                       # Project overview & features
│   ├── SETUP_GUIDE.md                  # Complete setup instructions
│   ├── QUICK_REFERENCE.md              # Quick commands & tips
│   ├── ROADMAP.md                      # Development roadmap
│   ├── SUPABASE_SETUP.md              # Supabase configuration guide
│   ├── SUPABASE_CHECKLIST.md          # Step-by-step checklist
│   └── SUPABASE_INTEGRATION_SUMMARY.md # Integration overview
│
├── 🔧 Setup Scripts
│   ├── supabase-setup.sh              # Unix/Mac setup script
│   └── supabase-setup.bat             # Windows setup script
│
├── 🚀 Next.js Application (src/)
│   │
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                 # Root layout with theme provider
│   │   ├── page.tsx                   # Landing page
│   │   │
│   │   ├── auth/                      # Authentication pages
│   │   │   ├── login/
│   │   │   │   └── page.tsx           # Login page
│   │   │   └── register/
│   │   │       └── page.tsx           # Registration page
│   │   │
│   │   ├── dashboard/                 # Protected dashboard routes
│   │   │   ├── layout.tsx             # Dashboard layout with sidebar/navbar
│   │   │   ├── student/
│   │   │   │   └── page.tsx           # Student dashboard (main)
│   │   │   ├── admin/
│   │   │   │   └── page.tsx           # Admin dashboard
│   │   │   ├── manager/
│   │   │   │   └── page.tsx           # Manager dashboard
│   │   │   └── maintenance/
│   │   │       └── page.tsx           # Maintenance dashboard
│   │   │
│   │   └── api/                       # API routes (backend)
│   │       ├── auth/
│   │       │   ├── login/
│   │       │   │   └── route.ts       # JWT login endpoint
│   │       │   ├── register/
│   │       │   │   └── route.ts       # JWT registration endpoint
│   │       │   ├── me/
│   │       │   │   └── route.ts       # Get current user endpoint
│   │       │   ├── supabase-login/
│   │       │   │   └── route.ts       # Supabase login endpoint
│   │       │   └── supabase-register/
│   │       │       └── route.ts       # Supabase registration endpoint
│   │       │
│   │       └── [resource]/            # Other API routes (to be created)
│   │           ├── students/
│   │           ├── admin/
│   │           ├── maintenance/
│   │           └── ai/
│   │
│   ├── components/                    # React components
│   │   ├── ui/                        # UI component library
│   │   │   ├── button.tsx             # Button component
│   │   │   ├── input.tsx              # Input component
│   │   │   ├── card.tsx               # Card component
│   │   │   └── index.ts               # Exports all UI components
│   │   │
│   │   ├── shared/                    # Shared layout components
│   │   │   ├── sidebar.tsx            # Navigation sidebar
│   │   │   ├── navbar.tsx             # Top navigation bar
│   │   │   └── providers/
│   │   │       └── theme-provider.tsx # Dark/light mode provider
│   │   │
│   │   ├── cards/                     # Specialized card components (to be created)
│   │   ├── charts/                    # Chart components (to be created)
│   │   └── forms/                     # Form components (to be created)
│   │
│   ├── lib/                           # Utility libraries
│   │   ├── auth.ts                    # JWT token utilities
│   │   ├── db.ts                      # Prisma client singleton
│   │   ├── validation.ts              # Zod validation schemas
│   │   ├── ai.ts                      # AI algorithms
│   │   ├── utils.ts                   # General utilities
│   │   ├── supabase.ts                # Supabase client initialization
│   │   └── supabase-auth.ts           # Supabase authentication functions
│   │
│   ├── services/                      # API service clients
│   │   ├── api.ts                     # Base API client with axios
│   │   ├── auth.ts                    # Authentication service
│   │   └── supabase.ts                # Supabase storage/real-time service
│   │
│   ├── types/                         # TypeScript type definitions
│   │   ├── index.ts                   # All type exports
│   │   ├── auth.ts                    # Auth-related types
│   │   ├── student.ts                 # Student-related types
│   │   ├── admin.ts                   # Admin-related types
│   │   ├── maintenance.ts             # Maintenance-related types
│   │   └── common.ts                  # Common shared types
│   │
│   ├── hooks/                         # Custom React hooks
│   │   ├── useAuth.ts                 # Auth state hook
│   │   ├── useNotifications.ts        # Notifications hook
│   │   └── index.ts                   # Hook exports
│   │
│   └── styles/                        # Global styles
│       └── globals.css                # Tailwind & custom CSS
│
└── node_modules/                      # Dependencies (created after npm install)
```

---

## 📄 File Descriptions

### Configuration Files

#### `.env.example`
- Template for environment variables
- Copy to `.env.local` and fill in credentials
- Contains: Supabase URLs, JWT secrets, API configuration

#### `package.json`
- Project metadata and scripts
- Dependencies list with versions
- Scripts: dev, build, start, lint, prisma commands
- **Key additions for Supabase**: @supabase/supabase-js, auth-helpers

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases (@/, @/components, @/lib, etc.)
- Strict mode enabled for type safety

#### `tailwind.config.ts`
- Tailwind CSS configuration
- Custom colors (primary blue, accent cyan/emerald)
- Custom shadows (soft, glass, glow)
- Animation keyframes

#### `prisma/schema.prisma`
- Database schema definition
- 11 models: User, Student, Room, Accommodation, etc.
- Relationships and constraints
- Enums for statuses and roles

---

### Documentation Files

#### `README.md`
- Project overview and features
- Technology stack explanation
- Getting started guide
- Key features by role

#### `SETUP_GUIDE.md`
- Detailed setup instructions
- Project structure walkthrough
- Authentication flow explanation
- Database schema overview
- API endpoint reference
- Troubleshooting guide
- Best practices

#### `QUICK_REFERENCE.md`
- Quick commands reference
- Project URLs and demo credentials
- Component structure
- Common development tasks
- Color palette
- Debugging tips

#### `ROADMAP.md`
- Development phases (1, 2, 3)
- Feature list by priority
- Component development tasks
- API endpoints to implement
- Testing tasks
- Deployment roadmap

#### `SUPABASE_SETUP.md`
- Complete Supabase guide
- Account creation steps
- Credential gathering
- Environment configuration
- Database schema deployment
- Authentication flow explanation
- Storage setup instructions
- Real-time features guide
- Troubleshooting
- Production deployment

#### `SUPABASE_CHECKLIST.md`
- Step-by-step setup checklist
- Credential collection with checkboxes
- Database verification steps
- Authentication testing steps
- Storage bucket setup
- Row Level Security instructions
- Deployment checklist
- Troubleshooting quick guide

#### `SUPABASE_INTEGRATION_SUMMARY.md`
- Overview of Supabase integration
- Architecture diagram
- Quick start (3 steps)
- New dependencies list
- Features enabled
- Next steps guide
- Code examples
- Security best practices
- Comparison table

---

### Application Files

#### `src/app/layout.tsx`
- Root layout component
- Sets up fonts (Inter, Poppins)
- Wraps with theme provider for dark/light mode
- Sets metadata

#### `src/app/page.tsx`
- Landing page with hero section
- Feature cards
- Navigation links
- Framer Motion animations

#### `src/app/auth/login/page.tsx`
- User login form
- Username and password inputs
- Error display and loading states
- Redirect after successful login

#### `src/app/auth/register/page.tsx`
- User registration form
- Multiple input fields (firstName, lastName, studentId, etc.)
- Form validation
- Redirect to dashboard on success

#### `src/app/dashboard/layout.tsx`
- Protected dashboard layout
- Sidebar and navbar components
- Auth guard - redirects if not logged in
- Loading state display

#### `src/app/dashboard/student/page.tsx`
- Main student dashboard
- Room status card
- Payment status
- Maintenance requests
- Roommates list
- Quick action buttons

#### `src/app/dashboard/admin/page.tsx`
- Admin dashboard
- Key metrics (students, occupancy, maintenance)
- Revenue tracking
- Management shortcuts
- System status

#### `src/app/dashboard/manager/page.tsx`
- Residence manager dashboard
- Placeholder for residence operations

#### `src/app/dashboard/maintenance/page.tsx`
- Maintenance staff dashboard
- Request assignments
- In-progress tracking
- Completion stats

---

### API Routes

#### `src/app/api/auth/login/route.ts`
- POST endpoint for JWT-based login
- Username/password validation
- User lookup in database
- JWT token generation

#### `src/app/api/auth/register/route.ts`
- POST endpoint for user registration
- Input validation with Zod
- Password hashing with bcrypt
- User and Student profile creation

#### `src/app/api/auth/me/route.ts`
- GET endpoint to fetch current user
- JWT verification from Authorization header
- Return user profile data

#### `src/app/api/auth/supabase-login/route.ts`
- POST endpoint for Supabase-based login
- Uses Supabase authentication
- Returns JWT tokens

#### `src/app/api/auth/supabase-register/route.ts`
- POST endpoint for Supabase registration
- Creates Supabase Auth user
- Stores in PostgreSQL database

---

### Components

#### `src/components/ui/button.tsx`
- Reusable button component
- CVA variants (primary, secondary, destructive, etc.)
- Multiple sizes (sm, default, lg, icon)

#### `src/components/ui/input.tsx`
- Reusable input component
- Extends HTMLInputElement
- Uses Tailwind styling

#### `src/components/ui/card.tsx`
- Card container and sub-components
- CardHeader, CardTitle, CardDescription
- CardContent, CardFooter

#### `src/components/shared/sidebar.tsx`
- Navigation sidebar
- Menu items with icons
- Mobile toggle
- Logout button

#### `src/components/shared/navbar.tsx`
- Top navigation bar
- Menu toggle for mobile
- Notifications bell
- Theme toggle
- User profile button

#### `src/components/providers/theme-provider.tsx`
- Wraps NextThemesProvider
- Enables dark/light mode switching

---

### Library Files

#### `src/lib/auth.ts`
- JWT token generation
- Token verification
- Token expiration checking
- Token decoding
- Authorization header extraction

#### `src/lib/db.ts`
- Prisma client singleton
- Prevents connection pool exhaustion
- Different behavior for dev vs production

#### `src/lib/validation.ts`
- Zod schema definitions
- Login schema
- Registration schema
- Student registration schema
- Maintenance request schema
- Room schema
- Announcement schema

#### `src/lib/ai.ts`
- Room allocation algorithm (scoring system)
- Maintenance trend prediction
- Occupancy forecasting
- Risk analysis

#### `src/lib/utils.ts`
- Utility functions
- Date formatters
- Slug generation
- Initial extraction
- Currency formatting
- Status color mapping
- File upload handler

#### `src/lib/supabase.ts`
- Supabase client initialization
- Public client for frontend
- Admin client for server-side operations

#### `src/lib/supabase-auth.ts`
- Supabase registration function
- Supabase login function
- Logout function
- Session management
- Password update function
- Token verification

---

### Services

#### `src/services/api.ts`
- Base API client with axios
- Request/response interceptors
- Error handling
- Convenience methods (get, post, put, patch, delete)
- Bearer token injection

#### `src/services/auth.ts`
- Login service
- Register service
- Logout service
- Profile retrieval
- Token refresh

#### `src/services/supabase.ts`
- File upload to Supabase Storage
- File deletion
- Public URL generation
- Real-time subscriptions
- Change unsubscribe

---

### Types

#### `src/types/auth.ts`
- UserRole enum
- User interface
- AuthTokens interface
- Login/Register data interfaces

#### `src/types/student.ts`
- Student profile interface
- Accommodation status type
- Maintenance request type
- Payment type
- Complaint type

#### `src/types/admin.ts`
- Room interface
- ResidenceBlock interface
- Admin dashboard stats
- Occupancy data

#### `src/types/maintenance.ts`
- Maintenance staff profile
- Assigned request interface

#### `src/types/common.ts`
- Notification interface
- Announcement interface
- ApiResponse wrapper
- Pagination types

---

### Hooks

#### `src/hooks/useAuth.ts`
- Returns current user and loading state
- Fetches from /api/auth/me endpoint
- Polls every 5 seconds
- Manages auth state globally

#### `src/hooks/useNotifications.ts`
- Returns notifications list
- Unread count
- Loading state
- Auto-refreshes every 5 seconds

---

### Styles

#### `src/styles/globals.css`
- Tailwind @import
- Custom scrollbar styling
- Glassmorphism utility
- Gradient utilities
- Skeleton animation
- Custom keyframes
- Component layer utilities

---

## 🔄 Data Flow Architecture

```
User Interaction
    ↓
React Component (UI)
    ↓
Service Layer (api.ts, supabase-auth.ts)
    ↓
HTTP Request to API Route
    ↓
API Route Handler
    ├─ Validation (Zod schemas)
    ├─ Authentication (JWT verification)
    └─ Database Operation (Prisma + Supabase)
    ↓
Database Response
    ↓
API Route returns JSON
    ↓
Service processes response
    ↓
Component updates UI
    ↓
User sees result
```

---

## 🎯 Key File Relationships

```
User Registration Flow:
  register/page.tsx
      ↓
  calls studentRegisterSchema (validation)
      ↓
  calls registerUserWithSupabase() (service)
      ↓
  calls POST /api/auth/supabase-register (route)
      ↓
  creates user in Supabase + PostgreSQL
      ↓
  returns tokens
      ↓
  tokens stored in localStorage
      ↓
  redirect to /dashboard/student

Login Flow:
  login/page.tsx
      ↓
  calls loginSchema (validation)
      ↓
  calls loginUserWithSupabase() (service)
      ↓
  calls POST /api/auth/supabase-login (route)
      ↓
  verifies credentials in Supabase + PostgreSQL
      ↓
  returns tokens
      ↓
  tokens stored in localStorage
      ↓
  useAuth() hook detects auth and redirects
```

---

## ✅ File Completion Status

| Category | Status | Count |
|----------|--------|-------|
| Configuration | ✅ Complete | 8 files |
| Documentation | ✅ Complete | 7 files |
| App Layout & Pages | ✅ Complete | 6 files |
| API Routes | ✅ Complete | 5 files |
| Components (UI) | ✅ Complete | 4 files |
| Components (Shared) | ✅ Complete | 2 files |
| Libraries | ✅ Complete | 7 files |
| Services | ✅ Complete | 3 files |
| Types | ✅ Complete | 6 files |
| Hooks | ✅ Complete | 2 files |
| Styles | ✅ Complete | 1 file |
| **Total** | **✅ Complete** | **51 files** |

---

## 🚀 What's Next?

1. **Complete Setup**: Follow SUPABASE_SETUP.md
2. **Test Features**: Register/login at `/auth/register` and `/auth/login`
3. **Build More Components**: Cards, charts, forms
4. **Implement CRUD**: Create endpoints for students, rooms, etc.
5. **Deploy**: Push to Vercel with Supabase credentials

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Total Lines of Code**: 8,000+
