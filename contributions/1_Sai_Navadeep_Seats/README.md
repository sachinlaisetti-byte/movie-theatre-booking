# 1. Sai Navadeep — Seats Module

## Files Owned
- `src/db/schema/navadeep_seats.sql`
- `src/models/navadeep_Seat.js`
- `src/validators/navadeep_seats.validator.js`
- `src/controllers/navadeep_seats.controller.js`
- `src/routes/navadeep_seats.routes.js`

## What to Explain in Viva
- Seat layout per screen (`row_label`, `seat_number`, `seat_type`: `standard | premium | vip`).
- Unique compound index `(screen, row_label, seat_number)` so the same seat cannot be added twice on one screen.
- Admin-only write access (`POST`, `PUT`, `DELETE`), while all authenticated users can read seats.
- `409 Conflict` if deleting a seat that already has bookings.

<!-- Contributor: Sai Navadeep -->
