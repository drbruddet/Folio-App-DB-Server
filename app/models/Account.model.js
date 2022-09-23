import mongoose from 'mongoose';

const schemaOptions = {
  timestamps: true,
};

const Account = mongoose.model(
  'Account',
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
      },
      userId: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: false,
      },
      exchange: {
        //type: mongoose.Schema.Types.ObjectId,
        type: String,
        ref: 'Exchange',
      },
      apiKey: {
        type: String,
        required: false,
      },
      apiSecret: {
        type: String,
        required: false,
      },
      passPhrase: {
        type: String,
        required: false,
      },
      accountType: {
        //type: mongoose.Schema.Types.ObjectId,
        type: String,
        ref: 'AccountType',
      },
    },
    schemaOptions
  )
);

export default Account;
