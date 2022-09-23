import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import db from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, '..', 'db', 'ScamContract.json');

const ScamContract = db.scamContract;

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
    const dropped = await ScamContract.deleteMany({});
    console.log('All Scam Contracts Dropped! Collection is empty');
  } catch (error) {
    return error;
  }
};

const resetCollection = async () => {
  var add = [];

  try {
    const drop = await dropCollection();
    console.log('Get List of ScamContract from JSON');
    const list = await getJsonData();

    //const scamContractList = await CoinGecko.getExchangesList();

    list.map((scam) => {
      add.push(
        new ScamContract({
          contract: scam.contract,
          chain: scam.chain,
        })
      );
    });

    try {
      const insert = await ScamContract.insertMany(add);
      console.log('Scam Contracts saved in the Database');
    } catch (error) {
      console.log('Scam Contracts could not be saved!', error);
    }
  } catch (error) {
    console.log('Impossible to get the Scam Contracts from JSON File', error);
  }
};

const InitScamContracts = {
  resetCollection,
  dropCollection,
  getJsonData,
};

export default InitScamContracts;
