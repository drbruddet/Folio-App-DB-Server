import axios from 'axios';
import db from '../../models/index.js';

const BASE_URL = 'https://api.coingecko.com/api/v3';
const coingecko = axios.create({
  baseURL: BASE_URL,
  timeout: 4000,
});
const interval = 5000;
const Contract = db.contract;
const erc20 = [
  'binance-smart-chain',
  'ethereum',
  'polygon-pos',
  'avalanche',
  'huobi-token',
  'evmos',
  'celo',
  'fantom',
  'arbitrum-one',
  'syscoin',
  'optimistic-ethereum',
];

const updateCoinMetadata = async (coins) => {
  var failedCoinsUpdateReq = [];
  var failedContractReq = [];
  var timer = null;

  const isTokenStableCoin = (categories) => {
    const isStableCoin = categories.filter(function (pattern) {
      return pattern.toUpperCase().indexOf('STABLECOIN') !== -1;
    });

    return isStableCoin.length > 0;
  };

  var SetMetadataLoop = async (i) => {
    if (i === coins.length) {
      console.log('------------------------------------');
      console.log('Total Coins to Update: ' + coins.length);
      console.log(
        'Total Coins to Updated: ' + coins.length - failedCoinsUpdateReq.length
      );
      console.log('------------------------------------');
      console.log('All this coins were not updated ::: ');
      console.log(failedCoinsUpdateReq);
      console.log('------------------------------------');
      console.log('All this contracts were not updated ::: ');
      console.log(failedContractReq);
      console.log('------------------------------------');
      clearTimeout(timer);
      return;
    }

    if (coins[i]) {
      try {
        console.log(
          '\x1b[42m%s\x1b[0m',
          'inserting metadata for: ' + coins[i].coingecko_id
        );
        const response = await coingecko.get(
          `/coins/${coins[i].coingecko_id}?localization=false&tickers=false&market_data=false&community_data=false&developer_data=false&sparkline=false`
        );

        try {
          const coinRes = await db.coin.findOneAndUpdate(
            { coingecko_id: coins[i].coingecko_id },
            {
              link:
                response.data.links.homepage[0] &&
                response.data.links.homepage[0].length > 0
                  ? response.data.links.homepage[0]
                  : '#',
              logo:
                response.data.image.small &&
                response.data.image.small.length > 0
                  ? response.data.image.small
                  : '#',
            },
            {
              new: true,
            }
          );
          console.log(
            '\x1b[32m%s\x1b[0m',
            `coin ${coins[i].coingecko_id} updated well with link ${response.data.links.homepage[0]} and logo ${response.data.image.small}`
          );
          if (coinRes.contracts.length > 0) {
            try {
              const contractRes = await db.contract.updateMany(
                {
                  coingecko_id: coins[i].coingecko_id,
                },
                {
                  $set: {
                    logo: response.data.image.small,
                    isStableCoin: isTokenStableCoin(response.data.categories),
                    // type: checkERC20 / NFT / IBC etc ...
                  },
                }
              );
              console.log(
                '\x1b[36m%s\x1b[0m',
                `contracts for coin ${coins[i].coingecko_id} updated well with logo ${response.data.image.small}`
              );
            } catch (error) {
              return error;
            }
          }
        } catch (error) {
          return error;
        }
      } catch (error) {
        return error;
      }
    }

    timer = setTimeout(function () {
      SetMetadataLoop(i + 1);
    }, interval);
  };

  SetMetadataLoop(0);
};

const getCoinList = async () => {
  try {
    const response = await coingecko.get('/coins/list?include_platform=true');
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

const getExchangesList = async (page) => {
  try {
    var uri = '/exchanges';

    if (page) {
      uri = `${uri}?page=${page}`;
    }

    const response = await coingecko.get(uri);
    const total = parseInt(response.headers.total);
    const top = parseInt(response.headers['per-page']);
    const totalPages = Math.ceil(total / top);

    return {
      data: response.data,
      total: total,
      top: top,
      totalPages: totalPages,
    };
  } catch (error) {
    console.error(error);
  }
};

/*
const getCoin = async (coingecko_id) => {
  try {
    const response = await coingecko.get(`/coins/${coingecko_id}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
*/

const CoinGecko = {
  getCoinList,
  getExchangesList,
  updateCoinMetadata,
  //getCoin,
};

export default CoinGecko;
