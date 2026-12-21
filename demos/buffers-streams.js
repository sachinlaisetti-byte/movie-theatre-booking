// Demo 3: Buffer, file read/write streams, and Duplex stream
const fs = require('fs');
const path = require('path');
const { Duplex } = require('stream');

const buf = Buffer.from('Movie Theatre Seat Booking', 'utf8');
console.log('Buffer hex:', buf.toString('hex'));

const echoDuplex = new Duplex({
  write(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  },
  read() {},
});

echoDuplex.on('data', (d) => console.log('Duplex output:', d.toString()));
echoDuplex.write('hello streams');
echoDuplex.end();

const src = path.join(__dirname, 'http-server.js');
const rs = fs.createReadStream(src, { highWaterMark: 64 });
rs.on('data', (chunk) => console.log('ReadStream chunk bytes:', chunk.length));
rs.on('end', () => console.log('ReadStream finished.'));
