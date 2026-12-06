import { Router } from 'express';
import multer from 'multer';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop();
    cb(null, `${Date.now()}.${ext}`);
  },
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // Разрешаем только картинки, включая SVG
    if (file.mimetype.startsWith('image/') || file.mimetype === 'image/svg+xml') {
      cb(null, true);
    } else {
      cb(new Error('Разрешены только изображения (включая SVG)'), false);
    }
  }
});

// 👇 ВОТ ЭТОТ БЛОК БЫЛ УДАЛЕН. GET — открыт всем (для сайта)
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY created_at DESC').all();
  res.json(rows);
});

// POST — только с токеном (для админки)
router.post('/', requireAuth, upload.single('image'), (req, res) => {
  const { title, description, price } = req.body;
  if (!title) return res.status(400).json({ error: 'title обязателен' });

  const image = req.file ? `/uploads/${req.file.filename}` : null;
  const info = db
    .prepare('INSERT INTO services (title, description, price, image) VALUES (?, ?, ?, ?)')
    .run(title, description, price, image);

  res.status(201).json({ id: info.lastInsertRowid });
});

// DELETE — только с токеном (для админки)
router.delete('/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM services WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

export default router;