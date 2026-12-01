import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PublicQuickCheckinCard } from '../components/QuickCheckinWidget';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function MobileAppHome() {
  const navigate = useNavigate();
  const [mostrarCheckinExpresso, setMostrarCheckinExpresso] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    if (isStandalone) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col justify-between px-4 py-6 sm:py-10 max-w-lg mx-auto select-none">
      {/* CABEÇALHO DO APLICATIVO MOBILE */}
      <header className="text-center space-y-2.5 pt-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-[10px] font-black uppercase tracking-widest text-red-400 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>APP OFICIAL • CT BORÜ PORTO VELHO</span>
        </div>

        <div className="flex flex-col items-center pt-1">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-red-600 via-amber-500 to-red-600 opacity-70 blur-sm" />
            <img
              src="/logo-boru.jpg"
              alt="BORÜ Centro de Combate"
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-red-500 object-cover shadow-2xl"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-white mt-3 uppercase">
            BORÜ <span className="text-red-500">APP</span>
          </h1>
          <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
            Acesso exclusivo para o <strong className="text-zinc-200">Portal do Aluno</strong> e{' '}
            <strong className="text-zinc-200">Área Administrativa</strong> do Centro de Combate.
          </p>
        </div>

        {/* BOTÃO DE INSTALAÇÃO PWA (APARECE AUTOMATICAMENTE NO CELULAR / CHROME) */}
        {!isInstalled && installPrompt && (
          <div className="pt-2">
            <button
              type="button"
              onClick={handleInstallPwa}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/50 text-emerald-300 hover:text-white text-xs font-black uppercase tracking-wider transition shadow-lg"
            >
              <span>📲</span>
              <span>Instalar BORÜ App na Tela Inicial</span>
            </button>
          </div>
        )}
      </header>

      {/* CENTRAL DE ACESSOS — FOCO EXCLUSIVO: PORTAL DO ALUNO & ÁREA ADMINISTRATIVA */}
      <main className="my-6 space-y-5">
        {/* =========================================================
            OPÇÃO 1: PORTAL DO ALUNO
            ========================================================= */}
        <section className="relative rounded-3xl p-[2px] bg-gradient-to-br from-red-500 via-red-600 to-amber-500 shadow-2xl shadow-red-950/60 transition-transform">
          <div className="bg-gradient-to-b from-[#1A1416] via-[#131316] to-[#111114] rounded-[22px] p-5 sm:p-6 space-y-4 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-red-600/20 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-black uppercase tracking-widest text-red-400">
                  ATLETAS & ALUNOS MATRICULADOS
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Portal do Aluno
                </h2>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Confirme sua presença no tatame, acompanhe sua frequência, conquistas Nak Muay, graduações, contratos, ranking e loja.
                </p>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-500/25 via-red-600/20 to-black/60 border border-amber-500/40 flex items-center justify-center p-2 shrink-0 shadow-xl shadow-red-950/60 relative group overflow-hidden">
                <img
                  src="/icon-aluno.png"
                  alt="Lobo Borü - Aluno"
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(245,158,11,0.55)] transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/portal')}
              className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-red-600 via-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 active:scale-[0.98] text-white font-black text-sm sm:text-base uppercase tracking-wider shadow-xl shadow-red-600/30 transition flex items-center justify-center gap-2"
            >
              <span>ENTRAR NO PORTAL DO ALUNO</span>
              <span className="text-lg">→</span>
            </button>

            {/* Atalho de Check-in Expresso direto na tela inicial */}
            <div className="pt-1 border-t border-zinc-800/80">
              <button
                type="button"
                onClick={() => setMostrarCheckinExpresso(!mostrarCheckinExpresso)}
                className="w-full py-2.5 px-3 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/70 text-xs font-bold text-zinc-300 hover:text-white transition flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-amber-400">⚡</span>
                  <span>Check-in Expresso Rápido</span>
                </span>
                <span className="text-zinc-400 text-[11px]">
                  {mostrarCheckinExpresso ? '▲ Ocultar' : '▼ Abrir'}
                </span>
              </button>

              {mostrarCheckinExpresso && (
                <div className="mt-3">
                  <PublicQuickCheckinCard />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =========================================================
            OPÇÃO 2: ÁREA ADMINISTRATIVA (ADMIN, PROFESSORES & ATENDIMENTO)
            ========================================================= */}
        <section className="bg-[#141417]/95 border border-zinc-800 hover:border-amber-500/50 rounded-3xl p-5 sm:p-6 shadow-2xl transition space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/25 via-yellow-600/15 to-black/60 border border-amber-500/40 flex items-center justify-center p-1.5 shrink-0 shadow-lg shadow-amber-950/50 relative group overflow-hidden">
                <img
                  src="/icon-admin.png"
                  alt="Lobo Dourado Real - Área Administrativa"
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(245,158,11,0.5)] transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-black uppercase tracking-widest text-amber-400">
                  ADMIN • PROFESSORES • ATENDIMENTO
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Acesso Administrativo
                </h2>
                <p className="text-xs text-zinc-400 leading-snug mt-0.5">
                  Painel unificado de gestão: chamada diária, alunos, leads, financeiro, relatórios Excel/PDF, parceiros e IA.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500/20 to-amber-600/20 hover:from-amber-500 hover:to-amber-600 text-amber-300 hover:text-black border border-amber-500/40 font-black text-xs sm:text-sm uppercase tracking-wider transition active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>ACESSAR ÁREA ADMINISTRATIVA</span>
            <span>→</span>
          </button>

          {/* Atalhos diretos de perfil dentro da Área Administrativa */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => navigate('/professor')}
              className="py-2 px-2 rounded-xl bg-emerald-950/40 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold transition"
            >
              🥋 Professor
            </button>
            <button
              type="button"
              onClick={() => navigate('/atendimento')}
              className="py-2 px-2 rounded-xl bg-cyan-950/40 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold transition"
            >
              🎧 Atendimento
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="py-2 px-2 rounded-xl bg-amber-950/40 hover:bg-amber-600/30 border border-amber-500/30 text-amber-300 text-[11px] font-bold transition"
            >
              👑 Admin
            </button>
          </div>
        </section>
      </main>

      {/* RODAPÉ DO APP */}
      <footer className="text-center space-y-2 pt-3 pb-1 border-t border-zinc-800/70">
        <div className="flex items-center justify-center gap-4 text-[11px] text-zinc-400 font-semibold">
          <a
            href="https://www.borucentrodecombate.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-red-400 transition"
          >
            🌐 Site Oficial
          </a>
          <span className="text-zinc-700">•</span>
          <a
            href="https://wa.me/556992384491"
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-400 transition"
          >
            📲 Suporte Recepção
          </a>
        </div>
        <p className="text-[10px] text-zinc-600">
          BORÜ Centro de Combate • PWA Oficial (Android Play Store & iOS)
        </p>
      </footer>
    </div>
  );
}
