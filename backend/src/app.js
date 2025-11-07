import express from 'express';
import cors from 'cors';
import { conn } from './config/databaseSequelize.js';
import { errorHandler } from './shared/error/erroHandler.js';

// IMPORTACAO - ROTAS
import { usuario } from './features/routers/usuario.js';

const app = express();

conn.sync()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// ADD ROTAS
app.use('/api/usuarios', usuario); // http://localhost:3456//api/usuarios

// 404 - rota não encontrada ou não existe
app.use((req, res) => {
  res.status(404).json({
    statusCode: 404,
    sucesse: false,
    message: 'rota não encontrada ou não existe'
  });
});

app.use(errorHandler);

export default app;
