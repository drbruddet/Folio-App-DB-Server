import db from '../models/index.js';

const Account = db.account;

const createAccountFullSearchIndex = async () => {
  Account.schema.index({ '$**': 'text' }, { name: 'TextIndex' });
};

const InitDbIndexes = {
  createAccountFullSearchIndex,
};

export default InitDbIndexes;
