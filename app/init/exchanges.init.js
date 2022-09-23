import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import db from '../models/index.js';
import CoinGecko from '../services/api/coinGecko.api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, '..', 'db', 'Exchanges.json');

const Exchange = db.exchange;

const interval = 5000;

const getJsonData = () => {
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
    const drop = await Exchange.deleteMany({});
    console.log('All Exchanges Dropped! Collection is empty');
  } catch (error) {
    return error;
  }
};

const saveCollection = async (data) => {
  var add = [];
  const metadata = getJsonData();

  try {
    data.map((exchange) => {
      var meta = undefined;

      metadata.forEach((exch) => {
        for (let key in exch) {
          if (key === 'coingecko_id' && exch[key] === exchange.id) {
            meta = exch;
          }
        }
      });

      if (exchange.id === 'osmosis') {
        console.log(meta.assetType);
      }
      add.push(
        new Exchange({
          coingecko_id: exchange.id,
          name: exchange.name,
          url: exchange.url,
          logo: exchange.image,
          trust_score: exchange.trust_score,
          trust_score_rank: exchange.trust_score_rank,
          year_established: exchange.year_established,
          country: exchange.country,
          color: meta !== undefined ? meta.color : '',
          isAvailable: meta !== undefined ? meta.isAvailable : false,
          type: meta !== undefined ? meta.type : '',
          assetType: meta !== undefined && meta.assetType ? meta.assetType : [],
        })
      );
    });

    try {
      const insert = await Exchange.insertMany(add);
      console.log('Exchanges saved in the Database');
    } catch (error) {
      console.log('Exchanges could not be saved!', error);
    }
  } catch (error) {
    console.log('Impossible to get the Exchanges', error);
  }
};

const loopOverExchangeRequest = async (list) => {
  var timer = null;

  var getExchanges = async (page) => {
    if (page === list.totalPages + 1) {
      console.log('All CoinGecko Exchanges are saved in the database');
      clearTimeout(timer);
      return;
    }

    console.log(`Get List of Exchanges from Coin Gecko for page: ${page}`);

    try {
      const list = await CoinGecko.getExchangesList(page);
      const data = await saveCollection(list.data);
    } catch (error) {
      console.log(error);
    }

    timer = setTimeout(function () {
      getExchanges(page + 1);
    }, interval);
  };

  getExchanges(2);
};

const resetCollection = async () => {
  try {
    const drop = await dropCollection();
    console.log('Get List of Exchanges from Coin Gecko');
    const list = await CoinGecko.getExchangesList();
    const data1 = await saveCollection(list.data);

    if (list.totalPages > 1) {
      loopOverExchangeRequest(list);
    }
  } catch (error) {
    console.log(error);
    return error;
  }
};

const InitExchanges = {
  resetCollection,
  dropCollection,
  getJsonData,
};

export default InitExchanges;
