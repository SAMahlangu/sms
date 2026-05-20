# Session Management Implementation Guide

## Overview
This document explains the session management system implemented in the Smart Residence Management System. This ensures users can only access the home page after logging out, and that sessions are properly maintained throughout their usage.

## Components Implemented

### 1. **Middleware** (`middleware.ts`)
- **Location**: Root directory of the project
- **Purpose**: Server-side route protection
- **Functionality**:
  - Validates JWT tokens for all requests
  - Redirects authenticated users away from public pages (home, login, register)
  - Redirects unauthenticated users away from protected pages (dashboard)
  - Automatically clears invalid/expired tokens

**Key Routes**:
- `Public paths`: `/`, `/auth/login`, `/auth/register`, `/auth/supabase-login`, `/auth/supabase-register`
- `Protected paths`: `/dashboard/*`

**How it works**:
```
User Request → Middleware validates token → 
  ✓ Valid token + trying public page? → Redirect to /dashboard
  ✓ Valid token + trying protected page? → Allow access
  ✗ Invalid/No token + trying protected page? → Redirect to /auth/login
  ✓ No token + trying public page? → Allow access
```

### 2. **Session Utility** (`src/lib/session.ts`)
- **Purpose**: Client-side session management functions
- **Key Functions**:

| Function | Purpose |
|----------|---------|
| `getSession()` | Retrieves current user session from localStorage |
| `setSession()` | Stores tokens in localStorage |
| `clearSession()` | Removes all session data |
| `isAuthenticated()` | Checks if user has valid token |
| `isTokenValid()` | Validates JWT token expiration |
| `getSessionTimeRemaining()` | Returns milliseconds until token expires |

**Usage**:
```typescript
import { getSession, clearSession, isAuthenticated } from '@/lib/session'

// Check if user is logged in
if (isAuthenticated()) {
  const session = getSession()
  console.log(session.id, session.email, session.role)
}

// Clear session (logout)
clearSession()
```

### 3. **Updated useAuth Hook** (`src/hooks/useAuth.ts`)
- **Improvements**:
  - Uses `isTokenValid()` to check token expiration
  - Calls `/api/auth/logout` API when logging out
  - Properly clears both client and server-side sessions

**Usage**:
```typescript
const { user, isAuthed, logout, isLoading } = useAuth()

// Check authentication status
if (isAuthed) {
  console.log('User is logged in:', user)
}

// Logout when user clicks logout button
await logout()
```

### 4. **Logout API Route** (`src/app/api/auth/logout/route.ts`)
- **Endpoint**: `POST /api/auth/logout`
- **Purpose**: Server-side session cleanup
- **Response**:
```json
{
  "message": "Logged out successfully",
  "data": {
    "success": true
  }
}
```
- **Features**:
  - Clears authentication cookies
  - Validates CORS headers
  - Returns success response for client-side cleanup

### 5. **Home Page Redirect** (`src/app/page.tsx`)
- **Enhancement**: Checks if user is authenticated
- **Behavior**:
  - If logged in → Redirect to `/dashboard`
  - If not logged in → Show home page content
  - Displays loading state while checking authentication

**Implementation**:
```typescript
useEffect(() => {
  if (isAuthenticated()) {
    router.replace('/dashboard')
  }
}, [router])
```

### 6. **Login Page** (`src/app/auth/login/page.tsx`)
- **Updated to**:
  - Save tokens using `setSession()`
  - Set document cookies for middleware validation
  - Redirect to appropriate dashboard based on user role

**Token Storage**:
```typescript
setSession(result.tokens.accessToken, result.tokens.refreshToken)

// Also set cookies for middleware
document.cookie = `accessToken=${accessToken}; path=/; max-age=86400`
document.cookie = `refreshToken=${refreshToken}; path=/; max-age=604800`
```

### 7. **Register Page** (`src/app/auth/register/page.tsx`)
- **Same improvements as login page**
- Tokens saved and cookies set upon successful registration

### 8. **Navbar with Logout** (`src/components/shared/navbar.tsx`)
- **New Features**:
  - User dropdown menu with profile info
  - Logout button
  - Logout triggers `/api/auth/logout` and clears session
  - Redirects to home page after logout

