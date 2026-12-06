import React from 'react';

export default function Hero({ onScrollTo }) {
  return (
    <section id="top" className="hero">
      <div className="hero-content">
        <h1>Андрей Тураев</h1>
        <p>Автомеханик с опытом. Ремонт двигателя, ходовой, диагностика, ТО.</p>
        
        {/* 👇 Вызываем переданную функцию при клике */}
        <a 
          href="#contact" 
          className="btn" 
          onClick={(e) => onScrollTo(e, '#contact')}
        >
          Записаться
        </a>
      </div>
    </section>
  );
}