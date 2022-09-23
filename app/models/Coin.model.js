import mongoose from "mongoose";

const Coin = mongoose.model(
  "Coin",
  new mongoose.Schema({
    coingecko_id: {
      type: String,
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: false,
    },
    type: {
      type: String,
      required: false,
    },
    logo: {
      type: String,
      required: false,
    },
    contracts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contract",
      },
    ],
  })
);

export default Coin;
