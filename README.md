# FF BATTLE ARENA — starter project

This is a starter project, not a deployed service or finished production app.

## Included
- `server/`: Node.js Express API with PostgreSQL-ready Prisma schema, player/admin JWT login, tournament listing and joining.
- `web/`: simple browser frontend.
- `android/`: Android WebView wrapper notes and starter manifest.

## Setup
1. Create a PostgreSQL database (for example, Supabase).
2. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` and `JWT_SECRET`.
3. In `server/`, run `npm install`, `npx prisma generate`, `npx prisma db push`, then `npm start`.
4. Host `web/` as a static site and set `API_BASE` in `web/config.js` to the deployed API URL.
5. For Android, open the Android folder in Android Studio on a computer, set the hosted website URL in `MainActivity.kt`, and build an APK.

The sample admin is created with `npm run seed:admin`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` first. Never deploy with sample secrets.
Tournament entry fees are disabled in this starter. Prize amounts are examples; no payment or payout feature is included.
