// controllers/paymentController.js
const { Iyzipay, createPayment } = require('../config/iyzicoService');

exports.createPayment = (req, res, next) => {
  try {
    const {
      price = '10.00',
      paidPrice,
      currency = 'TRY',
      basketId = 'B001',
      paymentCard,
      buyer,
      shippingAddress,
      billingAddress,
      basketItems
    } = req.body || {};

    if (!paymentCard || !buyer || !shippingAddress || !billingAddress || !basketItems) {
      return res.status(400).json({
        error: true,
        message: 'Zorunlu alanlar eksik: paymentCard, buyer, shippingAddress, billingAddress, basketItems'
      });
    }

    const request = {
      locale: Iyzipay.LOCALE.TR,
      conversationId: 'conv_' + Date.now(),
      price,
      paidPrice: paidPrice || price,
      currency,
      installment: '1',
      basketId,
      paymentChannel: Iyzipay.PAYMENT_CHANNEL.WEB,
      paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
      paymentCard,
      buyer,
      shippingAddress,
      billingAddress,
      basketItems
    };

    createPayment(request, (err, result) => {
      if (err) return next(err);
      return res.status(200).json(result);
    });
  } catch (e) {
    return next(e);
  }
};
// controllers/paymentController.js
const { Iyzipay, createPayment } = require('../config/iyzicoService');

exports.createPayment = (req, res, next) => {
  try {
    const {
      price = '10.00',
      paidPrice,
      currency = 'TRY',
      basketId = 'B001',
      paymentCard,
      buyer,
      shippingAddress,
      billingAddress,
      basketItems
    } = req.body || {};

    if (!paymentCard || !buyer || !shippingAddress || !billingAddress || !basketItems) {
      return res.status(400).json({
        error: true,
        message: 'Zorunlu alanlar eksik: paymentCard, buyer, shippingAddress, billingAddress, basketItems'
      });
    }

    const request = {
      locale: Iyzipay.LOCALE.TR,
      conversationId: 'conv_' + Date.now(),
      price,
      paidPrice: paidPrice || price,
      currency,
      installment: '1',
      basketId,
      paymentChannel: Iyzipay.PAYMENT_CHANNEL.WEB,
      paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
      paymentCard,
      buyer,
      shippingAddress,
      billingAddress,
      basketItems
    };

    createPayment(request, (err, result) => {
      if (err) return next(err);
      return res.status(200).json(result);
    });
  } catch (e) {
    return next(e);
  }
};
