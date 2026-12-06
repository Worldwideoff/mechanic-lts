import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import servicesRouter from './routes/services.js';
import { login, logout } from './auth.js';
import { Bot } from 'node-telegram-bot-api';

const app = express();

// 1. СНАЧАЛА НАСТРОЙКИ (Middleware)
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json()); // Парсинг JSON должен быть здесь!

app.use('/uploads', express.static('uploads'));

// 2. ИНИЦИАЛИЗАЦИЯ БОТА
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 3. ТЕПЕРЬ МАРШРУТЫ
app.post('/api/lead', async (req, res) => {
  const { name, phone, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Имя и телефон обязательны' });
  }

  const text = `
🔔 Новая заявка с сайта!
👤 Имя: ${name}
📞 Телефон: ${phone}
💬 Сообщение: ${message || 'Не указано'}
  `;

  try {
    await bot.api.sendMessage({ 
    chat_id: process.env.TELEGRAM_CHAT_ID, 
    text: text 
  });
    res.json({ ok: true });
  } catch (error) {
    console.error('Ошибка отправки в Telegram:', error);
    res.status(500).json({ error: 'Не удалось отправить заявку' });
  }
});

app.post('/api/login', (req, res) => {
  const token = login(req.body.password);
  if (!token) return res.status(401).json({ error: 'Неверный пароль' });
  res.json({ token });
});

app.post('/api/logout', (req, res) => {
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) logout(auth.slice(7));
  res.json({ ok: true });
});

app.use('/api/services', servicesRouter);

app.get('/', (req, res) => {
  res.send('Backend работает. API: /api/services');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));