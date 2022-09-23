import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const BASE_API_URL = process.env.COINBASE_API_URL;

const COINBASE_ACCOUNT = {
  name: process.env.COINBASE_API_NAME,
  apiKey: process.env.COINBASE_API_KEY,
  apiSecret: process.env.COINBASE_API_SECRET,
  passPhrase: process.env.COINBASE_API_PASSPHRASE,
};

const getHeaderRequest = async (account, method, requestPath, body) => {
  var timestamp = Math.round(Date.now() / 1000);
  var message = timestamp + method + requestPath + body;
  var key = Buffer.from(account.apiSecret, 'base64');
  var hmac = crypto.createHmac('sha256', key);
  var cb_access_sign = hmac.update(message).digest('base64');

  return {
    'CB-ACCESS-KEY': account.apiKey,
    'CB-ACCESS-SIGN': cb_access_sign,
    'CB-ACCESS-TIMESTAMP': timestamp,
    'CB-ACCESS-PASSPHRASE': account.passPhrase,
    'Content-Type': 'application/json',
    'Content-Length': 0,
    'User-Agent': 'folioapp',
  };
};

export const getFiatAssets = async () => {
  try {
    const header = await getHeaderRequest(
      COINBASE_ACCOUNT,
      'GET',
      '/currencies',
      ''
    );
    const data = await axios.get(`https://${BASE_API_URL}/currencies`, {
      headers: header,
    });

    return data.data.filter((tok) => tok.details.type === 'fiat');
  } catch (error) {
    console.log(error.response.data);
    return error;
  }
};

const Coinbase = {
  getFiatAssets,
};

export default Coinbase;
