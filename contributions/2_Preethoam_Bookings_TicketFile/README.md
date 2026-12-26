# 2. Preethoam — Bookings & Ticket File

## Files Owned
- `src/db/schema/preethoam_bookings.sql`
- `src/models/preethoam_Booking.js`
- `src/validators/preethoam_bookings.validator.js`
- `src/controllers/preethoam_bookings.controller.js`
- `src/routes/preethoam_bookings.routes.js`
- `src/services/preethoam_ticketFile.service.js`

## What to Explain in Viva
- All-or-nothing booking creation & seat updates (max 10 seats, no duplicates, no past shows, server-calculated `total_amount`).
- Customer ownership check (`403` if accessing/cancelling someone else's booking).
- Async ticket file generation (`tickets/ticket-<id>.txt`) using `fs.promises` and authenticated download (`GET /api/bookings/:id/ticket`).
- `DELETE /api/bookings/:id` marks status `cancelled`, releases `BookedSeat` records, and updates the ticket file.

<!-- Contributor: preethoam12345 -->
