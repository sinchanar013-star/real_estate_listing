require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const { errorHandler, notFound } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/auth.routes');
const propertyRoutes = require('./routes/property.routes');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'realestate-backend' });
});

app.get('/', (req, res) => {
  res.send('Real Estate Backend Running');
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

const contactRoutes = require('./routes/contact.routes');
app.use('/api/contact', contactRoutes);


app.use(notFound);
app.use(errorHandler);

module.exports = app;

