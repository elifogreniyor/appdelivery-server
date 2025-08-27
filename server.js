const express = require('express');
const http = require('http');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const paymentRoutes = require('./routes/paymentRoutes');

const app = express();
const server = http.createServer(app);

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// GEÇİCİ TEŞHİS LOGU (istersen bırakabilirsin)
console.log('typeof paymentRoutes ->', typeof paymentRoutes); // "function" çıkmalı (Router bir function’dır)

app.use('/api', paymentRoutes);  // Router’ı mount ediyoruz

app.get('/', (_req, res) => res.send('Payment API running ✅'));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: true, message: err.message || 'server_error' });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
