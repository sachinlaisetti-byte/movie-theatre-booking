// Express 5 application setup
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const requestLogger = require('./middleware/requestLogger');
const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/sachin_auth.routes');
const usersRoutes = require('./routes/users.routes');
const moviesRoutes = require('./routes/karthik_movies.routes');
const screensRoutes = require('./routes/jashwanth_screens.routes');
const seatsRoutes = require('./routes/navadeep_seats.routes');
const showsRoutes = require('./routes/sachin_shows.routes');
const bookingsRoutes = require('./routes/preethoam_bookings.routes');
const bookedSeatsRoutes = require('./routes/shobhana_bookedSeats.routes');
const reportsRoutes = require('./routes/shobhana_reports.routes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        scriptSrc: ["'self'"],
      },
    },
  })
);
app.use(express.json({ limit: '50kb' }));
app.use(requestLogger);
app.use(express.static(path.join(__dirname, '..', 'public')));

// Mount routes under /api
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/movies', moviesRoutes);
app.use('/api/screens', screensRoutes);
app.use('/api/seats', seatsRoutes);
app.use('/api/shows', showsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/booked-seats', bookedSeatsRoutes);
app.use('/api/reports', reportsRoutes);

// 404 and central error handler
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
