import mongoose from 'mongoose';

// TODO put in DB
// COPY IN DB common/explorers.js + availabe_chains + beautifyChains.js + ibc_start_address.js

const Chain = mongoose.model(
  'Chain',
  new mongoose.Schema({
    // For IBC
    coingecko_id: {
      type: String,
      required: false,
    },
    // For IBC
    symbol: {
      type: String,
      required: false,
    },
    name: {
      type: String,
      required: true,
    },
    // For IBC
    logo: {
      type: String,
      required: false,
    },
    explorer_url: {
      type: String,
      required: false,
    },
    explorer_coin_prefix: {
      type: String,
      required: false,
    },
    explorer_account_prefix: {
      type: String,
      required: false,
    },
    isAvailable: {
      // Is available in Folio App
      type: Boolean,
      required: true,
    },
    badge_color: {
      // From BeautifyChain
      type: String,
      required: false,
    },
    badge_bgGradient: {
      // From BeautifyChain
      type: String,
      required: false,
    },
    // For IBC
    ibc_address_start: {
      type: String,
      required: false,
    },
    // For IBC
    ibc_chain_registry_id: {
      type: String,
      required: false,
    },
    // For IBC Ping
    ibc_first_provider: {
      type: String,
      required: false,
    },
    // For IBC Ping
    ibc_first_prefix: {
      type: String,
      required: false,
    },
    // For IBC atomScan
    ibc_second_provider: {
      type: String,
      required: false,
    },
    // For IBC atomScan
    ibc_second_prefix: {
      type: String,
      required: false,
    },
  })
);

export default Chain;
