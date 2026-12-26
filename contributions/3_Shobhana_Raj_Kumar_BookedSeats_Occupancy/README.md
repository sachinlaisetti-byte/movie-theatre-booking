# 3. Shobhana Raj Kumar — Booked Seats & Occupancy Stream

## Files Owned
- `src/db/schema/shobhana_booked_seats.sql`
- `src/models/shobhana_BookedSeat.js`
- `src/validators/shobhana_bookedSeats.validator.js`
- `src/controllers/shobhana_bookedSeats.controller.js`
- `src/routes/shobhana_bookedSeats.routes.js`
- `src/services/shobhana_occupancyStream.service.js`
- `src/controllers/shobhana_reports.controller.js`
- `src/routes/shobhana_reports.routes.js`

## What to Explain in Viva
- `BookedSeat` unique index `{ show, seat }` enforcing zero double-booking at the database level (`409 Conflict` on duplicate).
- `GET /api/reports/occupancy?date=YYYY-MM-DD` streaming CSV using a Mongoose `.cursor()` + object-mode `Transform` stream + `pipeline` from `node:stream/promises`.
- Bad-row logging to `logs/report-rejects.log` without loading all rows into memory.
