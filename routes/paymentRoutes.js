// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();

// DOĞRU YOL: ../ ile bir üst dizine çıkıyoruz
const paymentController = require('../controllers/paymentController');

router.post('/payments', paymentController.createPayment);

module.exports = router;
