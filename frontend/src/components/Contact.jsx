import React, { useState } from 'react';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

// 👇 Определяем URL для API (локально или на хостинге)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // Проверка номера телефона
  const validatePhone = (value) => {
    const phoneNumber = parsePhoneNumberFromString(value, 'RU');
    if (!phoneNumber || !phoneNumber.isValid()) {
      setPhoneError('Введите корректный номер (например, +7 999 123-45-67)');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    setForm({ ...form, phone: value });
    if (value.trim()) {
      validatePhone(value);
    } else {
      setPhoneError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Отправка...');

    if (!validatePhone(form.phone)) {
      setStatus('');
      return;
    }

    try {
      // 👇 Используем API_URL вместо захардкоженного localhost
      const res = await fetch(`${API_URL}/api/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      
      if (res.ok) {
        setStatus('Заявка отправлена! Мы свяжемся с вами.');
        setForm({ name: '', phone: '', message: '' });
        setPhoneError('');
      } else {
        setStatus('Ошибка. Попробуйте позвонить.');
      }
    } catch (err) {
      setStatus('Ошибка сети. Попробуйте позже.');
    }
  };

  return (
    <section id="contact">
      <div>
        <h2>Связаться</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: '20px auto', textAlign: 'left' }}>
          <input 
            type="text" 
            placeholder="Ваше имя" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
          />
          
          <input 
            type="tel" 
            placeholder="Телефон (например, +7 999 123-45-67)" 
            value={form.phone} 
            onChange={handlePhoneChange} 
            required 
            style={{ borderColor: phoneError ? '#ff4d4d' : '' }}
          />
          {phoneError && <span style={{ color: '#ff4d4d', fontSize: '0.85rem' }}>{phoneError}</span>}
          
          <textarea 
            placeholder="Опишите проблему (необязательно)" 
            value={form.message} 
            onChange={e => setForm({...form, message: e.target.value})} 
          />
          
          <button type="submit" className="btn" disabled={!!phoneError}>
            Отправить заявку
          </button>
          
          {status && (
            <p style={{ color: status.includes('Ошибка') ? '#ff4d4d' : '#fff' }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}