// Server entry point (Phase 2: MongoDB + Mongoose)
const env = require('./config/env');
const { connectMongo } = require('./config/mongo');
const BookedSeat = require('./models/shobhana_BookedSeat');
const app = require('./app');

async function start() {
  await connectMongo();
  // Wait for unique { show, seat } index to be ready before accepting requests
  await BookedSeat.init();
  app.listen(env.port, () => {
    console.log(`Movie Theatre Booking API (MongoDB) running on port ${env.port} (${env.nodeEnv})`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
