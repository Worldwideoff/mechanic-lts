import { useEffect } from 'react';

export function useScrollAnimation() {
  useEffect(() => {
    // Функция для инициализации Observer
    const initObserver = () => {
      const elements = document.querySelectorAll('.animate-on-scroll:not(.visible)');
      if (!elements.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            } else {
              entry.target.classList.remove('visible');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      elements.forEach((el) => observer.observe(el));
      return observer;
    };

    // 1. Инициализируем сразу для статичных блоков (About, Contact)
    let observer = initObserver();

    // 2. Следим за появлением новых блоков (Services подгружаются асинхронно)
    const mutationObserver = new MutationObserver(() => {
      if (observer) observer.disconnect(); // Пересоздаем, чтобы подхватить новые элементы
      observer = initObserver();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (observer) observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}