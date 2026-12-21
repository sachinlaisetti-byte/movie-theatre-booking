# Movie Theatre Seat Booking API

Backend-only REST API for managing cinema screens, seat layouts, shows, seat bookings (with strict double-booking prevention), async ticket file generation, and streaming CSV occupancy reports.

## Setup from Fresh Clone
```bash
npm install
cp .env.example .env
npm run seed
npm start
```
Open the cinema website at **http://localhost:5000** (or test the API via Postman at `http://localhost:5000/api`).

## Environment Variables (`.env.example`)
- `PORT=5000`
- `NODE_ENV=development`
- `JWT_SECRET=...`
- `JWT_EXPIRES_IN=1d`
- `SQLITE_PATH=./cinema.sqlite`
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `MONGODB_URI=mongodb://127.0.0.1:27017/movie_booking`

## Endpoints (`/api`)
| Method & Path | Roles | Owner |
|---|---|---|
| `GET /api/health` | Public | Sachin |
| `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | Public / Auth | Sachin |
| `GET /api/users`, `PATCH /api/users/:id/role` | `admin` | Sachin |
| `CRUD /api/movies` | Read: All, Write: `admin`, `theatre_manager` | N.V. Karthik Reddy |
| `CRUD /api/screens` | Read: All, Write: `admin` | TRSM Jashwanth |
| `CRUD /api/seats` | Read: All, Write: `admin` | Sai Navadeep |
| `CRUD /api/shows`, `GET /api/shows/:id/seat-map` | Read: All, Write: `admin`, `theatre_manager` | Sachin |
| `CRUD /api/bookings`, `GET /api/bookings/:id/ticket` | Auth (Customer: own only) | Preethoam |
| `CRUD /api/booked-seats`, `GET /api/reports/occupancy?date=YYYY-MM-DD` | Auth / `admin`, `theatre_manager` | Shobhana Raj Kumar |

## Embed vs Reference (MongoDB Phase 2)
`Booking` **references** `User` and `Show` (avoiding duplicated movie/screen data) and **embeds** small owned `ticketInfo` (`fileName`, `generatedAt`).

## Demos & Tests
- `npm run demo:http` / `npm run demo:async` / `npm run demo:streams`
- `node scripts/test-double-booking.js` (10 concurrent requests -> 1x `201`, 9x `409`)
- Import `postman/*.json` into Postman.
