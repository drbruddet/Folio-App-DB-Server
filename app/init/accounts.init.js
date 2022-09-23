import db from '../models/index.js';

const AccountType = db.accountType;

const setAccountTypes = () => {
  AccountType.estimatedDocumentCount((err, count) => {
    if (!err && count === 0) {
      new AccountType({
        name: 'exchange',
      }).save((err) => {
        if (err) {
          console.log('error', err);
        }
        console.log(
          '\x1b[33m%s\x1b[0m',
          "added 'exchange' to Account Type collection"
        );
      });
      new AccountType({
        name: 'address',
      }).save((err) => {
        if (err) {
          console.log('error', err);
        }
        console.log(
          '\x1b[33m%s\x1b[0m',
          "added 'address' to Account Type collection"
        );
      });
    }
  });
};

const InitAccounts = {
  setAccountTypes,
};

export default InitAccounts;
