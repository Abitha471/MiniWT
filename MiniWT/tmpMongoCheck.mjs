import mongoose from 'mongoose';

const uri = 'mongodb://localhost:27017/academic-facility-locator';

try {
  const conn = await mongoose.connect(uri);
  console.log('readyState', mongoose.connection.readyState);
  const cols = await mongoose.connection.db.listCollections().toArray();
  console.log('collections', cols.map(c => c.name));
  await mongoose.disconnect();
} catch (err) {
  console.error('connect err', err.message);
  process.exit(1);
}
