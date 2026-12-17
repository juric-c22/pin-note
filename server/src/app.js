import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';

import notesRouter from './api/routes/notes.js';
import { errorHandler, notFoundHandler } from './error/index.js';

dotenv.config();
const PORT = process.env.PORT ?? 3000;
const root = process.cwd();

const app = express();
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));

// REST-API
app.use('/api/notes', notesRouter);

// Hochgeladene Fotos (public/uploads) und gebauter Client (site/) getrennt ausliefern,
// damit der Client-Build seinen Ordner leeren darf, ohne die Fotos zu löschen.
app.use(express.static(path.join(root, 'public')));
app.use(express.static(path.join(root, 'site')));

// SPA-Fallback: alle übrigen GET-Anfragen ohne Dateiendung bekommen index.html
app.get(/^\/(?!api\/|uploads\/).*$/, (req, res, next) => {
  if (path.extname(req.path)) return next();
  return res.sendFile(path.join(root, 'site', 'index.html'), (err) => err && next());
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => console.log(`PinNote-Server läuft auf http://localhost:${PORT}`));
