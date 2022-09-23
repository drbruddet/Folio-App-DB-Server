import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import db from './app/models/index.js';
import InitDbData from './app/config/InitDbData.config.js';

dotenv.config();
const app = express();
const dbUrl = `mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;

app.use(
  cors({
    origin: process.env.REMOTE_ORIGIN,
  })
);

db.mongoose
  .connect(dbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log(`Successfully connect to MongoDB: ${dbUrl}`);
    //InitDbData.removeData();
    //InitDbData.setDbIndexes();
    InitDbData.setData();
  })
  .catch((err) => {
    console.error('Connection error', err);
    process.exit();
  });

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Folio DB Management App.' });
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
