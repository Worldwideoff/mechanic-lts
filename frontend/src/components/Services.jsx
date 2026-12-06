import React from 'react';
import { useEffect, useState } from 'react';
import { getServices } from '../api';
import ServiceCard from './ServiceCard';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then(setServices)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Загрузка услуг...</p>;

  return (
<section id="services" className="services">
  <h2>Услуги</h2>
  <div className="cards-grid">
    {services.map((s, i) => (
      <div 
        key={s.id} 
        className={`animate-on-scroll ${i % 2 === 0 ? 'from-left' : 'from-right'}`}
        style={{ transitionDelay: `${i * 0.1}s` }} // Каскад
      >
        <ServiceCard key={s.id} service={s} />
      </div>
    ))}
  </div>
</section>
  );
}