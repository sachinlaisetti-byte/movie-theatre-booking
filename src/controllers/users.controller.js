const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/response');

async function getUsers(req, res) {
  const users = await User.find().select('-passwordHash').sort({ createdAt: 1 });
  return sendSuccess(res, 200, users);
}

async function updateUserRole(req, res) {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { new: true, runValidators: true }
  ).select('-passwordHash');
  if (!updated) throw new ApiError(404, 'User not found');
  return sendSuccess(res, 200, updated);
}

module.exports = { getUsers, updateUserRole };
