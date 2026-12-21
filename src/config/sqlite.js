// SQLite connection manager with WAL mode, foreign keys, and serialized booking transactions
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const env = require('./env');

let sharedDb = null;
let txDb = null;
let txQueue = Promise.resolve();

const SCHEMA_ORDER = [
  'users.sql',
  'movies.sql',
  'screens.sql',
  'seats.sql',
  'shows.sql',
  'bookings.sql',
  'booked_seats.sql',
];

async function openConnection() {
  const db = await open({
    filename: env.sqlitePath,
    driver: sqlite3.Database,
  });
  await db.exec('PRAGMA foreign_keys = ON;');
  await db.exec('PRAGMA journal_mode = WAL;');
  await db.exec('PRAGMA busy_timeout = 5000;');
  return db;
}

async function initSqlite() {
  if (!sharedDb) {
    sharedDb = await openConnection();
    const schemaDir = path.join(__dirname, '..', 'db', 'schema');
    for (const file of SCHEMA_ORDER) {
      const sql = fs.readFileSync(path.join(schemaDir, file), 'utf8');
      await sharedDb.exec(sql);
    }
  }
  if (!txDb) {
    txDb = await openConnection();
  }
  return sharedDb;
}

function getDb() {
  if (!sharedDb) {
    throw new Error('SQLite not initialized. Call initSqlite() first.');
  }
  return sharedDb;
}

// Runs booking writes on a dedicated connection behind a promise-queue lock
function runBookingTransaction(fn) {
  const task = txQueue.then(async () => {
    if (!txDb) await initSqlite();
    await txDb.exec('BEGIN IMMEDIATE');
    try {
      const result = await fn(txDb);
      await txDb.exec('COMMIT');
      return result;
    } catch (err) {
      try {
        await txDb.exec('ROLLBACK');
      } catch (_) {
        // Ignore rollback error if transaction already closed
      }
      throw err;
    }
  });
  txQueue = task.catch(() => {});
  return task;
}

async function closeSqlite() {
  if (sharedDb) {
    await sharedDb.close();
    sharedDb = null;
  }
  if (txDb) {
    await txDb.close();
    txDb = null;
  }
}

module.exports = {
  initSqlite,
  getDb,
  runBookingTransaction,
  closeSqlite,
};
