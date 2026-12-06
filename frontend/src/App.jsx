import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/landing';
import Admin from './pages/admin';
import { useScrollAnimation } from './useScrollAnimation';

export default function App() {
  useScrollAnimation();

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}