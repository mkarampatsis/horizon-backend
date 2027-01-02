# NestJS users and authentication API

NestJS starter using MongoDB/Mongoose. It provides email/password registration and login, Google ID-token login from an Angular client, username and password recovery, self-service profile endpoints, and admin-only user management.

## Run locally

1. Install Node.js 20.19+ (or Node.js 22.12+) and MongoDB. Nest 12's ESM packages require these minimum runtime versions.
2. Copy `.env.example` to `.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Configure the Google OAuth web client ID in Angular and set the same value as `GOOGLE_CLIENT_ID` in the backend `.env` file.
4. Configure SMTP for recovery emails. In development without SMTP, the recovery email contents are logged by the API.
5. Run `npm install`, then `npm run start:dev`.

The API is served under `/api`. Registration creates regular users only. To bootstrap an administrator, promote the account directly in MongoDB (`role: "admin"`) using a trusted database tool; there is intentionally no public endpoint for granting admin privileges.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register with name, email, username, password |
| POST | `/api/auth/login` | Email/password login |
| POST | `/api/auth/google` | Verify an Angular Google ID token, find or create the user, and return an app JWT |
| POST | `/api/auth/forgot-username` | Email username recovery |
| POST | `/api/auth/forgot-password` | Send short-lived password reset link |
| POST | `/api/auth/reset-password` | Set a new password using token |
| GET/PATCH | `/api/users/me` | View/update current user's profile |
| GET/POST | `/api/users` | List/create users (admin only) |
| GET/PATCH/DELETE | `/api/users/:id` | Find/update/delete users (admin only) |

Send protected API requests with `Authorization: Bearer <accessToken>`. For Google login, send `{ "token": "<Google ID token>" }` to `/api/auth/google`; this endpoint expects an ID token (credential), not a Google access token. The backend verifies the token signature, expiry, issuer, and audience against `GOOGLE_CLIENT_ID`, then requires a verified email. It links an existing account by email or creates one, and returns the app JWT. Passwords are hashed with bcrypt. Recovery tokens are random, stored only as SHA-256 hashes, and expire after 30 minutes. Recovery endpoints return generic responses to reduce account enumeration.

Before production, use HTTPS, set a strong secret, configure restrictive CORS, use a verified mail provider, and consider storing OAuth tokens in a secure HTTP-only cookie instead of returning the access token through a redirect URL.
