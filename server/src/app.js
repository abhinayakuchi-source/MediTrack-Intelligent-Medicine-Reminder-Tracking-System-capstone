import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import authRoutes from './routes/authRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';
import {createRequire} from 'node:module';
import openapi from './openapi.js';
import familyRoutes from './routes/familyRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import inventoryRoutes from './routes/inventoryRoutes.js';
const require=createRequire(import.meta.url);
let swaggerUi;
try{swaggerUi=require('swagger-ui-express');}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error;}
import { errorHandler } from './middleware/errors.js';
const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url));

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api/auth', authRoutes);
  app.use('/api/medicines', medicineRoutes);
  app.use('/api/family',familyRoutes);
  app.use('/api/notifications',notificationRoutes);
  app.use('/api/inventory',inventoryRoutes);
  app.get(['/api/openapi.json','/api-docs.json','/openapi.json','/api/openapi'],(_req,res)=>res.json(openapi));
  if(swaggerUi)app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(openapi));
  else app.get(['/api-docs','/api-docs/'],(_req,res)=>res.redirect('/api/openapi.json'));
  app.use('/api', (_req, res) => res.status(404).json({ message: 'API endpoint not found.' }));
  // A single hosting service can serve both the API and the compiled React application.
  if (existsSync(path.join(dist, 'index.html'))) {
    app.use(express.static(dist));
    app.get(/.*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }
  app.use((_req, res) => res.status(404).json({ message: 'Page not found.' }));
  app.use(errorHandler);
  return app;
}
