// Health check controller
const { sendSuccess } = require('../utils/response');

function getHealth(req, res) {
  return sendSuccess(res, 200, {
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };
