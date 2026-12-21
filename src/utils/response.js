// Standard JSON response helpers
function sendSuccess(res, statusCode, data, meta = undefined) {
  const body = { success: true, data };
  if (meta !== undefined) {
    body.meta = meta;
  }
  return res.status(statusCode).json(body);
}

function sendNoContent(res) {
  return res.status(204).send();
}

module.exports = { sendSuccess, sendNoContent };
