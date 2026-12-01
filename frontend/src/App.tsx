import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MobileAppHome from './pages/MobileAppHome';

const PortalAluno = lazy(() => import('./pages/PortalAluno'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const Checkout = lazy(() => import('./pages/Checkout'));
const AgendarAula = lazy(() => import('./pages/AgendarAula'));
const ParceirosPage = lazy(() => import('./pages/ParceirosPage'));

function AppLoadingFallback() {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-[#0B0B0C] text-zinc-200">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-red-600/30 border-t-red-600 animate-spin" />
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
          Carregando BORÜ App...
        </span>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<AppLoadingFallback />}>
        <Routes>
          {/* TELA INICIAL DO APP MOBILE (PORTAL DO ALUNO & ÁREA ADMINISTRATIVA) */}
          <Route path="/" element={<MobileAppHome />} />

          {/* 1. PORTAL DO ALUNO */}
          <Route path="/portal" element={<PortalAluno />} />
          <Route path="/ranking" element={<PortalAluno />} />
          <Route path="/dashboard-lutador" element={<PortalAluno />} />
          <Route path="/torneios" element={<PortalAluno />} />

          {/* 2. ÁREA ADMINISTRATIVA (ADMIN, PROFESSORES & ATENDIMENTO) */}
          <Route path="/admin" element={<AdminDashboard modoInicial="ADMIN" />} />
          <Route path="/professor" element={<AdminDashboard modoInicial="PROFESSOR" />} />
          <Route path="/atendimento" element={<AdminDashboard modoInicial="ATENDENTE" />} />

          {/* FLUXOS AUXILIARES INTEGRADOS */}
          <Route path="/parceiros" element={<ParceirosPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/agendar" element={<AgendarAula />} />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
