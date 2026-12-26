# 5. TRSM Jashwanth — Screens Module

## Files Owned
- `src/db/schema/jashwanth_screens.sql`
- `src/models/jashwanth_Screen.js`
- `src/validators/jashwanth_screens.validator.js`
- `src/controllers/jashwanth_screens.controller.js`
- `src/routes/jashwanth_screens.routes.js`

## What to Explain in Viva
- Screen CRUD (`name` unique, `format` enum: `2D | 3D | IMAX | 4DX`).
- Admin-only write access (`authorizeRoles('admin')`).
- Dependency check: returns `409 Conflict` if deleting a screen that has seats or shows.

<!-- Contributor: trsmjashwanth-hub -->
