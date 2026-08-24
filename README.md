# WorkLink MVP — Completed React Frontend

WorkLink is a workforce marketplace designed around the product promise:

> **The Right Worker. The Right Place. The Right Time.**

This frontend MVP implements the main product journey from the WorkLink concept: job discovery, worker selection, ratings/reputation, confirmation, emergency hiring, notifications and role-based administration.

## Tech Stack

- React 18
- JavaScript / JSX
- Vite
- React Router
- Lucide React
- CSS
- Mock service layer ready for Spring Boot integration

## Run locally

Requirements:

- Node.js 18+

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Demo Credentials

### Admin

```text
Email: admin@worklink.demo
Password: Admin@123
```

### Manager

```text
Email: manager@worklink.demo
Password: Manager@123
```

### Worker

```text
Email: worker@worklink.demo
Password: Worker@123
```

These are frontend demo credentials only.

## Implemented Features

### Authentication

- Role-based login
- Admin / Manager / Worker
- Protected routes
- Role-based redirects
- Persistent demo session using localStorage
- Logout
- Invalid credential handling
- Loading state

### Manager

- Dashboard
- Active jobs
- Application pipeline
- Worker directory
- Worker sorting
- Job posting
- Application review
- Worker selection
- Confirmation monitoring
- Emergency hiring
- Emergency incentive
- Notifications
- Messaging
- Profile
- Company profile
- Settings

### Worker

- Dashboard
- Recommended jobs
- Job marketplace
- Search and profession filtering
- Apply to jobs
- Application history
- Upcoming work
- Attendance confirmation
- Work history
- Ratings/reputation
- Notifications
- Messaging
- Profile
- Settings

### Admin

- Platform dashboard
- User management
- User status management
- Job moderation
- Application monitoring
- Complaints
- Complaint resolution
- Reports
- Reliability metrics
- Platform settings

## WorkLink Emergency Hiring Flow

The MVP demonstrates:

```text
Manager posts job
       ↓
Workers apply
       ↓
Manager reviews applicants
       ↓
Workers selected
       ↓
Selected workers confirm
       ↓
Worker does not confirm
       ↓
Emergency hiring
       ↓
Nearby available workers notified
       ↓
Emergency incentive offered
       ↓
Replacement worker accepts
```

Example:

```text
Normal pay       ₹1,000/day
Emergency bonus  ₹200/day
Emergency offer  ₹1,200/day
```

## Project Structure

```text
src/
├── constants/
│   ├── roles.js
│   └── routes.js
├── context/
│   ├── AuthContext.jsx
│   └── ToastContext.jsx
├── data/
│   └── mockData.js
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── jobService.js
│   ├── workerService.js
│   ├── applicationService.js
│   ├── notificationService.js
│   ├── messageService.js
│   └── adminService.js
├── components/
│   └── common/
├── main.jsx
├── index.css
└── styles.css
```

## Spring Boot Integration

The frontend already contains an API abstraction:

```text
src/services/api.js
```

Set:

```text
VITE_API_BASE_URL=http://localhost:8080/api
```

Then replace mock service implementations with API calls.

Suggested backend endpoints:

```text
POST   /api/auth/login

GET    /api/jobs
POST   /api/jobs
GET    /api/jobs/{id}
PUT    /api/jobs/{id}
DELETE /api/jobs/{id}

GET    /api/workers
GET    /api/workers/{id}

GET    /api/applications
POST   /api/applications
PATCH  /api/applications/{id}/status

POST   /api/jobs/{id}/confirm
POST   /api/jobs/{id}/emergency-hiring

GET    /api/notifications
PATCH  /api/notifications/{id}/read

GET    /api/messages
POST   /api/messages

POST   /api/ratings
POST   /api/complaints

GET    /api/admin/users
PATCH  /api/admin/users/{id}/status
GET    /api/admin/reports
GET    /api/admin/complaints
```

## JWT Authentication

The current `authService.js` is intentionally a mock implementation.

Replace:

```text
authService.login()
```

with a real Spring Boot request:

```text
POST /api/auth/login
```

Expected response:

```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": 1,
    "name": "Rajesh Manager",
    "email": "manager@example.com",
    "role": "MANAGER"
  }
}
```

The existing authentication context is already structured around:

```text
user
role
token
isAuthenticated
login()
logout()
```

## Important Production Notes

The demo login is not production authentication.

For production:

- Use Spring Security
- Use JWT access tokens
- Enforce authorization on the backend
- Never trust frontend role checks as the security boundary
- Never store plaintext passwords
- Configure CORS correctly
- Validate all API input
- Handle token expiry
- Use HTTPS
- Use environment variables for API configuration
- Add proper error handling and request cancellation

## UI Theme

Primary:

```text
#2563EB
```

Navy:

```text
#0F172A
```

Background:

```text
#F8FAFC
```

Success:

```text
#16A34A
```

Warning:

```text
#F59E0B
```

Emergency:

```text
#DC2626
```

Purple analytics accent:

```text
#7C3AED
```

The interface intentionally uses blue/white/slate as the dominant palette and reserves orange/red for attention and emergency states.

## Important

This is an MVP frontend. The mock services simulate network latency and store demo changes in memory. Refreshing the browser resets mock service state, while the demo authentication session persists through localStorage.
