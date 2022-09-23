import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import db from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, '..', 'db', 'Chains.json');

const Chain = db.chain;

const getJsonData = async () => {
  try {
    const jsonString = fs.readFileSync(jsonPath);
    return JSON.parse(jsonString);
  } catch (err) {
    console.log(err);
    return;
  }
};

const dropCollection = async () => {
  try {
    const drop = await Chain.deleteMany({});
    console.log('All Chains Infos Dropped! Collection is empty');
  } catch (error) {
    return error;
  }
};

const resetCollection = async () => {
  var add = [];

  try {
    const drop = await dropCollection();
    console.log('Get List of Chains from JSON');
    const list = await getJsonData();

    list.map((chain) => {
      add.push(
        new Chain({
          coingecko_id: chain.coingecko_id,
          symbol: chain.symbol,
          name: chain.name,
          logo: chain.logo,
          explorer_url: chain.explorer_url,
          explorer_coin_prefix: chain.explorer_coin_prefix,
          explorer_account_prefix: chain.explorer_account_prefix,
          isAvailable: chain.isAvailable,
          badge_color: chain.badge_color,
          badge_bgGradient: chain.badge_bgGradient,
          ibc_address_start: chain.ibc_address_start,
          ibc_chain_registry_id: chain.ibc_chain_registry_id,
          ibc_first_provider: chain.ibc_first_provider,
          ibc_first_prefix: chain.ibc_first_prefix,
          ibc_second_provider: chain.ibc_second_provider,
          ibc_second_prefix: chain.ibc_second_prefix,
        })
      );
    });

    try {
      const insert = await Chain.insertMany(add);
      console.log('Chain saved in the Database');
    } catch (error) {
      console.log('Chain could not be saved!', error);
    }
  } catch (error) {
    console.log('Impossible to get the Chains from JSON File', error);
  }
};

const InitScamContracts = {
  resetCollection,
  dropCollection,
  getJsonData,
};

export default InitScamContracts;
