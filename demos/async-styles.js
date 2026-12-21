// Demo 2: Synchronous vs Asynchronous (callbacks, promises, async/await)
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const file = path.join(__dirname, 'http-server.js');

// 1. Synchronous
const syncData = fs.readFileSync(file, 'utf8');
console.log('1. Sync length:', syncData.length);

// 2. Callback
fs.readFile(file, 'utf8', (err, data) => {
  if (err) throw err;
  console.log('2. Callback length:', data.length);
});

// 3. Promise + async/await
(async () => {
  const data = await fsp.readFile(file, 'utf8');
  console.log('3. Async/Await length:', data.length);
})();
