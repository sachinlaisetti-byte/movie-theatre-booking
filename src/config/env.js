// Loads and validates environment variables from .env
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '..', '.env') });

const required = ['PORT', 'NODE_ENV', 'JWT_SECRET', 'JWT_EXPIRES_IN', 'SQLITE_PATH'];
for (const key of required) {
  if (!process.env[key] || process.env[key].trim() === '') {
    console.error(`[ENV] Missing required variable: ${key}`);
    process.exit(1);
  }
}

module.exports = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  sqlitePath: process.env.SQLITE_PATH,
  adminName: process.env.ADMIN_NAME || 'Super Admin',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@cinema.local',
  adminPassword: process.env.ADMIN_PASSWORD || 'Admin@123',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/movie_booking',
};
