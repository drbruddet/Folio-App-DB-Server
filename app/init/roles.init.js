import db from '../models/index.js';

const Role = db.role;

const setRoles = () => {
  Role.estimatedDocumentCount((err, count) => {
    if (!err && count === 0) {
      new Role({
        name: 'user',
      }).save((err) => {
        if (err) {
          console.log('error', err);
        }
        console.log('\x1b[33m%s\x1b[0m', "added 'user' to roles collection");
      });
      new Role({
        name: 'admin',
      }).save((err) => {
        if (err) {
          console.log('error', err);
        }
        console.log('\x1b[33m%s\x1b[0m', "added 'admin' to roles collection");
      });
    }
  });
};

const InitRoles = {
  setRoles,
};

export default InitRoles;
