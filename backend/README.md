# DEV@Deakin – Welcome Email (SIT313 Task 2.1P)

A tiny Express app that sends a welcome email to new subscribers using SendGrid.

## Quickstart

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Copy env file**
   ```bash
   cp .env.example .env
   ```
   Then add your `SENDGRID_API_KEY` and `FROM_EMAIL` (the latter must be a verified sender in SendGrid).

3. **Run the server**
   ```bash
   npm start
   ```
   Open http://localhost:3000 and submit your email.

## Notes
- Keep this repo private for submission.
- Do **not** commit your `.env` file.
- The server exposes `POST /subscribe` which expects `{ "email": "you@example.com" }`.