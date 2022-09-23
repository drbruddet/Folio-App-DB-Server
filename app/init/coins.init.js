import WAValidator from 'multicoin-address-validator';
import db from '../models/index.js';
import CoinGecko from '../services/api/coinGecko.api.js';
import MORALISService, {
  MORALIS_EVM_COMPATIBILITY_CHAINS,
} from '../services/web3/Moralis.provider.js';
import CeloService from '../services/web3/Celo.provider.js';
import Chain from '../models/Chain.model.js';
import { getFiatAssets as getCoinbaseFiatAssets } from '../services/api/coinbase.api.js';

const { contract: Contract, coin: Coin, chain: Chains } = db;

const deleteAllCoinsAndContracts = async () => {
  const dropContract = await Contract.deleteMany({});
  const dropCoin = await Coin.deleteMany({});
};

const setCoins = async () => {
  var coins = await CoinGecko.getCoinList();
  var MyCoins = [];
  var MyContracts = [];
  var MyCoinsNoMetadata = [];

  try {
    const coinsRes = await Promise.all(
      coins.map(async (coin, index) => {
        if (coin.symbol && coin.name) {
          var myCoin = {
            coingecko_id: coin.id,
            symbol: coin.symbol,
            name: coin.name,
            type:
              coin.platforms && Object.keys(coin.platforms).length !== 0
                ? 'TOKEN'
                : 'NATIVE',
          };

          if (
            coin.platforms &&
            Object.keys(coin.platforms).length !== 0 &&
            Object.values(coin.platforms)[0] &&
            Object.values(coin.platforms)[0] !== null &&
            Object.values(coin.platforms)[0].length > 0
          ) {
            myCoin.contracts = [];

            for (var contract in coin.platforms) {
              var isContractExist = await Contract.find({
                coingecko_id: coin.id,
                contract: coin.platforms[contract],
              });

              var chain = await Chain.findOne({ coingecko_id: contract });

              if (!isContractExist || isContractExist.length < 1) {
                if (coin.platforms[contract]) {
                  var newContract = new Contract({
                    coingecko_id: coin.id,
                    symbol: coin.symbol,
                    name: coin.name,
                    contract: coin.platforms[contract],
                    chain: contract,
                    explorer: chain
                      ? `${chain.explorer_url}${chain.explorer_coin_prefix}${coin.platforms[contract]}`
                      : '',
                    type: 'TOKEN',
                  });
                  MyContracts.push(newContract);
                  myCoin.contracts.push(newContract);
                }
              }
            }
          }
          var isExist = await Coin.findOne({ coingecko_id: coin.id });
          if (!isExist) {
            MyCoins.push(new Coin(myCoin));
          }

          if (
            !isExist ||
            !isExist.logo ||
            isExist.logo.length === 0 ||
            !isExist.link ||
            isExist.link.length === 0
          ) {
            MyCoinsNoMetadata.push(isExist);
          }
        }
      })
    );
  } catch (error) {
    return error;
  } finally {
    try {
      const insertedContracts = await Contract.insertMany(MyContracts);
      console.log(
        '\x1b[43m%s\x1b[0m',
        'inserted ' + insertedContracts.length + ' new contracts'
      );
      const insertedCoins = await Coin.insertMany(MyCoins);
      console.log(
        '\x1b[44m%s\x1b[0m',
        'inserted ' + insertedCoins.length + ' new coins'
      );
      console.log(
        '\x1b[41m%s\x1b[0m',
        'missing metadata for ' + MyCoinsNoMetadata.length + ' coins!'
      );
      if (MyCoinsNoMetadata.length > 0) {
        try {
          const updateCoinAndContract = await CoinGecko.updateCoinMetadata(
            MyCoinsNoMetadata
          );
        } catch (error) {
          return error;
        }
      }
    } catch (error) {
      console.log(error);
    }
  }
};

const getEVMContracts = async (contracts) => {
  try {
    const contractRes = await Promise.all(
      contracts.map(async (contract, index) => {
        if (await WAValidator.validate(contract.contract, 'Ethereum')) {
          return contract.contract;
        }
      })
    );
    return contractRes;
  } catch (error) {
    return error;
  }
};

