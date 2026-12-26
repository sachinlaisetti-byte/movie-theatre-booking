const express = require('express');
const rateLimit = require('express-rate-limit');
const ctrl = require('../controllers/sachin_auth.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { registerBody, loginBody } = require('../validators/sachin_auth.validator');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { message: 'Too many login attempts. Please try again later.', details: [] },
  },
});

router.post('/register', validate({ body: registerBody }), ctrl.register);
router.post('/login', loginLimiter, validate({ body: loginBody }), ctrl.login);
router.get('/me', authenticate, ctrl.getMe);

module.exports = router;
