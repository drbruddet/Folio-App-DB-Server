import mongoose from "mongoose";

const Contract = mongoose.model(
  "Contract",
  new mongoose.Schema({
    coingecko_id: {
      type: String,
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
    explorer: {
      type: String,
      required: false,
    },
    decimals: {
      type: Number,
      required: false,
    },
    name: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: false,
    },
    chain: {
      type: String,
      required: true,
    },
    contract: {
      type: String,
      required: true,
    },
    isStableCoin: {
      type: Boolean,
      required: false,
    },
  })
);

export default Contract;
