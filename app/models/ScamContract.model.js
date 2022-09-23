import mongoose from 'mongoose';

// TODO put in DB
// COPY IN DB common/scams.js

const ScamContract = mongoose.model(
  'ScamContract',
  new mongoose.Schema({
    contract: {
      type: String,
      required: true,
    },
    chain: {
      type: String,
      required: true,
    },
  })
);

export default ScamContract;
