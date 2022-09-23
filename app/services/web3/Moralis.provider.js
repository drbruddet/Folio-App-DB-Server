import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.MORALIS_RPC_ENDPOINT;
const morAxios = axios.create({
  headers: {
    Accept: 'application/json',
    'X-API-Key': process.env.MORALIS_API_KEY,
  },
});

export const MORALIS_EVM_COMPATIBILITY_CHAINS = {
  'binance-smart-chain': 'bsc',
  ethereum: 'eth',
  'polygon-pos': 'polygon',
  avalanche: 'avalanche',
  cronos: 'cronos',
  fantom: 'fantom',
};

// addresses is an array of tokens contract
const getTokenMetadata = async (chain, addressesURL) => {
  try {
    const metadata = await morAxios.get(
      `${BASE_URL}/erc20/metadata?chain=${chain}${addressesURL}`
    );
    return metadata.data;
  } catch (error) {
    return error;
  }
};

const MORALISService = {
  getTokenMetadata,
};

export default MORALISService;
