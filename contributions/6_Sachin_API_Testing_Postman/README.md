# 6. Sachin — API Testing & Postman Suite

## Files Owned
- `src/db/schema/sachin_shows.sql`
- `src/models/sachin_Show.js`
- `src/validators/sachin_shows.validator.js`
- `src/controllers/sachin_shows.controller.js`
- `src/routes/sachin_shows.routes.js`
- `src/validators/sachin_auth.validator.js`
- `src/controllers/sachin_auth.controller.js`
- `src/routes/sachin_auth.routes.js`
- `postman/Cinema.postman_environment.json`
- `postman/Auth.postman_collection.json`
- `postman/Movies.postman_collection.json`
- `postman/Screens.postman_collection.json`
- `postman/Seats.postman_collection.json`
- `postman/Shows.postman_collection.json`
- `postman/Bookings.postman_collection.json`
- `postman/BookedSeats.postman_collection.json`
- `scripts/test-double-booking.js`

## What to Explain in Viva
- Automated Postman collections covering success (`200`, `201`, `204`) and failure (`400`, `401`, `403`, `404`, `409`) cases across all endpoints.
- Environment variable chaining (`{{token}}`, `{{showId}}`, `{{bookingId}}`).
- `scripts/test-double-booking.js`: sends 10 concurrent booking requests for the same seat and verifies `1x 201` + `9x 409`.
