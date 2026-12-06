import React from 'react';

export default function About({ onScrollTo }) {
  return (
    <section id="about" className="about animate-on-scroll from-left">
      <h2>О мастере</h2>

      <div className="about-grid">
        <div className="about-photo-wrap">
          <img
            src="public/avatar.jpg"
            alt="Андрей Тураев — автомеханик"
            className="about-photo"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>

        <div className="about-text animate-on-scroll">
          <h3>Андрей Тураев</h3>
          <p className="about-subtitle">Автомеханик · 24 года · опыт 5 лет</p>

          <p>
            Работаю в официальном сервисе <strong>EXEED</strong> уже 5 лет.
            За это время прошёл сотни автомобилей — от планового ТО до сложного
            ремонта двигателя и ходовой. Специализируюсь на современных
            кроссоверах и внедорожниках.
          </p>

          <ul className="about-facts">
            <li><strong>5 лет</strong> — опыт работы в EXEED</li>
            <li><strong>Диагностика</strong> — компьютерная и механическая</li>
            <li><strong>ТО и ремонт</strong> — двигатель, ходовая, тормоза</li>
            <li><strong>Гарантия</strong> — на все выполненные работы</li>
          </ul>

          <p>
            Работаю честно: сначала диагностика и согласование цены,
            потом ремонт. Без «сюрпризов» в счёте и навязанных услуг.
          </p>

      <a 
        href="#contact" 
        className="btn"
        onClick={(e) => onScrollTo(e, '#contact')}
      >
        Записаться на ремонт
      </a>
        </div>
      </div>
    </section>
  );
}