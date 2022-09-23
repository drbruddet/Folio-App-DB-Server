import mongoose from 'mongoose';

const Exchange = mongoose.model(
  'Exchange',
  new mongoose.Schema({
    coingecko_id: String,
    name: String,
    url: String,
    logo: String,
    trust_score: Number,
    trust_score_rank: Number,
    year_established: Number,
    country: String,
    color: String,
    isAvailable: Boolean,
    type: String,
    assetType: Array,
  })
);

export default Exchange;
