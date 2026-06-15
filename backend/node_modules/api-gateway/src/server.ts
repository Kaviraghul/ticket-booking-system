import dotenv from 'dotenv';
dotenv.config();

import crypto from 'crypto';
import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const port = Number(process.env.PORT || 4000);

const services = {
  users: process.env.USER_SERVICE_URL || 'http://localhost:4001',
  events: process.env.EVENTS_SERVICE_URL || 'http://localhost:4002',
  bookings: process.env.BOOKING_SERVICE_URL || 'http://localhost:4003',
  payments: process.env.PAYMENT_SERVICE_URL || 'http://localhost:4004'
};

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());

app.use(
  rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
    max: Number(process.env.RATE_LIMIT_MAX || 100),
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use((req, res, next) => {
  const incomingId = req.headers['x-correlation-id'];
  req.correlationId =
    typeof incomingId === 'string' && incomingId.trim()
      ? incomingId
      : crypto.randomUUID();

  res.setHeader('x-correlation-id', req.correlationId);
  next();
});

morgan.token('correlation-id', (req) => req.correlationId || 'n/a');
app.use(morgan(':method :url :status :response-time ms cid=:correlation-id'));

app.get('/health', (req: Request, res: Response) => {
  res.json({
    service: 'api-gateway',
    status: 'ok',
    routes: Object.keys(services),
    correlationId: req.correlationId,
    timestamp: new Date().toISOString()
  });
});

const createServiceProxy = (routePrefix: string, target: string) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: {
      [`^${routePrefix}`]: ''
    },
    on: {
      proxyReq: (proxyReq, req) => {
        const request = req as Request;
        if (request.correlationId) {
          proxyReq.setHeader('x-correlation-id', request.correlationId);
        }
      },
      error: (err, req, res) => {
        const request = req as Request;
        const response = res as Response;
        response.status(502).json({
          message: 'Bad gateway',
          target,
          correlationId: request.correlationId,
          error: err.message
        });
      }
    }
  });

app.use('/api/users', createServiceProxy('/api/users', services.users));
app.use('/api/events', createServiceProxy('/api/events', services.events));
app.use('/api/bookings', createServiceProxy('/api/bookings', services.bookings));
app.use('/api/payments', createServiceProxy('/api/payments', services.payments));

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: 'Route not found',
    correlationId: req.correlationId
  });
});

app.listen(port, () => {
  console.log(`api-gateway running on port ${port}`);
});