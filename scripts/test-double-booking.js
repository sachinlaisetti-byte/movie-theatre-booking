// Sends 10 concurrent booking requests for the same seat; 1 must get 201 and 9 must get 409
const { connectMongo, closeMongo } = require('../src/config/mongo');
const BookedSeat = require('../src/models/shobhana_BookedSeat');
const app = require('../src/app');

async function run() {
  await connectMongo();
  await BookedSeat.init();

  const server = app.listen(0, async () => {
    const base = `http://127.0.0.1:${server.address().port}/api`;
    const rLogin = await fetch(`${base}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'customer@cinema.local', password: 'Customer@123' }),
    });
    const token = (await rLogin.json()).data.token;

    const rShows = await fetch(`${base}/shows`, { headers: { Authorization: `Bearer ${token}` } });
    const showId = (await rShows.json()).data[0]._id;

    const rMap = await fetch(`${base}/shows/${showId}/seat-map`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const seatId = (await rMap.json()).data.seats[0].id;

    const requests = Array.from({ length: 10 }, () =>
      fetch(`${base}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ show_id: showId, seat_ids: [seatId] }),
      })
    );

    const responses = await Promise.all(requests);
    const statuses = responses.map((r) => r.status);
    const created = statuses.filter((s) => s === 201).length;
    const conflicts = statuses.filter((s) => s === 409).length;

    console.log('Statuses:', statuses);
    console.log(`201 Created: ${created}, 409 Conflict: ${conflicts}`);

    if (created === 1 && conflicts === 9) {
      console.log('PASS: Exactly 1 succeeded and 9 were blocked with 409!');
    } else {
      console.error('FAIL: Double-booking protection did not match 1/9!');
      process.exitCode = 1;
    }

    for (const res of responses) {
      if (res.status === 201) {
        const body = await res.json();
        await fetch(`${base}/bookings/${body.data._id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    }

    server.close();
    await closeMongo();
  });
}

run();
