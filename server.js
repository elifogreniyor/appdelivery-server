import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Iyzipay from "iyzipay";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const iyzipay = new Iyzipay({
  apiKey: process.env.IYZI_API_KEY,
  secretKey: process.env.IYZI_SECRET_KEY,
  uri: process.env.IYZI_BASE_URL
});

// Basit test route
app.get("/", (_req, res) => {
  res.json({ ok: true, message: "Hello from appdelivery-server!" });
});

// Ödeme deneme
app.post("/payments/create", (req, res) => {
  const request = {
    locale: Iyzipay.LOCALE.TR,
    conversationId: "conv_" + Date.now(),
    price: "10.00",
    paidPrice: "10.00",
    currency: Iyzipay.CURRENCY.TRY,
    installment: "1",
    basketId: "B67832",
    paymentChannel: Iyzipay.PAYMENT_CHANNEL.MOBILE,
    paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
    paymentCard: {
      cardHolderName: "John Doe",
      cardNumber: "5528790000000008", // iyzico test kartı
      expireMonth: "12",
      expireYear: "2030",
      cvc: "123",
      registerCard: "0"
    },
    buyer: {
      id: "BY789",
      name: "John",
      surname: "Doe",
      gsmNumber: "+905350000000",
      email: "email@email.com",
      identityNumber: "74300864791",
      registrationAddress: "Istanbul, Turkey",
      ip: "85.34.78.112",
      city: "Istanbul",
      country: "Turkey"
    },
    shippingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Istanbul, Turkey"
    },
    billingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Istanbul, Turkey"
    },
    basketItems: [
      {
        id: "BI101",
        name: "Test Product",
        category1: "Category",
        itemType: Iyzipay.BASKET_ITEM_TYPE.PHYSICAL,
        price: "10.00"
      }
    ]
  };

  iyzipay.payment.create(request, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(process.env.PORT || 3000, () =>
  console.log(`✅ appdelivery-server running on port ${process.env.PORT || 3000}`)
);
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Iyzipay from "iyzipay";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const iyzipay = new Iyzipay({
  apiKey: process.env.IYZI_API_KEY,
  secretKey: process.env.IYZI_SECRET_KEY,
  uri: process.env.IYZI_BASE_URL
});

// Basit test route
app.get("/", (_req, res) => {
  res.json({ ok: true, message: "Hello from appdelivery-server!" });
});

// Ödeme deneme
app.post("/payments/create", (req, res) => {
  const request = {
    locale: Iyzipay.LOCALE.TR,
    conversationId: "conv_" + Date.now(),
    price: "10.00",
    paidPrice: "10.00",
    currency: Iyzipay.CURRENCY.TRY,
    installment: "1",
    basketId: "B67832",
    paymentChannel: Iyzipay.PAYMENT_CHANNEL.MOBILE,
    paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
    paymentCard: {
      cardHolderName: "John Doe",
      cardNumber: "5528790000000008", // iyzico test kartı
      expireMonth: "12",
      expireYear: "2030",
      cvc: "123",
      registerCard: "0"
    },
    buyer: {
      id: "BY789",
      name: "John",
      surname: "Doe",
      gsmNumber: "+905350000000",
      email: "email@email.com",
      identityNumber: "74300864791",
      registrationAddress: "Istanbul, Turkey",
      ip: "85.34.78.112",
      city: "Istanbul",
      country: "Turkey"
    },
    shippingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Istanbul, Turkey"
    },
    billingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Istanbul, Turkey"
    },
    basketItems: [
      {
        id: "BI101",
        name: "Test Product",
        category1: "Category",
        itemType: Iyzipay.BASKET_ITEM_TYPE.PHYSICAL,
        price: "10.00"
      }
    ]
  };

  iyzipay.payment.create(request, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(process.env.PORT || 3000, () =>
  console.log(`✅ appdelivery-server running on port ${process.env.PORT || 3000}`)
);
