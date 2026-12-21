# Team Commit Plan

## Phase 1 (Tag: `v1-sqlite`)
1. **Sachin (Shared Base)**: `package.json`, `.env.example`, `.gitignore`, `src/app.js`, `src/server.js`, `src/config/`, `src/middleware/`, `src/utils/`, `src/routes/auth.routes.js`, `src/controllers/auth.controller.js`, `src/validators/auth.validator.js`, `src/routes/users.routes.js`, `src/controllers/users.controller.js`, `src/validators/users.validator.js`, `src/db/schema/users.sql`, `src/db/seed.js`
2. **N.V. Karthik Reddy (`movies`)**: `src/db/schema/movies.sql`, `src/routes/movies.routes.js`, `src/controllers/movies.controller.js`, `src/validators/movies.validator.js`, `postman/Movies.postman_collection.json`
3. **TRSM Jashwanth (`screens`)**: `src/db/schema/screens.sql`, `src/routes/screens.routes.js`, `src/controllers/screens.controller.js`, `src/validators/screens.validator.js`, `postman/Screens.postman_collection.json`
4. **Sai Navadeep (`seats`)**: `src/db/schema/seats.sql`, `src/routes/seats.routes.js`, `src/controllers/seats.controller.js`, `src/validators/seats.validator.js`, `postman/Seats.postman_collection.json`
5. **Sachin (`shows`)**: `src/db/schema/shows.sql`, `src/routes/shows.routes.js`, `src/controllers/shows.controller.js`, `src/validators/shows.validator.js`, `postman/Shows.postman_collection.json`
6. **Preethoam (`bookings`)**: `src/db/schema/bookings.sql`, `src/routes/bookings.routes.js`, `src/controllers/bookings.controller.js`, `src/validators/bookings.validator.js`, `src/services/ticketFile.service.js`, `postman/Bookings.postman_collection.json`
7. **Shobhana Raj Kumar (`booked_seats` & `occupancy`)**: `src/db/schema/booked_seats.sql`, `src/routes/bookedSeats.routes.js`, `src/controllers/bookedSeats.controller.js`, `src/validators/bookedSeats.validator.js`, `src/services/occupancyStream.service.js`, `src/routes/reports.routes.js`, `src/controllers/reports.controller.js`, `postman/BookedSeats.postman_collection.json`

## Phase 2 (Tag: `v2-mongodb`)
Each owner commits their corresponding `src/models/<Resource>.js` file and tests.
- **Frontend Add-on**: `public/index.html`, `public/css/style.css`, `public/js/app.js` (served from `src/app.js`).
