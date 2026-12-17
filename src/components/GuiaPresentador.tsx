import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageCircle, Maximize, Minimize } from 'lucide-react';
import { cn } from '../utils';
import { guiaPorDiapositiva, nombresDiapositivas, CANAL_GUIA, type MensajeGuia } from '../gerenciaGuia';

// Guía del presentador a pantalla completa (#guia/N). Se abre desde el Informe de Gerencia
// para llevarla a otra pantalla: sigue sola a la diapositiva que se proyecta y, si se cambia
// de diapositiva desde aquí, la presentación también se mueve.
export default function GuiaPresentador() {
  const total = guiaPorDiapositiva.length;
  const [current, setCurrent] = useState(() => {
    const n = parseInt(window.location.hash.split('/')[1] ?? '', 10);
    return Number.isFinite(n) && n > 0 ? Math.min(n, total) - 1 : 0;
  });
  const [conectada, setConectada] = useState(false);
  const [completa, setCompleta] = useState(false);
  const canal = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const bc = new BroadcastChannel(CANAL_GUIA);
    canal.current = bc;
    bc.onmessage = (e: MessageEvent<MensajeGuia>) => {
      if (e.data?.tipo === 'diapositiva') { setCurrent(e.data.n); setConectada(true); }
    };
    bc.postMessage({ tipo: 'pedir' } satisfies MensajeGuia);
    return () => bc.close();
  }, []);

  useEffect(() => {
    history.replaceState(null, '', `#guia/${current + 1}`);
    document.title = `Guía · ${current + 1}. ${nombresDiapositivas[current] ?? ''}`;
  }, [current]);

  useEffect(() => {
    const onFs = () => setCompleta(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const go = (n: number) => {
    const next = Math.max(0, Math.min(total - 1, n));
    setCurrent(next);
    canal.current?.postMessage({ tipo: 'diapositiva', n: next } satisfies MensajeGuia);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(current + 1);
      if (e.key === 'ArrowLeft') go(current - 1);
      if (e.key === 'f' || e.key === 'F') alternarCompleta();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const alternarCompleta = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  const tarjetas = guiaPorDiapositiva[current] ?? [];
  const siguiente = nombresDiapositivas[current + 1];
  // Con pocas tarjetas, una columna y letra más grande; con muchas, dos columnas.
  const dosColumnas = tarjetas.length >= 4;
  const tamTexto = tarjetas.length >= 5 ? 'text-2xl' : tarjetas.length === 4 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl';

  return (
    <div className="h-screen w-full bg-[#02120e] text-slate-100 font-sans flex flex-col overflow-hidden">
      <header className="shrink-0 border-b border-[#053629] flex items-center justify-between gap-6 px-10 py-5">
        <div className="flex items-center gap-4 min-w-0">
          <MessageCircle className="w-8 h-8 text-[#00df9a] shrink-0" />
          <div className="min-w-0">
            <p className="text-base uppercase tracking-widest font-bold text-[#00df9a]">
              Guía del presentador · Diapositiva {current + 1} de {total}
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-white truncate">{nombresDiapositivas[current]}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className={cn('flex items-center gap-2 text-sm font-semibold', conectada ? 'text-[#00df9a]' : 'text-slate-500')}
            title={conectada ? 'Sigue a la presentación' : 'Abra el Informe de Gerencia en otra ventana para sincronizar'}>
            <span className={cn('w-2.5 h-2.5 rounded-full', conectada ? 'bg-[#00df9a]' : 'bg-slate-600')} />
            {conectada ? 'Sincronizada' : 'Sin presentación'}
          </span>
          <button onClick={alternarCompleta} title="Pantalla completa (tecla F)"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#084f3c] text-[#00df9a] font-bold hover:bg-[#053629]/60 transition-colors">
            {completa ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            {completa ? 'Salir' : 'Pantalla completa'}
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-y-auto px-10 py-6">
        <AnimatePresence mode="wait">
          <motion.div key={current}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}
            className={cn('grid gap-5 min-h-full content-center', dosColumnas ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1 max-w-6xl mx-auto w-full')}>
            {tarjetas.map((t, i) => (
              <div key={i} className={cn('rounded-2xl bg-[#032018] border border-[#084f3c]', tarjetas.length >= 5 ? 'px-7 py-4' : 'px-8 py-6')}>
                <p className="text-lg md:text-xl uppercase tracking-widest font-bold text-[#00df9a] mb-1">{t.titulo}</p>
                <p className={cn('text-white leading-snug', tamTexto)}>{t.texto}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="shrink-0 border-t border-[#053629] flex items-center justify-between gap-6 px-10 py-5">
        <button onClick={() => go(current - 1)} disabled={current === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#053629] text-lg text-slate-200 font-medium hover:bg-[#053629]/50 disabled:opacity-30 disabled:cursor-not-allowed">
          <ChevronLeft className="w-6 h-6" /> Anterior
        </button>
        <p className="text-xl text-slate-400 truncate">
          {siguiente ? <>Sigue: <span className="text-white font-semibold">{siguiente}</span></> : 'Última diapositiva'}
        </p>
        <button onClick={() => go(current + 1)} disabled={current === total - 1}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#00df9a] text-lg text-[#02120e] font-bold hover:bg-[#5cffd6] disabled:opacity-30 disabled:cursor-not-allowed">
          Siguiente <ChevronRight className="w-6 h-6" />
        </button>
      </footer>
    </div>
  );
}
