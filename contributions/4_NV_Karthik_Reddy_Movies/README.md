# 4. N.V. Karthik Reddy — Movies Module

## Files Owned
- `src/db/schema/karthik_movies.sql`
- `src/models/karthik_Movie.js`
- `src/validators/karthik_movies.validator.js`
- `src/controllers/karthik_movies.controller.js`
- `src/routes/karthik_movies.routes.js`

## What to Explain in Viva
- Movie CRUD (`title`, `duration_min`, `genre`) with Joi validation.
- Role protection: `admin` and `theatre_manager` can create/update/delete; `customer` can only read.
- Dependency check: returns `409 Conflict` if deleting a movie that has scheduled shows.
