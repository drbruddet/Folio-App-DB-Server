import InitAccounts from '../init/accounts.init.js';
import InitRoles from '../init/roles.init.js';
import InitExchanges from '../init/exchanges.init.js';
import InitCoins from '../init/coins.init.js';
import InitScamContracts from '../init/scamContract.init.js';
import InitChains from '../init/chains.init.js';
import InitDbIndexes from '../init/dbIndexes.init.js';

const setDbIndexes = () => {
  InitDbIndexes.createAccountFullSearchIndex();
};

const setData = () => {
  //InitRoles.setRoles();
  //InitAccounts.setAccountTypes();
  //InitExchanges.resetCollection();
  //InitCoins.setCoins();
  //InitCoins.deleteFiatCoins();
  //InitCoins.setFiatAssets();
  //InitScamContracts.resetCollection();
  //InitChains.resetCollection();
  //InitCoins.setDecimalContracts();
};

const removeData = () => {
  InitCoins.deleteAllCoinsAndContracts();
};

const InitDbData = {
  setData,
  removeData,
  setDbIndexes,
};

export default InitDbData;