const updateCeloContracts = async (chain, contracts) => {
  var timer = null;
  const interval = 2000;

  var SetMetadataLoop = async (i) => {
    if (i === contracts.length) {
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------');
      console.log(
        '\x1b[36m%s\x1b[0m',
        `Updated for chain: ${chain}: ${contracts.length}`
      );
      clearTimeout(timer);
      return;
    }

    if (contracts[i]) {
      try {
        const metadataChains = await CeloService.getTokenMetadata(
          contracts[i].contract
        );

        if (metadataChains) {
          var updatedDb = await Contract.updateOne(
            { _id: contracts[i]._id },
            {
              decimals: metadataChains.result.decimals,
            },
            { upsert: true }
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    timer = setTimeout(function () {
      SetMetadataLoop(i + 1);
    }, interval);
  };

  SetMetadataLoop(0);
};

const updateEVMContracts = async (chain, contracts) => {
  var timer = null;
  const interval = 5000;

  var SetMetadataLoop = async (i) => {
    if (i === contracts.length) {
      console.log('\x1b[36m%s\x1b[0m', '------------------------------------');
      console.log(
        '\x1b[36m%s\x1b[0m',
        `Updated for chain: ${chain}: ${contracts.length}`
      );
      clearTimeout(timer);
      return;
    }

    if (contracts[i]) {
      try {
        const dbContract = await Contract.find({
          contract: { $in: contracts[i] },
          chain: chain,
        });
        const dbContractNotUpdated = await dbContract.filter(
          (cont) => cont.hasOwnProperty('decimals') === false
        );
        const addressesURL = await dbContractNotUpdated.reduce(
          (acc, curVal) => acc + `&addresses=${curVal.contract}`,
          ''
        );
        const metadataChains = await MORALISService.getTokenMetadata(
          MORALIS_EVM_COMPATIBILITY_CHAINS[chain],
          addressesURL
        );

        if (metadataChains) {
          const batchContract = await Promise.all(
            dbContractNotUpdated.map(async (goodDb) => {
              const web3Token = metadataChains.filter(
                (meta) => meta.address === goodDb.contract
              );

              if (web3Token[0].decimals) {
                var updatedDb = await Contract.updateOne(
                  { _id: goodDb._id },
                  {
                    decimals: web3Token[0].decimals,
                  },
                  { upsert: true }
                );
              }
            })
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    timer = setTimeout(function () {
      SetMetadataLoop(i + 1);
    }, interval);
  };

  SetMetadataLoop(0);
};

const updateEVMBatchContracts = async (chain, contracts) => {
  var batchContracts = []; // 10 per 10

  while (contracts.length) {
    batchContracts.push(contracts.splice(0, 10));
  }
  try {
    const evm = await updateEVMContracts(chain, batchContracts);
  } catch (error) {
    console.log(error);
  }
};

const setDecimalContracts = async () => {
  var available_chains = await Chain.findOne({ isAvailable: true });

  const chains = await Promise.all(
    available_chains.map(async (chain, index) => {
      const contracts = await Contract.find({
        chain: chain,
        decimals: { $exists: false },
      });
      try {
        if (typeof MORALIS_EVM_COMPATIBILITY_CHAINS[chain] !== 'undefined') {
          try {
            const evmContracts = await getEVMContracts(contracts);
            const conToDB = await updateEVMBatchContracts(chain, evmContracts);
          } catch (error) {
            return error;
          }
        } else {
          if (chain === 'celo') {
            const celoToDB = await updateCeloContracts(chain, contracts);
          }
          // Other Chains (HUOBI EVMOS etc...)
        }
      } catch (error) {
        console.log(error);
      }
    })
  );
};

const deleteFiatCoins = async () => {
  const dropCoin = await Coin.deleteMany({ type: 'fiat' });
};

const setFiatAssets = async () => {
  const logos = {
    EUR: 'https://img.icons8.com/ios-filled/344/euro-pound-exchange.png',
    USD: 'https://img.icons8.com/ios-filled/344/us-dollar-circled--v2.png',
    GBP: 'https://img.icons8.com/ios-filled/344/british-pound.png',
  };

  const coinbaseAssets = await getCoinbaseFiatAssets(account);
  const assets = coinbaseAssets.map(
    (asset, index) =>
      new Coin({
        coingecko_id: '#',
        symbol: asset.id.toUpperCase(),
        name: asset.name,
        link: '#',
        type: 'fiat',
        logo: logos[asset.id.toUpperCase()],
      })
  );
  const insertedAssets = await Coin.insertMany(assets);
  console.log(
    '\x1b[44m%s\x1b[0m',
    'inserted ' + insertedAssets.length + ' new coins'
  );
};

const initCoins = {
  setCoins,
  setFiatAssets,
  deleteFiatCoins,
  deleteAllCoinsAndContracts,
  setDecimalContracts,
};

export default initCoins;
