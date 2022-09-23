# Folio App DB Server

Server Node Application for FolioApp
Manage only the DataBase.

It's made to fill the database with default data, getting some API data to put into the Database and not restart the Node Server App.

## Installation

Use the package manager [npm](https://www.npmjs.com/) to install Folio App.

```bash
cd ./folio-db && npm install
```

## Configuration

### setup your requested RPC accounts

You must create an account and an application for the related services:

- [Moralis](https://moralis.io/) : [Documentation](https://docs.moralis.io/)
- [Coinbase Account](https://pro.coinbase.com/): [Documentation](https://docs.cloud.coinbase.com/exchange/docs)

### setup a .env file in the main folder

You should change it as your requirement. Here is an exemple of the mandatory $ENV variables.

```python
NODE_ENV=development
PORT=server port // ex: 8081 #(other port than the folio-srv run)
REMOTE_ORIGIN=for remote origin in dev: ex http://localhost:3001 #(other port than the folio-srv run)

# Database Mongoose
DB_HOST=localhost # change if you need to
DB_PORT=27017 # change if you need to
DB_NAME=database_name

# Moralis Provider Params (web3)
# You must first subsribe to Moralis and create an app. it will give you the API Keys
# RPC endpoint should not change. It's in the Moralis Doc. (link is above)
MORALIS_RPC_ENDPOINT=https://deep-index.moralis.io/api/v2
MORALIS_API_KEY=moralis api key

# Celo Provider Params (web3)
# RPC endpoint should not change. It's an free to use RPC
CELO_RPC_ENDPOINT=https://explorer.celo.org/api

# CoinBase API: Use to get Fiat Money
# You must first subsribe to Coinbase and create an api-key in display mode.
# API url endpoint should not change. It's in the Coinbase Doc. (link is above)
COINBASE_API_URL=api.exchange.coinbase.com
COINBASE_API_NAME=Coinbase api Name
COINBASE_API_KEY=Coinbase api Key
COINBASE_API_SECRET=Coinbase api Secret Key
COINBASE_API_PASSPHRASE=Coinbase api Passphrase
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.
