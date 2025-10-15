# KKL Advocates Backend

Node.js + Express backend for KKL Advocates (blog, contact form, admin auth).

## Features
- REST API for blogs (`/api/blogs`)
- Contact form endpoint (`/api/contact`)
- Simple JWT authentication for admin (`/api/auth`)
- SQLite database (via Sequelize) for easy local testing
- Ready for deployment (set env vars and push to Render/Heroku)

## Quick start (local)
1. Install Node.js (v16+ recommended).
2. Copy `.env.sample` to `.env` and fill values.
3. `npm install`
4. `node server.js` or `npm start`
5. Open `http://localhost:5000/api/blogs` to verify.

## Environment variables (.env)
- PORT (optional, default 5000)
- JWT_SECRET (required)
- EMAIL_USER (SMTP user for nodemailer)
- EMAIL_PASS (SMTP password or app-specific password)

## Notes
- This repo uses SQLite by default for simplicity. For production, switch Sequelize config to use Postgres.
- The frontend (your existing HTML) can fetch posts from `/api/blogs` and submit contact form to `/api/contact`.
