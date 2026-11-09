import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MobileAppHome from './pages/MobileAppHome';
import PortalAluno from './pages/PortalAluno';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import AgendarAula from './pages/AgendarAula';

function App() {
  return (
    <Router>
      <Routes>
        {/* PÁGINA INICIAL DO APP MOBILE (3 OPÇÕES: ALUNOS EM DESTAQUE, PROFESSORES E ADMINISTRADORES) */}
        <Route path="/" element={<MobileAppHome />} />

        {/* 1. ACESSO PARA ALUNOS */}
        <Route path="/portal" element={<PortalAluno />} />
        <Route path="/ranking" element={<PortalAluno />} />
        <Route path="/dashboard-lutador" element={<PortalAluno />} />
        <Route path="/torneios" element={<PortalAluno />} />

        {/* 2. ACESSO PARA PROFESSORES */}
        <Route path="/professor" element={<AdminDashboard modoInicial="PROFESSOR" />} />

        {/* 3. ACESSO DE ADMINISTRADORES */}
        <Route path="/admin" element={<AdminDashboard modoInicial="ADMIN" />} />

        {/* FLUXOS AUXILIARES */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/agendar" element={<AgendarAula />} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
