# Quick Reference Card

## Essential Commands

### Setup
```bash
npm install
cp .env.example .env.local
npx prisma generate
npx prisma migrate dev --name init
```

### Development
```bash
npm run dev          # Start dev server
npm run lint         # Run linter
npm run build        # Build for production
npm run start        # Start production server
```

### Database
```bash
npx prisma studio   # Open Prisma UI
npx prisma generate # Generate client
npx prisma migrate dev --name <name>  # Create migration
npx prisma migrate reset  # Reset database
```

---

## Project URLs

- **Homepage**: http://localhost:3000
- **Login**: http://localhost:3000/auth/login
- **Register**: http://localhost:3000/auth/register
- **Student Dashboard**: http://localhost:3000/dashboard/student
- **Admin Dashboard**: http://localhost:3000/dashboard/admin
- **Prisma Studio**: http://localhost:5555

---

## Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Student | student | student123 |
| Manager | manager | manager123 |
| Maintenance | tech | tech123 |

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Landing page |
| `src/app/layout.tsx` | Root layout |
| `src/lib/auth.ts` | JWT utilities |
| `src/lib/db.ts` | Prisma client |
| `src/lib/validation.ts` | Zod schemas |
| `src/lib/ai.ts` | AI algorithms |
| `prisma/schema.prisma` | Database schema |
| `tailwind.config.ts` | Tailwind config |
| `.env.local` | Environment vars |

---

## Component Structure

```
UI Components (src/components/ui/)
├── Button
├── Input
└── Card

Shared Components (src/components/shared/)
├── Sidebar
└── Navbar

Page Components (src/app/)
├── /auth/login
├── /auth/register
├── /dashboard/student
├── /dashboard/admin
├── /dashboard/manager
└── /dashboard/maintenance
```

---

## Database Models

- **User** - Authentication & profiles
- **Student** - Student records
- **Room** - Room information
- **ResidenceBlock** - Buildings
- **Accommodation** - Applications
- **MaintenanceRequest** - Repairs
- **Payment** - Transactions
- **Notification** - Alerts
- **Announcement** - Broadcasts

---

## API Route Pattern

```typescript
// src/app/api/[resource]/[action]/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Logic here
  return NextResponse.json({ data }, { status: 200 })
}
```

---

## Common Development Tasks

### Add New API Endpoint
1. Create schema in `lib/validation.ts`
2. Create route in `app/api/[resource]/route.ts`
3. Create service in `services/[resource].ts`
4. Create component for UI

### Add New Page
1. Create directory in `app/`
2. Create `page.tsx` file
3. Add route to sidebar if dashboard
4. Link from navigation

### Add Database Model
1. Update `prisma/schema.prisma`
2. Run migration: `npx prisma migrate dev --name description`
3. Update types in `types/`
4. Use in API routes

---

## Colors Reference

| Name | Color | Hex |
|------|-------|-----|
| Primary | Deep Blue | #003366 |
| Primary Dark | Darker Blue | #0c3d66 |
| Accent Cyan | Cyan | #00B4D8 |
| Accent Emerald | Emerald | #06D6A0 |
| Dark 900 | Very Dark | #111827 |
| Light Gray | Soft Gray | #F5F5F5 |

---

## Tailwind Utility Classes

```css
/* Custom utilities defined in globals.css */
.glass              /* Glassmorphism effect */
.gradient-primary   /* Primary gradient */
.gradient-accent    /* Accent gradient */
.button             /* Base button styles */
.button-primary     /* Primary button */
.button-secondary   /* Secondary button */
.card               /* Card styles */
.card-glass         /* Glass card */
.input              /* Input styles */
```

---

## Debugging Tips

### Common Issues

1. **Database Connection Failed**
   ```bash
   # Check .env.local DATABASE_URL
   # Ensure PostgreSQL is running
   # Reset database: npx prisma migrate reset
   ```

2. **Auth Token Issues**
   ```bash
   # Check JWT_SECRET in .env.local
   # Verify localStorage in browser dev tools
   # Check token expiration
   ```

3. **Build Errors**
   ```bash
   # Clear cache: rm -rf .next
   # Reinstall: npm ci
   # Rebuild: npm run build
   ```

---

## Performance Tips

- Use React.memo for expensive components
- Lazy load heavy components with dynamic()
- Optimize images with next/image
- Use pagination for large lists
- Cache API responses when appropriate
- Monitor bundle size with: `npm run build`

---

## Security Checklist

- [x] JWT authentication implemented
- [x] Password hashing with bcrypt
- [x] Protected API routes
- [ ] Rate limiting (to implement)
- [ ] CORS configured
- [ ] Input validation with Zod
- [ ] SQL injection prevention via Prisma
- [ ] Environment variables secured

---

## Testing Commands

```bash
npm run test                # Run tests
npm run test:coverage       # Coverage report
npm run test:watch         # Watch mode
npm run lint               # Linting
```

---

## Deployment Checklist

- [ ] Set production DATABASE_URL
- [ ] Generate strong JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Configure NEXT_PUBLIC_API_URL
- [ ] Enable CORS for production domain
- [ ] Setup email service
- [ ] Configure payment gateway
- [ ] Enable monitoring & logging
- [ ] Setup automated backups
- [ ] Test all features

---

## Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: May 2026  
**Keep this handy during development!**
