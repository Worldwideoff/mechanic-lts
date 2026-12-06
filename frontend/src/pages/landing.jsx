import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';
import '../App.css';

export default function Landing() {
  
  // 👇 Функция плавной прокрутки
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;

    const navbarHeight = 90; // Высота вашего навбара
    const startY = window.scrollY;
    const targetY = el.getBoundingClientRect().top + startY - navbarHeight;
    const distance = targetY - startY;
    const duration = 900; // Длительность в миллисекундах
    const startTime = performance.now();

    const ease = (t) => 1 - Math.pow(1 - t, 5); // Плавное затухание

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      window.scrollTo(0, startY + distance * ease(progress));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <Link to="/" className="logo">
            <span className="logo-accent">FIT</span> ANDREY
          </Link>
          <nav>
            {[
              { href: '#services', label: 'Услуги' },
              { href: '#about', label: 'О мастере' },
              { href: '#contact', label: 'Контакты' },
            ].map(({ href, label }) => (
              <a 
                key={href} 
                href={href} 
                onClick={(e) => scrollToSection(e, href)} // 👈 Вешаем обработчик
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      
      <Hero onScrollTo={scrollToSection} />
      <Services onScrollTo={scrollToSection}/>
      <About onScrollTo={scrollToSection}/>
      <Contact onScrollTo={scrollToSection}/>
      
      <footer>© {new Date().getFullYear()} Андрей Тураев — автомеханик</footer>
    </>
  );
}