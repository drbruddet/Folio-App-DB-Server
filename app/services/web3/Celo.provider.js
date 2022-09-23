import axios from 'axios';
import dotenv from 'dotenv';

import db from '../../models/index.js';
import CoinGecko from '../api/coinGecko.api.js';

const { contract: Contract, coin: Coin } = db;

dotenv.config();

const BASE_URL = process.env.CELO_RPC_ENDPOINT;

const celoAxios = axios.create({
  headers: {
    Accept: 'application/json',
  },
});

const getTokenMetadata = async (contract) => {
  try {
    const metadata = await celoAxios.get(
      `${BASE_URL}?module=token&action=getToken&contractaddress=${contract}`
    );
    return metadata.data;
  } catch (error) {
    return error;
  }
};

const CeloService = {
  getTokenMetadata,
};

export default CeloService;
