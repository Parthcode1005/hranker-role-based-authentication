# Role Based Authentication

A simple role-based auth system using Node.js, Express, SQLite and JWT.

## Setup

```bash
npm install
```

Create a `.env` file:

```
JWT_SECRET=your_secret_here
PORT=3000
```

Seed an admin user:

```bash
node seed-admin.js "Admin" "admin@test.com" "password123"
```

Run the server:

```bash
npm start
```

Open http://localhost:3000

## API Routes

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login and get JWT token
- `GET /api/auth/me` - get current user (requires token)
<!-- - `POST /api/auth/create-admin` - create admin user (admin only) -->

## Tech Stack

- Express.js
- better-sqlite3
- bcryptjs for password hashing
- jsonwebtoken for JWT
- Vanilla HTML/CSS/JS frontend
