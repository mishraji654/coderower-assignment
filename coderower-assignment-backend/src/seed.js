require('dotenv').config();
const mongoose = require('mongoose');
const Configuration = require('./models/Configuration');

const MONGODB_URI = process.env.MONGODB_URI;

(async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Seeding...');

    await Configuration.findOneAndUpdate(
      { configId: 'qwertyuiop' },
      {
        $set: {
          matrix: [
            ['sym1','sym2','sym3'],
            ['sym4','sym6','sym8'],
            ['sym5','sym1','sym0'],
          ],
          remark: 'initial'
        }
      },
      { upsert: true, new: true }
    );

    console.log('Seed done');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
