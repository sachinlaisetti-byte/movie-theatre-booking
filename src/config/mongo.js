// MongoDB connection helper using Mongoose
const dns = require('dns');
const mongoose = require('mongoose');
const env = require('./env');

// Use Google/Cloudflare DNS for SRV lookups on Windows networks where local DNS refuses SRV
dns.setServers(['8.8.8.8', '1.1.1.1']);

async function connectMongo() {
  await mongoose.connect(env.mongodbUri);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

async function closeMongo() {
  await mongoose.connection.close();
}

module.exports = { connectMongo, closeMongo };
