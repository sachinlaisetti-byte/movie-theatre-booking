# Viva Guide (All Team Members)

## Common Auth & Streams Questions
1. **How does JWT auth work?** `auth.controller.js` signs `{ id, role }` with `JWT_SECRET`; `middleware/auth.js` verifies the Bearer token and attaches `req.user`.
2. **Why `bcryptjs`?** Hashes passwords with 10 salt rounds so plain-text passwords are never stored or returned.
3. **Why `pipeline` in `occupancyStream.service.js`?** Automatically handles backpressure and cleans up streams on error without loading all rows into memory.

## Per-Member Ownership & Live-Change Points
- **N.V. Karthik Reddy (`movies`)**: `movies.routes.js` -> `validate.js` -> `movies.controller.js`. Live change: max title length in `movies.validator.js` or `ORDER BY` in `movies.controller.js`.
- **TRSM Jashwanth (`screens`)**: `screens.routes.js` -> `screens.controller.js`. Live change: allowed formats in `screens.validator.js` (`2D, 3D, IMAX, 4DX`).
- **Sai Navadeep (`seats`)**: `seats.routes.js` -> `seats.controller.js`. Live change: `seat_type` enum in `seats.validator.js`.
- **Sachin (`shows` & shared base)**: `shows.routes.js` -> `shows.controller.js`. Live change: `limit` max in `shows.validator.js` or `sortCol` whitelist in `shows.controller.js`.
- **Preethoam (`bookings` & ticket file)**: `bookings.routes.js` -> `bookings.controller.js` -> `ticketFile.service.js`. Live change: max 10 seats in `bookings.validator.js` or ticket text format in `ticketFile.service.js`.
- **Shobhana Raj Kumar (`booked_seats` & occupancy stream)**: `bookedSeats.routes.js` -> `bookedSeats.controller.js` & `occupancyStream.service.js`. Live change: `batchSize` in `readShowRowsInBatches()`.
