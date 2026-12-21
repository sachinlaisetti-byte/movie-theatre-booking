// Demo 4: CRUD with the native MongoDB driver
const { MongoClient } = require('mongodb');
require('dotenv').config();

async function run() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/movie_booking');
  await client.connect();
  const db = client.db('movie_booking');
  const col = db.collection('demo_movies');

  const ins = await col.insertOne({ title: 'Native Driver Demo', genre: 'Sci-Fi' });
  console.log('Inserted:', ins.insertedId);
  const found = await col.findOne({ _id: ins.insertedId });
  console.log('Found:', found.title);
  await col.deleteOne({ _id: ins.insertedId });
  await client.close();
}

run().catch((err) => console.error('Mongo native demo error:', err.message));
