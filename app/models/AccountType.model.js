import mongoose from "mongoose";

const AccountType = mongoose.model(
  "AccountType",
  new mongoose.Schema({
    name: String,
  })
);

export default AccountType;
