# NestJS users and authentication API

NestJS starter using MongoDB/Mongoose. It provides email/password registration and login, Google OAuth, username and password recovery, self-service profile endpoints, and admin-only user management.

## Run locally

1. Install Node.js 20+ and MongoDB.
2. Copy `.env.example` to `.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. For Google sign-in, configure OAuth credentials and the callback URL in Google Cloud Console. Register `http://localhost:3000/auth/google/callback` as an authorized redirect URI.
4. Configure SMTP for recovery emails. In development without SMTP, the recovery email contents are logged by the API.
5. Run `npm install`, then `npm run start:dev`.

The API is served under `/api`. Registration creates regular users only. To bootstrap an administrator, promote the account directly in MongoDB (`role: "admin"`) using a trusted database tool; there is intentionally no public endpoint for granting admin privileges.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register with name, email, username, password |
| POST | `/api/auth/login` | Email/password login |
| GET | `/api/auth/google` | Start Google OAuth |
| GET | `/api/auth/google/callback` | OAuth callback; redirects to `FRONTEND_URL/auth/callback?access_token=...` |
| POST | `/api/auth/forgot-username` | Email username recovery |
| POST | `/api/auth/forgot-password` | Send short-lived password reset link |
| POST | `/api/auth/reset-password` | Set a new password using token |
| GET/PATCH | `/api/users/me` | View/update current user's profile |
| GET/POST | `/api/users` | List/create users (admin only) |
| GET/PATCH/DELETE | `/api/users/:id` | Find/update/delete users (admin only) |

Send protected API requests with `Authorization: Bearer <accessToken>`. Passwords are hashed with bcrypt. Recovery tokens are random, stored only as SHA-256 hashes, and expire after 30 minutes. Recovery endpoints return generic responses to reduce account enumeration.

Before production, use HTTPS, set a strong secret, configure restrictive CORS, use a verified mail provider, and consider storing OAuth tokens in a secure HTTP-only cookie instead of returning the access token through a redirect URL.
