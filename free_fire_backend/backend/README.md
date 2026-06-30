# Free Fire Arena - Backend API

Node.js + Express + MongoDB backend for the Free Fire Arena tournament platform.
Replaces the frontend's localStorage-based `DataContext` with a real database and admin-controlled API.

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:
- `MONGO_URI` — your MongoDB connection string (local or MongoDB Atlas)
- `JWT_SECRET` — any long random string
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` — from your Cloudinary dashboard (free tier works fine, supports both images and videos)
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — the account that will be made admin when you run the seed script

Create the admin account and default settings/banners/rules documents:
```bash
npm run seed
```

Start the server:
```bash
npm run dev      # with nodemon, auto-restarts on changes
# or
npm start
```

Server runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

## Auth

All protected routes expect a header: `Authorization: Bearer <token>`.
Token is returned from `/api/auth/register` and `/api/auth/login`.

| Method | Route | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Create a user account |
| POST | /api/auth/login | Public | Log in, returns JWT |
| GET | /api/auth/me | User | Get current logged-in user |

To make a user an admin later, manually update their `role` field to `"admin"` in MongoDB (e.g. via MongoDB Compass or `mongosh`), or seed a fresh admin via `npm run seed`.

## Squads

| Method | Route | Access |
|---|---|---|
| GET | /api/squads | User (own) / Admin (all) |
| GET | /api/squads/:id | Owner / Admin |
| POST | /api/squads | User |
| PUT | /api/squads/:id | Owner / Admin |
| DELETE | /api/squads/:id | Owner / Admin |

## Tournaments

| Method | Route | Access |
|---|---|---|
| GET | /api/tournaments | Public |
| GET | /api/tournaments/:id | Public |
| POST | /api/tournaments | Admin |
| PUT | /api/tournaments/:id | Admin |
| PATCH | /api/tournaments/:id/status | Admin — body: `{ "status": "upcoming\|live\|completed\|cancelled" }` |
| PATCH | /api/tournaments/:id/room | Admin — body: `{ "roomId", "roomPassword" }`, auto-notifies approved players |
| DELETE | /api/tournaments/:id | Admin |

## Payments (Join Tournament)

| Method | Route | Access |
|---|---|---|
| GET | /api/payments | User (own) / Admin (all) |
| POST | /api/payments | User — body: `{ tournamentId, squadId, squadName, utr, screenshot }` |
| PATCH | /api/payments/:id/approve | Admin |
| PATCH | /api/payments/:id/reject | Admin |

## Results (Match Results)

| Method | Route | Access |
|---|---|---|
| GET | /api/results | User |
| POST | /api/results | Admin — publish a result, auto-notifies the user |
| PUT | /api/results/:id | Admin |
| DELETE | /api/results/:id | Admin |

## Notifications

| Method | Route | Access |
|---|---|---|
| GET | /api/notifications | User |
| PATCH | /api/notifications/:id/read | User |
| PATCH | /api/notifications/read-all | User |
| POST | /api/notifications/compose | Admin — body: `{ target: "all"\|"tournament"\|"specific", tournamentId?, userId?, title, message }` |

## Settings / Rules / Branding

| Method | Route | Access |
|---|---|---|
| GET / PUT | /api/settings | Public read / Admin write — site name, colors, social links, policies |
| GET / PUT | /api/rules | Public read / Admin write — home rules + announcements |

## Banners & Home Screen Video

| Method | Route | Access |
|---|---|---|
| GET | /api/banners | Public — returns `{ homeBanner, tournamentBanner, popupBanner, homeVideo: { type, url } }` |
| PUT | /api/banners | Admin — update image banner URLs |
| POST | /api/banners/video/upload | Admin — multipart form, field name `video`, uploads file to Cloudinary |
| PUT | /api/banners/video/url | Admin — body: `{ "url": "https://..." }`, sets an external video link (e.g. YouTube) |
| DELETE | /api/banners/video | Admin — removes the current home screen video |

### Home screen video usage on the frontend

```js
const { homeVideo } = await fetch('/api/banners').then(r => r.json());

if (homeVideo.type === 'upload') {
  // homeVideo.url is a direct Cloudinary mp4 link - use a native <video> tag
  // <video src={homeVideo.url} autoPlay loop muted playsInline />
} else if (homeVideo.type === 'url') {
  // homeVideo.url could be a YouTube link or any external link - embed accordingly
}
```

Admin upload example:
```js
const formData = new FormData();
formData.append('video', file); // file from <input type="file" accept="video/*" />

await fetch('/api/banners/video/upload', {
  method: 'POST',
  headers: { Authorization: `Bearer ${adminToken}` },
  body: formData,
});
```

## Generic Image Upload

| Method | Route | Access |
|---|---|---|
| POST | /api/upload/image | User — multipart form, field name `image`. Returns `{ url, cloudinaryId }` — use this URL when creating squads (player screenshots) or payments (UTR screenshot) |

## Connecting the existing React frontend

Replace the `DataContext.jsx` localStorage logic with `fetch`/`axios` calls to these endpoints,
and add an `Authorization: Bearer <token>` header (store the JWT from login in `AuthContext` /
localStorage) on every protected request. The response shapes intentionally mirror the existing
mock JSON structure (tournaments, squads, payments, results, notifications, settings, banners,
rules) so the existing components should need minimal changes beyond swapping the data source.
