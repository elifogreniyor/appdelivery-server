const Iyzipay = require('iyzipay');
require('dotenv').config();

const iyzipay = new Iyzipay({
  apiKey: process.env.IYZI_API_KEY,
  secretKey: process.env.IYZI_SECRET_KEY,
  uri: process.env.IYZI_BASE_URL || 'https://sandbox-api.iyzipay.com'
});

const createPayment = (paymentData, cb) => {
  iyzipay.payment.create(paymentData, cb);
};

