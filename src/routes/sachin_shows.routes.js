const express = require('express');
const ctrl = require('../controllers/sachin_shows.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const { idParam, createShowBody, updateShowBody, listShowsQuery } = require('../validators/sachin_shows.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', authorizeRoles('admin', 'theatre_manager'), validate({ body: createShowBody }), ctrl.createShow);
router.get('/', validate({ query: listShowsQuery }), ctrl.getShows);
router.get('/:id', validate({ params: idParam }), ctrl.getShowById);
router.get('/:id/seat-map', validate({ params: idParam }), ctrl.getShowSeatMap);
router.put('/:id', authorizeRoles('admin', 'theatre_manager'), validate({ params: idParam, body: updateShowBody }), ctrl.updateShow);
router.delete('/:id', authorizeRoles('admin', 'theatre_manager'), validate({ params: idParam }), ctrl.deleteShow);

module.exports = router;
