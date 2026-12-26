const express = require('express');
const ctrl = require('../controllers/karthik_movies.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const { idParam, createMovieBody, updateMovieBody } = require('../validators/karthik_movies.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', authorizeRoles('admin', 'theatre_manager'), validate({ body: createMovieBody }), ctrl.createMovie);
router.get('/', ctrl.getMovies);
router.get('/:id', validate({ params: idParam }), ctrl.getMovieById);
router.put('/:id', authorizeRoles('admin', 'theatre_manager'), validate({ params: idParam, body: updateMovieBody }), ctrl.updateMovie);
router.delete('/:id', authorizeRoles('admin', 'theatre_manager'), validate({ params: idParam }), ctrl.deleteMovie);

module.exports = router;
