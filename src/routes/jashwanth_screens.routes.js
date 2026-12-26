const express = require('express');
const ctrl = require('../controllers/jashwanth_screens.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const { idParam, createScreenBody, updateScreenBody } = require('../validators/jashwanth_screens.validator');

const router = express.Router();
router.use(authenticate);

router.post('/', authorizeRoles('admin'), validate({ body: createScreenBody }), ctrl.createScreen);
router.get('/', ctrl.getScreens);
router.get('/:id', validate({ params: idParam }), ctrl.getScreenById);
router.put('/:id', authorizeRoles('admin'), validate({ params: idParam, body: updateScreenBody }), ctrl.updateScreen);
router.delete('/:id', authorizeRoles('admin'), validate({ params: idParam }), ctrl.deleteScreen);

module.exports = router;
