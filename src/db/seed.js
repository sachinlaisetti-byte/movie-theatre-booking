// Seed script for Phase 2 MongoDB database (movie_booking) with 7 days of shows
const bcrypt = require('bcryptjs');
const env = require('../config/env');
const { connectMongo, closeMongo } = require('../config/mongo');
const User = require('../models/User');
const Movie = require('../models/karthik_Movie');
const Screen = require('../models/jashwanth_Screen');
const Seat = require('../models/navadeep_Seat');
const Show = require('../models/sachin_Show');
const Booking = require('../models/preethoam_Booking');
const BookedSeat = require('../models/shobhana_BookedSeat');

function formatIstDate(offsetDays) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  const ist = new Date(d.getTime() + 5.5 * 3600000);
  return ist.toISOString().slice(0, 10);
}

async function seed() {
  await connectMongo();

  await Promise.all([
    BookedSeat.deleteMany({}),
    Booking.deleteMany({}),
    Show.deleteMany({}),
    Seat.deleteMany({}),
    Screen.deleteMany({}),
    Movie.deleteMany({}),
    User.deleteMany({}),
  ]);

  const [adminHash, managerHash, customerHash] = await Promise.all([
    bcrypt.hash(env.adminPassword, 10),
    bcrypt.hash('Manager@123', 10),
    bcrypt.hash('Customer@123', 10),
  ]);

  await User.insertMany([
    { name: env.adminName, email: env.adminEmail, passwordHash: adminHash, role: 'admin' },
    { name: 'Theatre Manager', email: 'manager@cinema.local', passwordHash: managerHash, role: 'theatre_manager' },
    { name: 'Demo Customer', email: 'customer@cinema.local', passwordHash: customerHash, role: 'customer' },
  ]);

  const movies = await Movie.insertMany([
    { title: 'Midnight Over Marquee', duration_min: 142, genre: 'Noir' },
    { title: 'Velvet Horizon', duration_min: 128, genre: 'Sci-Fi' },
    { title: 'The Last Projectionist', duration_min: 115, genre: 'Drama' },
    { title: 'Echoes of Starlight', duration_min: 134, genre: 'Adventure' },
  ]);

  const [s1, s2] = await Screen.insertMany([
    { name: 'Auditorium 1', format: 'IMAX' },
    { name: 'Auditorium 2', format: '2D' },
  ]);

  const seatDocs = [];
  for (const screenId of [s1._id, s2._id]) {
    for (const row of ['A', 'B', 'C']) {
      for (let num = 1; num <= 6; num += 1) {
        const seat_type = row === 'C' ? 'vip' : row === 'B' ? 'premium' : 'standard';
        seatDocs.push({ screen: screenId, row_label: row, seat_number: num, seat_type });
      }
    }
  }
  await Seat.insertMany(seatDocs);

  const showDocs = [];
  const langs = ['English', 'Hindi', 'Telugu'];
  for (let day = 0; day < 7; day += 1) {
    const dateStr = formatIstDate(day);
    showDocs.push({
      movie: movies[day % movies.length]._id,
      screen: s1._id,
      start_time: `${dateStr}T18:30`,
      language: langs[day % langs.length],
      price: 320 + (day % 3) * 30,
    });
    showDocs.push({
      movie: movies[(day + 1) % movies.length]._id,
      screen: s2._id,
      start_time: `${dateStr}T21:15`,
      language: langs[(day + 1) % langs.length],
      price: 200 + (day % 2) * 40,
    });
  }
  await Show.insertMany(showDocs);

  console.log(`MongoDB seed complete: 3 users, ${movies.length} movies, 2 screens, ${seatDocs.length} seats, ${showDocs.length} shows (next 7 days).`);
  await closeMongo();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
