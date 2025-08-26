const Iyzipay = require('iyzipay');
require('dotenv').config();

const iyzipay = new Iyzipay({
    apiKey: process.env.IYZICO_API_KEY,
    secretKey: process.env.IYZICO_SECRET_KEY,
    uri: process.env.IYZICO_BASE_URL
});

const createPayment = (paymentData, callback) => {
     iyzipay.payment.create(paymentData, (err, result) => {
     callback(err, result);
    });
}