## Session Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ User Visits Home Page                                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │ isAuthenticated()?      │
            └─────────┬──────────────┘
                  Yes │ No
                      │
        ┌─────────────┘│
        │              │
        ▼              ▼
   Redirect to    Show Home
   /dashboard     Page
        │              │
        │              ▼
        │         User Clicks
        │         "Sign In/Register"
        │              │
        │              ▼
        │         Login/Register Page
        │         (Redirect if already authed)
        │              │
        │              ▼
        │         Submit Credentials
        │              │
        │              ▼
        │         setSession() + Set Cookies
        │              │
        └─────────────►Redirect to Dashboard
                       │
                       ▼
                  ┌──────────────────┐
                  │ Dashboard Access │
                  │ (Protected)      │
                  └────────┬─────────┘
                           │
                           ▼
                  User clicks Logout
                           │
                           ▼
                  Call /api/auth/logout
                           │
                           ▼
                  clearSession() + Clear Cookies
                           │
                           ▼
                  ┌─────────────────────┐
                  │ Redirect to Home    │
                  │ (Now can access!)   │
                  └─────────────────────┘
```

## Token Management

### Token Expiration
- **Access Token**: 24 hours (86400 seconds)
- **Refresh Token**: 7 days (604800 seconds)
- Tokens expire automatically and user is logged out

### Token Storage
- **localStorage**: For client-side access
- **Cookies**: For middleware validation
  - `accessToken`: Sets `max-age=86400` (24 hours)
  - `refreshToken`: Sets `max-age=604800` (7 days)
  - Both set with `path=/` and `SameSite=Lax`

## Security Features

1. **JWT Validation**: All tokens are validated before granting access
2. **Expired Token Handling**: Automatically clears expired tokens
3. **Cookie Security**: Cookies are SameSite protected and path-scoped
4. **Middleware Protection**: Server-side route validation
5. **Logout Clearance**: All session data cleared on logout

## Testing the Session System

### Test 1: Redirecting Authenticated Users
```
1. Login with valid credentials
2. Navigate to / (home page)
3. Should redirect to /dashboard
✓ Expected: Auto-redirect to dashboard
```

### Test 2: Preventing Unauthenticated Access
```
1. Clear localStorage and cookies
2. Navigate to /dashboard
3. Should redirect to /auth/login
✓ Expected: Auto-redirect to login page
```

### Test 3: Logout Functionality
```
1. Login successfully
2. Click the User menu → Logout
3. Should redirect to home page
4. Attempt to access /dashboard
5. Should redirect to /auth/login
✓ Expected: Session cleared, protected routes blocked
```

### Test 4: Token Expiration
```
1. Login successfully
2. Wait for 24 hours (or modify token exp in JWT)
3. Try to access protected page
4. Should redirect to /auth/login
✓ Expected: Expired token automatically cleared
```

## Configuration

### Token Expiration Times
Edit `src/lib/auth.ts` to adjust token expiration:
```typescript
// Access token - currently 24 hours
export function generateAccessToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' })
}

// Refresh token - currently 7 days
export function generateRefreshToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}
```

### Public/Protected Routes
Edit `middleware.ts` to adjust which routes are public or protected:
```typescript
const publicPaths = ['/', '/auth/login', '/auth/register']
const protectedPaths = ['/dashboard']
```

## Troubleshooting

### Issue: User can access home page while logged in
**Solution**: 
- Ensure `isAuthenticated()` is being called in home page
- Check that tokens are properly stored in localStorage
- Verify middleware is configured correctly

### Issue: Logged out user can still access dashboard
**Solution**:
- Clear browser cookies and localStorage
- Verify middleware is running (check `middleware.ts` matches routes)
- Ensure `/api/auth/logout` is clearing cookies

### Issue: Session keeps expiring
**Solution**:
- Check token expiration times in `src/lib/auth.ts`
- Verify JWT_SECRET environment variable is set
- Consider implementing token refresh endpoint

## Next Steps

### Future Enhancements
1. **Token Refresh**: Implement automatic token refresh using refresh token
2. **Session Persistence**: Save session expiry time and warn user before logout
3. **Multi-Tab Sync**: Sync session across browser tabs
4. **Activity Tracking**: Log user activity and auto-logout on inactivity
5. **Two-Factor Authentication**: Add 2FA for enhanced security

## Files Modified/Created

| File | Status | Purpose |
|------|--------|---------|
| `middleware.ts` | ✅ Created | Route protection and redirects |
| `src/lib/session.ts` | ✅ Created | Session management utilities |
| `src/app/api/auth/logout/route.ts` | ✅ Created | Logout endpoint |
| `src/hooks/useAuth.ts` | ✅ Modified | Updated logout functionality |
| `src/app/page.tsx` | ✅ Modified | Added auth check and redirect |
| `src/app/auth/login/page.tsx` | ✅ Modified | Token storage with cookies |
| `src/app/auth/register/page.tsx` | ✅ Modified | Token storage with cookies |
| `src/components/shared/navbar.tsx` | ✅ Modified | Added logout button |

---

**Last Updated**: May 2026  
**Version**: 1.0  
**Status**: Fully Implemented
