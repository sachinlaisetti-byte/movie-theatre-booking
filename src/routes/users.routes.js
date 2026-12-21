const express = require('express');
const ctrl = require('../controllers/users.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const { idParam, updateRoleBody } = require('../validators/users.validator');

const router = express.Router();

router.use(authenticate, authorizeRoles('admin'));

router.get('/', ctrl.getUsers);
router.patch('/:id/role', validate({ params: idParam, body: updateRoleBody }), ctrl.updateUserRole);

module.exports = router;
