import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  db: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/elimu-writing',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your_jwt_secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  },
  payment: {
    provider: process.env.PAYMENT_PROVIDER || 'stripe',
    apiKey: process.env.PAYMENT_API_KEY || 'your_payment_api_key',
  },
};

export default config;