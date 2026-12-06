import React from 'react';

// 👇 Определяем базовый URL для картинок (локально или на хостинге)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function ServiceCard({ service, onDelete, isAdmin }) {
  return (
    <article className="card">
      {service.image && (
        // 👇 Используем API_URL вместо localhost
        <img src={`${API_URL}${service.image}`} alt={service.title} />
      )}
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {service.price && <span className="price">{service.price} ₽</span>}
      
      {/* Кнопка удаления — только для админа */}
      {isAdmin && onDelete && (
        <button 
          className="btn-delete" 
          onClick={() => onDelete(service.id)}
          title="Удалить услугу"
        >
          Удалить
        </button>
      )}
    </article>
  );
}