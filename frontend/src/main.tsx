import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';

// Registra o Service Worker PWA (auto-update em produção na Vercel / Play Store TWA)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      console.info('[BORÜ PWA] Aplicativo pronto para uso offline.');
    },
    onNeedRefresh() {
      console.info('[BORÜ PWA] Nova versão disponível. Atualizando...');
    },
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
