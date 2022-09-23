import mongoose from 'mongoose';
import user from './User.model.js';
import role from './Role.model.js';
import accountType from './AccountType.model.js';
import exchange from './Exchange.model.js';
import coin from './Coin.model.js';
import contract from './Contract.model.js';
import account from './Account.model.js';
import chain from './Chain.model.js';
import scamContract from './ScamContract.model.js';

mongoose.Promise = global.Promise;
const ROLES = ['user', 'admin'];

const db = {
  mongoose,
  user,
  role,
  accountType,
  exchange,
  chain,
  coin,
  contract,
  scamContract,
  account,
  ROLES,
};

export default db;
