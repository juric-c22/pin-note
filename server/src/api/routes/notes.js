import { Router } from 'express';

import { getNotes, getNote } from '../model/notes.js';

const router = Router();

// GET /api/notes – alle Notizen, neueste zuerst
router.get('/', async (req, res) => res.json(await getNotes()));

// GET /api/notes/:id – eine Notiz
router.get('/:id', async ({ params }, res) => {
  const note = await getNote(params.id);
  if (!note) return res.status(404).json({ error: `Notiz ${params.id} nicht gefunden` });
  return res.json(note);
});

export default router;
