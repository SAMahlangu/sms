# Session Management - Quick Reference

## 🔐 How It Works

**When User Logs In:**
- ✅ Tokens stored in localStorage
- ✅ Tokens stored as cookies
- ✅ Redirected to appropriate dashboard

**When User Is on Home Page:**
- ✅ System checks for valid session
- ✅ If logged in → Auto-redirect to dashboard
- ✅ If logged out → Show home page normally

**When User Logs Out:**
- ✅ Click "Logout" in user dropdown menu (navbar)
- ✅ Session cleared on server and client
- ✅ Tokens removed from localStorage and cookies
- ✅ Redirected back to home page
- ✅ Cannot access dashboard until logging in again

## 📁 Key Files

| File | Purpose |
|------|---------|
| `middleware.ts` | Route protection (server-side) |
| `src/lib/session.ts` | Session utilities |
| `src/app/api/auth/logout/route.ts` | Logout endpoint |
| `src/components/shared/navbar.tsx` | Logout button |

## 💡 Quick Usage

### Check if User is Logged In
```typescript
import { isAuthenticated, getSession } from '@/lib/session'

if (isAuthenticated()) {
  const user = getSession()
  console.log(user.id, user.email, user.role)
}
```

### Using useAuth Hook
```typescript
import { useAuth } from '@/hooks'

export default function MyComponent() {
  const { user, isAuthed, logout } = useAuth()
  
  if (!isAuthed) return <p>Not logged in</p>
  
  return (
    <button onClick={logout}>
      Logout
    </button>
  )
}
```

## 🔄 Session Flow

```
Login → Store Tokens → Redirect to Dashboard
  ↓
Access Protected Page → Middleware validates → Allow access
  ↓
Click Home Button → Already logged in? → Redirect to Dashboard
  ↓
Click Logout → Clear Session → Redirect to Home
  ↓
Access Home Page → Not logged in → Show normally
```

## 🛡️ Security

- JWT tokens expire after 24 hours (access) / 7 days (refresh)
- Tokens validated on every request
- Cookies set with SameSite protection
- Expired tokens automatically cleared

## ✅ Testing Checklist

- [ ] Login redirects to dashboard
- [ ] Home page redirects to dashboard if logged in
- [ ] Can access /dashboard while logged in
- [ ] Cannot access /dashboard after logout
- [ ] Logout button works and clears session
- [ ] Tokens expire after timeout period

## 🐛 Debugging

**Check if authenticated:**
```typescript
import { isAuthenticated } from '@/lib/session'
console.log(isAuthenticated()) // true or false
```

**Check stored tokens:**
```javascript
console.log(localStorage.getItem('accessToken'))
console.log(localStorage.getItem('refreshToken'))
console.log(document.cookie)
```

**Clear session manually:**
```typescript
import { clearSession } from '@/lib/session'
clearSession()
```

## 📝 Environment Variables

Ensure these are set in `.env.local`:
```
JWT_SECRET=your-jwt-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

**For detailed documentation, see: [SESSION_MANAGEMENT.md](./SESSION_MANAGEMENT.md)**
