# Authentication API

A simple authentication API built with Node.js, Express, and PostgreSQL. Includes signup, signin, and password reset functionality.

## Prerequisites

You'll need these installed:

- **Node.js** (v22.13.0)
- **PostgreSQL** or **Docker** (for the database)

## Getting Started

### 1. Install Dependencies

```bash
npm i
```

### 2. Set Up Environment Variables

Create a `.env` file in the root:

```
DATABASE_URL="postgresql://postgres:password@localhost:5432/store_db"
JWT_SECRET="dev-secret-key"
```

### 3. Set Up Database

Run the migration to create tables:

```bash
npx prisma migrate dev --name init
```

Then seed with test users:

```bash
npx ts-node prisma/seed.ts
```

This creates two test accounts:
- `oliver@test.com` / `passwordTest1`
- `monica@test.com` / `passwordTest2`

### 4. Start the Server

```bash
npm run dev
```

Server will be at `http://localhost:3000`

## API Endpoints

All endpoints are POST requests to `/api/v1/auth/...`

### Sign Up
`POST /api/auth/signup`

```json
{
  "email": "newUser@test.com",
  "password": "password",
  "name": "newUser"
}
```

Returns user data + JWT token.

### Sign In
`POST /api/auth/signin`

```json
{
  "email": "oliver@test.com",
  "password": "passwordTest1"
}
```

Returns user data + JWT token.

### Forgot Password
`POST /api/auth/forgot-password`

```json
{
  "email": "oliver@test.com"
}
```

Returns a reset token

### Reset Password
`POST /api/auth/reset-password`

```json
{
  "token": "your_reset_token",
  "newPassword": "newPassword"
}
```

Updates password. Use the token from forgot-password endpoint.