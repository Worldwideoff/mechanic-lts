import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminPanel from '../components/AdminPanel';
import ServiceCard from '../components/ServiceCard';
import { getServices, deleteService, isLoggedIn } from '../api';
import '../App.css';

export default function Admin() {
  const [services, setServices] = useState([]);
  const [logged, setLogged] = useState(isLoggedIn());

  // Загружаем услуги
  const loadServices = () => {
    getServices().then(setServices);
  };

  useEffect(() => {
    if (logged) {
      loadServices();
    }
  }, [logged]);

  // Обработчик удаления
  const handleDelete = async (id) => {
    if (!window.confirm('Удалить эту услугу?')) return;
    try {
      await deleteService(id);
      loadServices(); // Обновляем список после удаления
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <Link to="/" className="logo">
            <span className="logo-accent">FIT</span> ANDREY
          </Link>
          <nav>
            <Link to="/">← На главную</Link>
          </nav>
        </div>
      </header>
      
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>
        {/* Форма добавления и входа */}
        <AdminPanel 
          onLogin={() => setLogged(true)} // 👈 Обновляем статус
          onServiceAdded={() => {
            setLogged(isLoggedIn());
            loadServices();
        }} />

        {/* Список услуг с кнопками удаления (только если вошли) */}
        {logged && (
          <section style={{ marginTop: '3rem' }}>
            <h2>Управление услугами</h2>
            <div className="cards-grid" style={{ marginTop: '1.5rem' }}>
              {services.map((s) => (
                <ServiceCard 
                  key={s.id} 
                  service={s} 
                  isAdmin={true} 
                  onDelete={handleDelete} 
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}