# Syllabus Topic Mapping

- **M1**: `package.json`, `demos/http-server.js`, `src/app.js`, `src/server.js`, `src/routes/health.routes.js`, `src/middleware/errorHandler.js`
- **M2**: `src/config/sqlite.js`, `src/db/schema/*.sql`, `src/db/seed.js`, `src/controllers/shows.controller.js` (JOIN), `src/controllers/bookings.controller.js` (JOIN + transactions)
- **M3**: `src/routes/*.js`, `src/controllers/*.js`, `src/validators/*.js`, `src/middleware/validate.js`, `src/utils/response.js`, `postman/*.json`
- **M4**: `src/controllers/auth.controller.js`, `src/middleware/auth.js`, `src/validators/auth.validator.js`, `src/controllers/users.controller.js`
- **M5**: `src/middleware/role.js`, `src/middleware/requestLogger.js`, `src/middleware/errorHandler.js` (`logs/error.log`), `src/routes/auth.routes.js` (rate limit)
- **M6**: `demos/async-styles.js`, `src/services/ticketFile.service.js` (`fs.promises`, async/await)
- **M7**: `demos/buffers-streams.js`, `src/services/occupancyStream.service.js` (Readable async generator, object-mode Transform, `pipeline`)
- **M8**: `demos/mongo-native.js`, `src/config/mongo.js`, `src/models/*.js`
- **M9**: `src/controllers/shows.controller.js` (`GET /api/shows` search, filter, sort, pagination), `postman/*.json`
- **M10**: `src/models/BookedSeat.js` (unique `{ show, seat }` index), `scripts/test-double-booking.js`
