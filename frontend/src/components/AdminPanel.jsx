import React from 'react';
import { useState } from 'react';
import { createService, login, logout, isLoggedIn } from '../api';

export default function AdminPanel({ onServiceAdded, onLogin }) {
  const [logged, setLogged] = useState(isLoggedIn());
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ title: '', description: '', price: '' });
  const [image, setImage] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(password);
      setLogged(true);
      setPassword('');
      if (onLogin) onLogin();
    } catch {
      setError('Неверный пароль');
    }
  };

  const handleLogout = async () => {
    await logout();
    setLogged(false);
  };

  // Добавьте в параметры компонента:
// export default function AdminPanel({ onServiceAdded }) {

const submit = async (e) => {
  e.preventDefault();
  try {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (image) fd.append('image', image);
    
    await createService(fd);
    
    alert('Услуга добавлена!');
    setForm({ title: '', description: '', price: '' });
    setImage(null);
    
    // Вызываем колбэк, чтобы обновить список в родителе
    if (onServiceAdded) onServiceAdded();
    
  } catch (err) {
    if (err.message.includes('Сессия')) {
      setLogged(false);
    }
    alert(err.message);
  }
};

  if (!logged) {
    return (
      <section id="admin" className="admin animate-on-scroll from-right">
        <h2>Вход для администратора</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p style={{ color: 'crimson' }}>{error}</p>}
          <button type="submit">Войти</button>
        </form>
      </section>
    );
  }

  return (
    <section id="admin" className="admin animate-on-scroll from-right">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <h2>Добавить услугу</h2>
        <button onClick={handleLogout} style={{ background: '#444' }}>Выйти</button>
      </div>
      <form onSubmit={submit}>
        <input
          placeholder="Название"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Описание"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Цена"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <button type="submit">Добавить</button>
      </form>
    </section>
  );
}