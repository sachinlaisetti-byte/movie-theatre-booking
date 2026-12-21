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

## Team Contributions (In Order)
1. **Sai Navadeep** — Seats (`src/db/schema/seats.sql`, `src/routes/seats.routes.js`, `src/controllers/seats.controller.js`, `src/validators/seats.validator.js`, `src/models/Seat.js`)
2. **Preethoam** — Bookings & Ticket File (`src/db/schema/bookings.sql`, `src/routes/bookings.routes.js`, `src/controllers/bookings.controller.js`, `src/validators/bookings.validator.js`, `src/services/ticketFile.service.js`, `src/models/Booking.js`)
3. **Shobhana Raj Kumar** — Booked Seats & Occupancy Stream (`src/db/schema/booked_seats.sql`, `src/routes/bookedSeats.routes.js`, `src/controllers/bookedSeats.controller.js`, `src/services/occupancyStream.service.js`, `src/routes/reports.routes.js`, `src/controllers/reports.controller.js`, `src/models/BookedSeat.js`)
4. **N.V. Karthik Reddy** — Movies (`src/db/schema/movies.sql`, `src/routes/movies.routes.js`, `src/controllers/movies.controller.js`, `src/validators/movies.validator.js`, `src/models/Movie.js`)
5. **TRSM Jashwanth** — Screens (`src/db/schema/screens.sql`, `src/routes/screens.routes.js`, `src/controllers/screens.controller.js`, `src/validators/screens.validator.js`, `src/models/Screen.js`)
6. **Sachin** — Shared Base, Auth, Shows, Frontend & **Postman API Testing Suite** (`src/app.js`, `src/server.js`, `src/config/`, `src/middleware/`, `src/routes/auth.routes.js`, `src/routes/shows.routes.js`, `src/controllers/shows.controller.js`, `src/models/Show.js`, `public/`, `postman/*.json`, `scripts/test-double-booking.js`)

## Embed vs Reference (MongoDB Phase 2)
`Booking` **references** `User` and `Show` (avoiding duplicated movie/screen data) and **embeds** small owned `ticketInfo` (`fileName`, `generatedAt`).

## Demos & Tests
- `npm run demo:http` / `npm run demo:async` / `npm run demo:streams`
- `node scripts/test-double-booking.js` (10 concurrent requests -> 1x `201`, 9x `409`)
- Import `postman/*.json` into Postman.
