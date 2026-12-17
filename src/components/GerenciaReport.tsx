import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence, animate, type Variants } from 'motion/react';
import {
  ChevronLeft, ChevronRight, ArrowLeft, Briefcase, Wallet, CalendarRange, Filter,
  Building, BookOpen, Users, Lightbulb, MessageCircle, X, ExternalLink, Thermometer, Target, TrendingDown, Layers, Trophy
} from 'lucide-react';
import {
  BarChart, Bar, ComposedChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LabelList, ReferenceLine, CartesianGrid
} from 'recharts';
import { cn } from '../utils';
import { guiaPorDiapositiva, CANAL_GUIA, type MensajeGuia } from '../gerenciaGuia';
import {
  resumen, mensual, crmPorGrupoMes, embudo,
  matriculasPorUniversidad, matriculasPorNivel, matriculasPorArea, programasMasPedidos,
  asesores, recomendaciones, conversionPorCanal, ganadosPorCanal, digitalEnCanales, PAUTA_MENSUAL, PAUTA_TOTAL
} from '../gerenciaData';

// ---------- Estilo compartido ----------
const ACCENT = '#00df9a';
const UNI_COLORS: Record<string, string> = {
  UNIR: '#0ea5e9', FUNIR: '#00df9a', Asturias: '#f59e0b',
  'Summa University': '#a855f7', IEP: '#f43f5e', UNAC: '#64748b', Otras: '#64748b',
};
const GRUPOS = [
  { key: 'unirFunir', name: 'UNIR + FUNIR', color: '#0ea5e9', unis: ['UNIR', 'FUNIR'] },
  { key: 'asturiasSumma', name: 'Asturias + Summa', color: '#f59e0b', unis: ['Asturias', 'Summa University'] },
  { key: 'otros', name: 'Otros (UNAC, IEP)', color: '#64748b', unis: ['UNAC', 'IEP'] },
] as const;
const totalGrupo = (k: (typeof GRUPOS)[number]['key']) => crmPorGrupoMes.reduce((a, m) => a + m[k], 0);

const tooltipStyle = { backgroundColor: '#02120e', border: '1px solid #084f3c', borderRadius: '8px', color: '#fff' };
const axisTick = { stroke: '#cbd5e1', fill: '#cbd5e1', fontSize: 16, tickLine: false, axisLine: false } as const;

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString('es-CO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
const money = (n: number) => `$${fmt(n)}`;

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// Número que cuenta desde 0 hasta el valor al aparecer.
function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1.6 }: {
  value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const ctrl = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => ctrl.stop();
  }, [value, duration]);
  return <>{prefix}{fmt(v, decimals)}{suffix}</>;
}

function SlideHeader({ eyebrow, title, icon }: { eyebrow: string; title: ReactNode; icon: ReactNode }) {
  return (
    <motion.div variants={item} className="space-y-2 shrink-0">
      <p className="text-sm md:text-base uppercase tracking-[0.3em] text-[#00df9a] font-bold flex items-center gap-2">{icon}{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white leading-tight">{title}</h2>
    </motion.div>
  );
}

function Kpi({ label, children, tone = 'default', className }: {
  label: string; children: ReactNode; tone?: 'default' | 'accent' | 'blue'; className?: string;
}) {
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4 }}
      className={cn(
        'relative overflow-hidden rounded-xl border p-5 flex flex-col justify-between gap-3',
        tone === 'accent'
          ? 'bg-gradient-to-br from-[#00df9a]/20 to-[#032018] border-[#00df9a]/40 shadow-lg shadow-[#00df9a]/10'
          : 'bg-[#032018] border-[#053629]',
        className,
      )}
    >
      <div className={cn(
        'text-4xl xl:text-5xl font-bold tracking-tight',
        tone === 'accent' ? 'text-[#00df9a]' : tone === 'blue' ? 'text-sky-400' : 'text-white',
      )}>{children}</div>
      <p className="text-sm md:text-base uppercase tracking-wider text-slate-300 font-semibold leading-snug">{label}</p>
    </motion.div>
  );
}

function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <motion.div variants={item} className={cn('bg-[#032018]/80 border border-[#053629] rounded-xl p-5 flex flex-col min-h-0', className)}>
      {title && <h3 className="text-sm md:text-base uppercase tracking-wider text-slate-300 font-bold mb-3 shrink-0">{title}</h3>}
      <div className="flex-1 min-h-0 relative"><div className="absolute inset-0">{children}</div></div>
    </motion.div>
  );
}

function Phrase({ children }: { children: ReactNode }) {
  return (
    <motion.p variants={item} className="text-xl md:text-2xl text-slate-200 border-l-4 border-[#00df9a] pl-4 shrink-0 leading-snug">
      {children}
    </motion.p>
  );
}

// Barra horizontal animada (para rankings sin ejes).
function AnimatedBar({ label, value, max, display, color = ACCENT, delay = 0 }: {
  label: string; value: number; max: number; display: string; color?: string; delay?: number;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,14rem)_1fr_6.5rem] items-center gap-3">
      <span className="text-lg text-slate-200 truncate" title={label}>{label}</span>
      <div className="h-4 bg-[#053629]/70 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}55` }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.max((value / max) * 100, 1.5)}%` }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <span className="text-xl font-bold text-white text-right tabular-nums">{display}</span>
    </div>
  );
}

const Slide = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div variants={container} initial="hidden" animate="show" className={cn('h-full flex flex-col gap-6', className)}>
    {children}
  </motion.div>
);

// Etiqueta de matrículas: pastilla verde sobre el punto, legible sobre cualquier fondo.
function FiltroMesTick(props: { x?: number | string; y?: number | string; payload?: { value?: string } }) {
  const x = Number(props.x), y = Number(props.y);
  const m = mensual.find(r => r.mes === props.payload?.value);
  if (!m || !Number.isFinite(x) || !Number.isFinite(y)) return <g />;
  return (
    <g>
      <text x={x} y={y + 12} textAnchor="middle" fill="#cbd5e1" fontSize={16}>{m.mes}</text>
      <text x={x} y={y + 36} textAnchor="middle" fill="#00df9a" fontSize={17} fontWeight={800}>{fmt(m.pctFiltro, 1)} %</text>
    </g>
  );
}

function MatriculaLabel(props: { x?: number | string; y?: number | string; value?: number | string; index?: number }) {
  const x = Number(props.x), y = Number(props.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const conv = props.index != null ? mensual[props.index]?.conversion : undefined;
  const text = conv != null ? `${props.value} matr. · ${fmt(conv, 1)} %` : `${props.value} matr.`;
  const w = text.length * 9.6 + 18;
  return (
    <g pointerEvents="none">
      <rect x={x - w / 2} y={y - 40} width={w} height={28} rx={14} fill="#00df9a" />
      <text x={x} y={y - 20} textAnchor="middle" fill="#02120e" fontSize={17} fontWeight={800}>{text}</text>
    </g>
  );
}

export default function GerenciaReport({ onBack }: { onBack: () => void }) {
  // Se puede enlazar directo a una diapositiva con #gerencia/N (N desde 1).
  const [current, setCurrent] = useState(() => {
    const n = parseInt(window.location.hash.split('/')[1] ?? '', 10);
    return Number.isFinite(n) && n > 0 ? n - 1 : 0;
  });

  const maxAsesor = Math.max(...asesores.map(a => a.matriculas));
  const [guiaAbierta, setGuiaAbierta] = useState(false);

  const slides: (() => ReactNode)[] = [
    // 1. Portada
    () => (
      <Slide className="items-center justify-center text-center">
        <motion.div variants={item} className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#00a672] to-[#00df9a] flex items-center justify-center shadow-2xl shadow-[#00df9a]/30 rotate-3">
          <Briefcase className="text-[#02120e] w-12 h-12" />
        </motion.div>
        <motion.p variants={item} className="text-base uppercase tracking-[0.4em] text-[#00df9a] font-bold">Unieduca · Comité de gerencia</motion.p>
        <motion.h1 variants={item} className="text-5xl md:text-7xl font-light tracking-tight text-white leading-tight max-w-5xl">
          Informe de Gerencia <br />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#00df9a] to-[#5cffd6]">Canal Digital · Otoño 2026</span>
        </motion.h1>
        <motion.p variants={item} className="text-xl md:text-2xl text-slate-300 max-w-4xl">
          Resultados de la pauta digital de abril a octubre: cuántos datos trajo, cuánto costó cada uno y cuántas matrículas generó.
        </motion.p>
        <motion.div variants={item} className="grid grid-cols-3 gap-6 md:gap-12 pt-8 border-t border-[#053629] mt-4">
          {[
            { node: <CountUp value={resumen.datosCaptados} />, label: 'datos captados' },
            { node: <CountUp value={resumen.matriculas} />, label: 'matrículas' },
            { node: <CountUp value={PAUTA_TOTAL / 1e6} decimals={1} prefix="$" suffix=" M" />, label: 'invertidos en pauta' },
          ].map(d => (
            <div key={d.label}>
              <p className="text-4xl md:text-6xl font-bold text-white tracking-tighter drop-shadow-[0_0_18px_rgba(0,223,154,0.35)]">{d.node}</p>
              <p className="text-sm md:text-base uppercase tracking-wider text-slate-300 mt-2">{d.label}</p>
            </div>
          ))}
        </motion.div>
      </Slide>
    ),

    // 2. Inversión y costo
    () => (
      <Slide>
        <SlideHeader icon={<Wallet className="w-4 h-4" />} eyebrow="Inversión y costo"
          title={<>Cada $1 invertido vuelve <b className="font-semibold text-sky-400">61×</b> con solo pauta y <b className="font-semibold text-[#00df9a]">13,1×</b> con todo el canal</>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-5 flex-1 min-h-0">
          <div className="flex flex-col gap-4 min-h-0">
            <Kpi label={`valor total de las ${resumen.matriculas} matrículas`} className="shrink-0 flex-row items-center justify-start gap-5 py-4 [&>div:first-child]:whitespace-nowrap">
              <CountUp value={resumen.valorMatriculas / 1e6} decimals={1} prefix="$" suffix=" M" />
            </Kpi>
            <div className="grid grid-cols-2 gap-4 auto-rows-fr flex-1 min-h-0">
              <Kpi label={`pauta ($${fmt(PAUTA_MENSUAL / 1e6, 1)} M x 7 meses)`}><CountUp value={PAUTA_TOTAL / 1e6} decimals={1} prefix="$" suffix=" M" /></Kpi>
              <Kpi label="pauta + equipo ($4 M x 7)"><CountUp value={resumen.costoTotalCanal / 1e6} decimals={1} prefix="$" suffix=" M" /></Kpi>
              <Kpi label="por matrícula: solo pauta"><CountUp value={resumen.costoPorMatricula} prefix="$" /></Kpi>
              <Kpi label="por matrícula: todo el canal"><CountUp value={resumen.costoPorMatriculaTotal} prefix="$" /></Kpi>
              <Kpi label="por cada $1 de pauta" tone="blue"><CountUp value={resumen.retorno} suffix="×" /></Kpi>
              <Kpi label="por cada $1 de todo el canal" tone="accent"><CountUp value={resumen.retornoCanal} decimals={1} suffix="×" /></Kpi>
            </div>
          </div>
          <Panel title="Costo por dato y por lead, mes a mes">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={mensual} margin={{ top: 20, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid stroke="#053629" vertical={false} />
                <XAxis dataKey="mes" {...axisTick} />
                <YAxis {...axisTick} tickFormatter={(v: number) => `$${fmt(v / 1000, 1)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => money(Number(v))} />
                <Legend iconType="circle" />
                <ReferenceLine y={resumen.costoPorLead} stroke="#00df9a" strokeDasharray="4 4" strokeOpacity={0.5} />
                <Bar dataKey="costoLead" name="Costo por lead (CRM)" fill="#00df9a" fillOpacity={0.85} radius={[6, 6, 0, 0]} barSize={34} animationDuration={1200}>
                  <LabelList dataKey="costoLead" position="top" fill="#cbd5e1" fontSize={15} formatter={(v) => money(Number(v))} />
                </Bar>
                <Line dataKey="costoDato" name="Costo por dato" stroke="#38bdf8" strokeWidth={3} dot={{ r: 5, fill: '#38bdf8' }} animationDuration={1600} />
              </ComposedChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>Aun con el equipo incluido, una matrícula vale <b className="text-[#00df9a]">más de 13 veces</b> lo que cuesta ($12,7 M frente a $964.865).</Phrase>
      </Slide>
    ),

    // 3. Canales de ingreso
    () => {
      const d = digitalEnCanales;
      return (
        <Slide>
          <SlideHeader icon={<Trophy className="w-4 h-4" />} eyebrow="Digital frente a los demás canales"
            title={<>Digital, en el <b className="font-semibold text-[#00df9a]">top 5 de {d.canales} canales</b> de ingreso</>} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5 flex-1 min-h-0">
            <Panel title={`Matrículas de Otoño 2026 por canal de ingreso · ${fmt(d.totalGanados)} en todo el CRM`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ganadosPorCanal} layout="vertical" margin={{ top: 0, right: 48, left: 0, bottom: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={225} {...axisTick} interval={0}
                    tick={({ x, y, payload }) => (
                      <text x={Number(x) - 6} y={Number(y)} dy={4} textAnchor="end" fontSize={17}
                        fill={payload.value === 'Digital' ? ACCENT : '#94a3b8'} fontWeight={payload.value === 'Digital' ? 800 : 400}>
                        {payload.value}
                      </text>
                    )} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                  <Bar dataKey="value" name="Matrículas" radius={[0, 6, 6, 0]} animationDuration={1300}>
                    {ganadosPorCanal.map((c, i) => (
                      <Cell key={c.name} fill={c.name === 'Digital' ? ACCENT : i < 5 ? '#64748b' : '#334155'} />
                    ))}
                    <LabelList dataKey="value" position="right" fill="#e2e8f0" fontSize={17} fontWeight={700} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Panel>
            <div className="flex flex-col gap-4 min-h-0">
              <Kpi label={`puesto en matrículas entre los ${d.canales} canales de ingreso: dentro del top 5 (${d.ganados} matrículas)`} tone="accent" className="flex-1 justify-center">
                <span className="text-7xl"><CountUp value={d.puesto} suffix=".º" /></span>
              </Kpi>
              <Kpi label="canales quedan por debajo de Digital, entre ellos Eventos, los stands de Arboleda y Progreso, Front y Lista Cerrada, que pueden ser más costosos (personal en sitio, montaje y desplazamientos)" tone="blue" className="flex-1 justify-center">
                <span className="text-7xl"><CountUp value={d.canales - d.puesto} /></span>
              </Kpi>
            </div>
          </div>
          <Phrase>Digital es el <b className="text-[#00df9a]">único canal en línea del top 5</b>: matricula más que {d.canales - d.puesto} de los {d.canales} canales de ingreso.</Phrase>
        </Slide>
      );
    },

    // 4. Mes a mes
    () => (
      <Slide>
        <SlideHeader icon={<CalendarRange className="w-4 h-4" />} eyebrow="Mes a mes"
          title={<>Leads al CRM cada mes y su <b className="font-semibold text-[#00df9a]">conversión a matrícula</b></>} />
        <Panel title="Barras: leads que pasaron al CRM · Línea verde: matrículas del mes y % de conversión (matrículas / leads)" className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            {/* Barras en la mitad de abajo (eje izq. hasta 500) y línea de matrículas arriba
                (eje der. empieza en -12) para que no se crucen y las cifras se lean. */}
            <ComposedChart data={mensual} margin={{ top: 40, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#053629" vertical={false} />
              <XAxis dataKey="mes" {...axisTick} />
              <YAxis yAxisId="d" {...axisTick} domain={[0, 500]} ticks={[0, 100, 200]} />
              <YAxis yAxisId="m" orientation="right" hide domain={[-12, 10]} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => fmt(Number(v))} />
              <Bar yAxisId="d" dataKey="crm" name="Leads al CRM" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={46} animationDuration={1200}>
                <LabelList dataKey="crm" position="top" fill="#38bdf8" fontSize={17} fontWeight={800} formatter={(v) => fmt(Number(v))} />
              </Bar>
              <Line yAxisId="m" dataKey="matriculas" name="Matrículas" stroke="#00df9a" strokeWidth={3}
                dot={{ r: 6, fill: '#00df9a', stroke: '#02120e', strokeWidth: 2 }} animationDuration={1800}>
                <LabelList dataKey="matriculas" content={MatriculaLabel} />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </Panel>
      </Slide>
    ),

    // 5. Filtro
    () => (
      <Slide>
        <SlideHeader icon={<Filter className="w-4 h-4" />} eyebrow="Calidad del dato"
          title={<>El filtro deja al equipo solo con <b className="font-semibold text-[#00df9a]">datos con perfil</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-5 flex-1 min-h-0">
          <div className="grid grid-rows-3 gap-4">
            <Kpi label="datos llegaron (abril a octubre)"><CountUp value={resumen.datosCaptados} /></Kpi>
            <Kpi label={`pasaron el filtro y entraron al CRM (${fmt(resumen.noPasaronFiltro)} no pasaron)`} tone="accent"><CountUp value={resumen.leadsCRM} /></Kpi>
            <Kpi label="de los datos pasa el filtro" tone="blue"><CountUp value={resumen.pctFiltro} decimals={1} suffix=" %" /></Kpi>
          </div>
          <Panel title="Datos que llegaron frente a los que pasaron el filtro al CRM, por mes">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mensual} margin={{ top: 28, right: 20, left: 0, bottom: 0 }} barGap={6}>
                <CartesianGrid stroke="#053629" vertical={false} />
                <XAxis dataKey="mes" {...axisTick} height={46} interval={0} tick={FiltroMesTick} />
                <YAxis {...axisTick} domain={[0, 550]} ticks={[0, 100, 200, 300, 400, 500]} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => fmt(Number(v))} />
                <Legend iconType="circle" verticalAlign="top" align="right" wrapperStyle={{ top: -4, fontSize: 16 }} />
                <Bar dataKey="datos" name="Datos que llegaron" fill="#475569" radius={[6, 6, 0, 0]} barSize={30} animationDuration={1200}>
                  <LabelList dataKey="datos" position="top" fill="#cbd5e1" fontSize={16} fontWeight={700} formatter={(v) => fmt(Number(v))} />
                </Bar>
                <Bar dataKey="crm" name="Pasaron al CRM" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={30} animationDuration={1400}>
                  <LabelList dataKey="crm" position="top" fill="#38bdf8" fontSize={16} fontWeight={800} formatter={(v) => fmt(Number(v))} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>Los asesores no pierden tiempo con datos que no van a estudiar: <b className="text-white">todo su esfuerzo va a los 1.357 leads</b> que sí tienen perfil.</Phrase>
      </Slide>
    ),

    // 6. Embudo
    () => {
      const max = embudo[0].valor;
      return (
        <Slide>
          <SlideHeader icon={<TrendingDown className="w-4 h-4" />} eyebrow="Embudo comercial"
            title={<><b className="font-semibold text-[#00df9a]">43 %</b> de los que pasan cupón terminan matriculados</>} />
          <motion.div variants={item} className="flex-1 min-h-0 flex flex-col justify-center gap-3">
            {embudo.map((e, i) => {
              const pct = (e.valor / max) * 100;
              const prev = i > 0 ? embudo[i - 1].valor : null;
              const isEnd = i >= 3;
              return (
                <div key={e.etapa} className="flex flex-col items-center">
                  {prev !== null && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.25 }}
                      className="text-base uppercase tracking-wider text-slate-300 mb-1 flex items-center gap-2">
                      ↓ <b className="text-xl md:text-2xl normal-case tracking-normal text-[#00df9a]">{fmt((e.valor / prev) * 100, 1)} %</b> de la etapa anterior
                    </motion.span>
                  )}
                  <motion.div
                    initial={{ width: '0%', opacity: 0 }}
                    animate={{ width: `${Math.max(pct, [0, 0, 38, 32, 28][i] ?? 28)}%`, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'h-14 rounded-xl flex items-center justify-between px-5 overflow-hidden whitespace-nowrap',
                      isEnd ? 'bg-gradient-to-r from-[#00a672] to-[#00df9a] text-[#02120e] shadow-lg shadow-[#00df9a]/20'
                        : 'bg-gradient-to-r from-sky-700 to-sky-500 text-white',
                    )}
                  >
                    <span className="text-base md:text-lg font-bold uppercase tracking-wide">{e.etapa}</span>
                    <span className="flex items-center gap-4 ml-4">
                      <span className={cn('text-lg md:text-xl font-bold tabular-nums rounded-lg px-2.5 py-0.5', isEnd ? 'bg-[#02120e]/15' : 'bg-white/15')}>
                        {fmt(pct, 1)} %
                      </span>
                      <span className="text-3xl font-bold tabular-nums"><CountUp value={e.valor} /></span>
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
          <Phrase>De los leads que pasan cupón, <b className="text-[#00df9a]">37 de 86 ya se matricularon</b>: el canal trae gente con intención real de estudiar.</Phrase>
        </Slide>
      );
    },

    // 7. Leads al CRM por universidad, mes a mes
    () => {
      // Misma base que la gráfica: los 1.357 leads que entraron al CRM de abril a octubre.
      const grupos = GRUPOS.map(g => ({
        name: g.name, value: totalGrupo(g.key),
        matriculas: matriculasPorUniversidad.filter(u => (g.unis as readonly string[]).includes(u.name)).reduce((a, u) => a + u.matriculas, 0),
      }));
      const totalCrm = grupos.reduce((a, g) => a + g.value, 0);
      return (
        <Slide>
          <SlideHeader icon={<Layers className="w-4 h-4" />} eyebrow="Mezcla del dato"
            title={<><b className="font-semibold text-sky-400">UNIR y FUNIR</b> ponen el volumen todos los meses</>} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5 flex-1 min-h-0">
            <Panel title={`Leads que entraron al CRM cada mes · total ${fmt(crmPorGrupoMes.reduce((a, m) => a + m.total, 0))}`}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={crmPorGrupoMes} margin={{ top: 28, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#053629" vertical={false} />
                  <XAxis dataKey="mes" {...axisTick} />
                  <YAxis {...axisTick} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => fmt(Number(v))} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 16 }} itemSorter={(it) => GRUPOS.findIndex(g => g.key === it.dataKey)} />
                  {GRUPOS.map((g, i) => (
                    <Bar key={g.key} dataKey={g.key} name={`${g.name}: ${fmt(totalGrupo(g.key))}`} stackId="u" fill={g.color}
                      barSize={56} animationDuration={1000 + i * 250} radius={i === GRUPOS.length - 1 ? [6, 6, 0, 0] : undefined}>
                      {i < 2 && (
                        <LabelList dataKey={g.key} position="center" fill={i === 0 ? '#fff' : '#02120e'} fontSize={16} fontWeight={800}
                          formatter={(v) => (Number(v) >= 12 ? fmt(Number(v)) : '')} />
                      )}
                    </Bar>
                  ))}
                  {/* Total del mes encima de cada barra (también cuando «Otros» es 0). */}
                  <Line dataKey="total" name="Total" stroke="none" dot={false} activeDot={false} legendType="none" isAnimationActive={false}>
                    <LabelList dataKey="total" position="top" offset={8} fill="#e2e8f0" fontSize={17} fontWeight={800} formatter={(v) => fmt(Number(v))} />
                  </Line>
                </ComposedChart>
              </ResponsiveContainer>
            </Panel>
            <Panel title={`Total por universidad · abril a octubre (${fmt(totalCrm)})`}>
              <div className="h-full flex flex-col">
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={grupos} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="92%"
                        paddingAngle={2} stroke="none" animationDuration={1400}>
                        {GRUPOS.map(g => <Cell key={g.key} fill={g.color} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmt(Number(v))} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="shrink-0 space-y-2.5 pt-3">
                  {grupos.map((g, i) => (
                    <div key={g.name}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 text-lg text-slate-200">
                          <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: GRUPOS[i].color }} />{g.name}
                        </span>
                        <span className="text-2xl font-bold text-white tabular-nums">
                          {fmt(g.value)} <span className="text-base font-semibold text-slate-400">· {fmt((g.value / totalCrm) * 100, 1)} %</span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 pl-6 text-base">
                        <span className="text-slate-400">{g.matriculas} {g.matriculas === 1 ? 'matrícula' : 'matrículas'}</span>
                        <span className={cn('font-bold tabular-nums', g.matriculas ? 'text-[#00df9a]' : 'text-slate-500')}>
                          {fmt((g.matriculas / g.value) * 100, 1)} % conversión
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>
          </div>
        </Slide>
      );
    },

    // 8. Universidades
    () => {
      return (
        <Slide>
          <SlideHeader icon={<Building className="w-4 h-4" />} eyebrow="Resultados por universidad"
            title={<>Las <b className="font-semibold text-[#00df9a]">37 matrículas</b> por universidad y por nivel</>} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 min-h-0">
            <Panel title="Matrículas por universidad">
              <div className="h-full flex flex-col justify-center gap-5">
                {matriculasPorUniversidad.map((u, i) => (
                  <div key={u.name}><AnimatedBar label={u.name} value={u.matriculas} max={28} display={String(u.matriculas)}
                    color={UNI_COLORS[u.name]} delay={0.2 + i * 0.12} /></div>
                ))}
              </div>
            </Panel>
            <Panel title="Matrículas por nivel">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={matriculasPorNivel} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%"
                    paddingAngle={3} stroke="none" animationDuration={1400}
                    label={({ x, y, value, textAnchor }) => <text x={Number(x)} y={Number(y)} textAnchor={textAnchor} dominantBaseline="central" fill="#fff" fontSize={26} fontWeight={800}>{value}</text>}>
                    <Cell fill="#00df9a" /><Cell fill="#0ea5e9" />
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </Panel>
          </div>
        </Slide>
      );
    },

    // 9. Programas
    () => (
      <Slide>
        <SlideHeader icon={<BookOpen className="w-4 h-4" />} eyebrow="Programas y áreas"
          title={<><b className="font-semibold text-[#00df9a]">Educación</b> es el motor: 21 de las 37 matrículas</>} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 min-h-0">
          <Panel title="Matrículas por área">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={matriculasPorArea} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={250} {...axisTick} fill="#fff" fontSize={25} fontWeight={600} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="value" name="Matrículas" radius={[0, 6, 6, 0]} barSize={36} animationDuration={1300}>
                  {matriculasPorArea.map((d, i) => <Cell key={d.name} fill={i === 0 ? ACCENT : '#0ea5e9'} />)}
                  <LabelList dataKey="value" position="right" fill="#fff" fontSize={26} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
          <Panel title="Programas más pedidos (leads)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programasMasPedidos} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={330} {...axisTick} fill="#fff" fontSize={23} fontWeight={600} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="value" name="Leads" fill="#f59e0b" radius={[0, 6, 6, 0]} barSize={36} animationDuration={1500}>
                  <LabelList dataKey="value" position="right" fill="#fff" fontSize={26} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>Las creatividades de Educación (inclusión, neuropsicología, psicopedagogía) son las que más venden: <b className="text-white">conviene reforzarlas</b> en la próxima convocatoria.</Phrase>
      </Slide>
    ),

    // 10. Asesores
    () => (
      <Slide>
        <SlideHeader icon={<Users className="w-4 h-4" />} eyebrow="Equipo comercial"
          title={<><b className="font-semibold text-[#00df9a]">Jineth</b> lidera con 19 de las 37 matrículas</>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 flex-1 min-h-0">
          <Panel title="Matrículas y conversión por asesor">
            <div className="h-full flex flex-col justify-around">
              <div className="grid grid-cols-[minmax(0,17rem)_1fr_6rem_5.5rem] gap-3 text-xs md:text-sm uppercase tracking-wider text-slate-400 font-bold pb-1">
                <span>Asesor</span><span>Matrículas</span><span className="text-right">Leads</span><span className="text-right">Conv.</span>
              </div>
              {asesores.map((a, i) => (
                <div key={a.name} className="grid grid-cols-[minmax(0,17rem)_1fr_6rem_5.5rem] items-center gap-3">
                  <span className="text-base md:text-lg text-slate-200 truncate" title={a.name}>{a.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-[#053629]/70 rounded-full overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ backgroundColor: i === 0 ? ACCENT : '#0ea5e9' }}
                        initial={{ width: 0 }} animate={{ width: `${(a.matriculas / maxAsesor) * 100}%` }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                    <span className="w-7 text-base md:text-lg font-bold text-white tabular-nums">{a.matriculas}</span>
                  </div>
                  <span className="text-base md:text-lg text-slate-300 text-right tabular-nums">{fmt(a.leads)}</span>
                  <span className={cn('text-base md:text-lg font-bold text-right tabular-nums', a.conversion >= 5 ? 'text-[#00df9a]' : 'text-slate-300')}>
                    {fmt(a.conversion, 1)} %
                  </span>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(0,17rem)_1fr_6rem_5.5rem] gap-3 border-t border-[#00df9a]/30 pt-2 text-base md:text-lg font-bold text-white">
                <span>Total</span><span>37</span><span className="text-right">1.252</span><span className="text-right">3,0 %</span>
              </div>
            </div>
          </Panel>
          <div className="flex flex-col gap-4 min-h-0">
          <Kpi label="del ingreso al CRM al pago de la reserva: así de rápido cierra el equipo un lead de Digital (mediana)" tone="accent" className="shrink-0">
            <CountUp value={resumen.diasCierre} suffix=" días" />
          </Kpi>
          <Panel title="Leads de Digital asignados" className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={asesores} dataKey="leads" nameKey="name" innerRadius="50%" outerRadius="85%" paddingAngle={1.5}
                  stroke="none" animationDuration={1400}>
                  {asesores.map((a, i) => (
                    <Cell key={a.name} fill={['#00df9a', '#0ea5e9', '#f59e0b', '#a855f7', '#f43f5e', '#14b8a6', '#f97316', '#64748b', '#334155'][i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${fmt(Number(v))} leads`} />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: 16 }} />
              </PieChart>
            </ResponsiveContainer>
          </Panel>
          </div>
        </div>
        <Phrase>El método de Jineth (<b className="text-[#00df9a]">5,3 % de conversión</b> sobre 361 leads, la mitad de las matrículas del canal) es el que conviene replicar.</Phrase>
      </Slide>
    ),

    // 11. Por qué Digital convierte menos (el lead llega más frío, pero el cierre funciona)
    () => {
      const canal = (n: string) => conversionPorCanal.find(c => c.name === n)!;
      const dig = canal('Digital'), pres = canal('Presenciales'), corp = canal('Corporativo'), ref = canal('Referido'), lista = canal('Lista Cerrada');
      const pctLabel = (v: unknown) => `${fmt(Number(v))}\u00a0%`;
      return (
        <Slide>
          <SlideHeader icon={<Thermometer className="w-4 h-4" />} eyebrow="Por qué Digital convierte menos"
            title={<>Digital cierra bien: el lead de Facebook <b className="font-semibold text-[#00df9a]">llega más frío</b></>} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5 flex-1 min-h-0">
            <Panel title="Por canal: % de leads que llegan a cupón y % de cupones que terminan en matrícula">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionPorCanal} margin={{ top: 40, right: 10, left: 10, bottom: 0 }} barCategoryGap="22%">
                  <XAxis dataKey="name" {...axisTick} interval={0}
                    tick={({ x, y, payload }) => (
                      <text x={Number(x)} y={Number(y)} dy={18} textAnchor="middle" fontSize={20}
                        fill={payload.value === 'Digital' ? ACCENT : '#e2e8f0'} fontWeight={payload.value === 'Digital' ? 800 : 600}>
                        {payload.value}
                      </text>
                    )} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => pctLabel(v)} />
                  <Legend verticalAlign="top" height={44} wrapperStyle={{ fontSize: 18, color: '#e2e8f0' }} itemSorter={(it) => (it.dataKey === 'pctCupon' ? 0 : 1)} />
                  <Bar dataKey="pctCupon" name="Llegan a cupón" fill="#0ea5e9" radius={[6, 6, 0, 0]} animationDuration={1300}>
                    <LabelList dataKey="pctCupon" position="top" fill="#fff" fontSize={20} fontWeight={700} formatter={pctLabel} />
                  </Bar>
                  <Bar dataKey="pctCierre" name="Del cupón a matrícula" fill={ACCENT} radius={[6, 6, 0, 0]} animationDuration={1500}>
                    <LabelList dataKey="pctCierre" position="top" fill="#fff" fontSize={20} fontWeight={700} formatter={pctLabel} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Panel>
            <div className="flex flex-col gap-4 min-h-0">
              <Kpi label={`de los leads de Digital llegan con interés alto (presenciales ${pres.pctAlto}\u00a0%, referidos ${ref.pctAlto}\u00a0%)`} className="flex-1 justify-center">
                <span className="text-6xl">{`${dig.pctAlto}\u00a0%`}</span>
              </Kpi>
              <Kpi label={`de los cupones de Digital terminan en matrícula: casi como los presenciales (${fmt(pres.pctCierre)}\u00a0%) y más que Corporativo (${fmt(corp.pctCierre)}\u00a0%)`} tone="accent" className="flex-1 justify-center">
                <span className="text-6xl">{pctLabel(dig.pctCierre)}</span>
              </Kpi>
              <Kpi label={`conversión de Digital frente a ${fmt(lista.matriculas / lista.leads * 100, 1)}\u00a0% de Lista Cerrada, el otro canal que llama a personas en frío`} tone="blue" className="flex-1 justify-center">
                <span className="text-6xl">{`${fmt(dig.matriculas / dig.leads * 100, 1)}\u00a0%`}</span>
              </Kpi>
            </div>
          </div>
          <Phrase>El reto no es cerrar mejor: es <b className="text-[#00df9a]">calentar el lead</b> antes de pasarlo al asesor, para que más leads de Digital lleguen a cupón.</Phrase>
        </Slide>
      );
    },

    // 12. Conclusiones
    () => (
      <Slide>
        <SlideHeader icon={<Lightbulb className="w-4 h-4" />} eyebrow="Conclusiones y recomendaciones"
          title={<>Digital es un canal <b className="font-semibold text-[#00df9a]">rentable y predecible</b></>} />
        <motion.p variants={item} className="text-xl md:text-2xl text-slate-300 max-w-5xl shrink-0">
          Con $1,1 M al mes trajo en promedio <b className="text-white">392 datos</b> y más de <b className="text-white">5 matrículas mensuales</b>, y cada matrícula vale <b className="text-[#00df9a]">61 veces</b> lo que costó en pauta.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 min-h-0 auto-rows-fr">
          {recomendaciones.map((r, i) => (
            <motion.div key={r.titulo} variants={item} whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden bg-[#032018] border border-[#053629] rounded-xl p-6 flex gap-5 items-start hover:border-[#00df9a]/40 transition-colors">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#00df9a]/15 border border-[#00df9a]/30 flex items-center justify-center text-xl font-bold text-[#00df9a]">{i + 1}</div>
              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">{r.titulo}</h3>
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed">{r.texto}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Slide>
    ),

    // 13. Gracias
    () => (
      <Slide className="items-center justify-center text-center relative overflow-hidden">
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-[#00df9a]/10 rounded-full blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.h1 variants={item}
          className="relative text-8xl md:text-[10rem] lg:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-[#00df9a] drop-shadow-[0_0_30px_rgba(0,223,154,0.3)] py-4 pr-8">
          Gracias
        </motion.h1>
        <motion.p variants={item} className="relative text-xl md:text-2xl text-[#00df9a]/80 font-light tracking-wide">
          Por su atención.
        </motion.p>
        <motion.div variants={item} className="relative mt-8 flex items-center gap-2 text-slate-400 bg-[#053629]/40 px-4 py-2 rounded-full border border-[#00df9a]/10">
          <Briefcase className="w-4 h-4 text-[#00df9a]" />
          <span className="text-base md:text-lg">Informe de Gerencia · Canal Digital · Otoño 2026</span>
        </motion.div>
      </Slide>
    ),
  ];

  const go = (n: number) => setCurrent(Math.max(0, Math.min(slides.length - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setCurrent(c => Math.min(slides.length - 1, c + 1));
      if (e.key === 'ArrowLeft') setCurrent(c => Math.max(0, c - 1));
      if (e.key === 'g' || e.key === 'G') setGuiaAbierta(v => !v);
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length, onBack]);

  // Sincroniza con la guía abierta en otra ventana (#guia): le avisa la diapositiva actual y
  // obedece si desde la guía se pasa a otra diapositiva.
  const canalGuia = useRef<BroadcastChannel | null>(null);
  const currentRef = useRef(current);
  currentRef.current = current;
  useEffect(() => {
    const bc = new BroadcastChannel(CANAL_GUIA);
    canalGuia.current = bc;
    bc.onmessage = (e: MessageEvent<MensajeGuia>) => {
      if (e.data?.tipo === 'diapositiva') setCurrent(Math.max(0, Math.min(slides.length - 1, e.data.n)));
      if (e.data?.tipo === 'pedir') bc.postMessage({ tipo: 'diapositiva', n: currentRef.current } satisfies MensajeGuia);
    };
    return () => { bc.close(); canalGuia.current = null; };
  }, [slides.length]);
  useEffect(() => {
    canalGuia.current?.postMessage({ tipo: 'diapositiva', n: current } satisfies MensajeGuia);
  }, [current]);
  const abrirGuiaEnVentana = () => {
    window.open(`${window.location.pathname}#guia/${current + 1}`, 'guia-gerencia', 'popup,width=1280,height=800');
  };

  const CurrentSlide = slides[current];

  return (
    <div className="h-screen w-full bg-[#02120e] text-slate-200 font-sans flex flex-col overflow-hidden selection:bg-[#00df9a]/30">
      <header className="shrink-0 border-b border-[#053629]/60 bg-[#02120e]/80 backdrop-blur-xl z-50 flex items-center justify-between px-8 py-5 gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <img src="/logo-unieduca.png" alt="Unieduca" className="h-9 w-auto" />
          <div className="h-8 border-l border-[#053629] ml-2"></div>
          <span className="text-sm font-bold tracking-widest text-slate-300 uppercase truncate">
            Gerencia Digital <span className="text-[#00df9a] ml-2 border-l border-[#084f3c] pl-3">Otoño 2026</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={`Ir a diapositiva ${i + 1}`}
              className={cn('h-1.5 rounded-full transition-all duration-300', current === i ? 'w-8 bg-[#00df9a]' : 'w-2 bg-[#053629] hover:bg-[#084f3c]')} />
          ))}
        </div>
        <button onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#053629] text-xs uppercase tracking-widest font-bold text-slate-300 hover:bg-[#053629]/50 hover:text-white transition-all shrink-0">
          <ArrowLeft className="w-4 h-4" /> Informe mensual
        </button>
      </header>

      <main className="flex-1 min-h-0 relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#032018]/40 via-[#02120e] to-[#02120e]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div className="absolute top-0 right-0 -mt-20 -mr-20 w-[28rem] h-[28rem] bg-[#00df9a]/5 rounded-full blur-[110px]"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[28rem] h-[28rem] bg-sky-500/5 rounded-full blur-[110px]"
            animate={{ scale: [1.1, 1, 1.1], opacity: [1, 0.6, 1] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
        <div className="h-full w-full px-8 py-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key={current} className="h-full"
              initial={{ opacity: 0, x: 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -30, filter: 'blur(6px)' }}
              transition={{ duration: 0.4 }}>
              <CurrentSlide />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Guía del presentador: tarjetas con la explicación sencilla de la diapositiva actual. */}
        <AnimatePresence>
          {guiaAbierta && (
            <motion.aside key="guia"
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.25 }}
              className="absolute bottom-4 right-8 z-30 w-[min(32rem,calc(100%-4rem))] max-h-[calc(100%-2rem)] overflow-y-auto
                rounded-2xl border border-[#00df9a]/40 bg-[#02120e]/95 backdrop-blur-xl shadow-2xl shadow-black/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm uppercase tracking-widest font-bold text-[#00df9a] flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" /> Cómo explicarla · diapositiva {current + 1}
                </p>
                <button onClick={() => setGuiaAbierta(false)} aria-label="Cerrar guía"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#053629]/60 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                {(guiaPorDiapositiva[current] ?? []).map((t, i) => (
                  <motion.div key={`${current}-${i}`} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                    className="rounded-xl bg-[#032018] border border-[#053629] px-4 py-3">
                    <p className="text-xs uppercase tracking-widest font-bold text-[#00df9a] mb-1">{t.titulo}</p>
                    <p className="text-base text-slate-100 leading-snug">{t.texto}</p>
                  </motion.div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </main>

      <footer className="shrink-0 border-t border-[#053629]/60 bg-[#02120e]/80 backdrop-blur-xl z-50 p-4 flex justify-between items-center px-8">
        <button onClick={() => go(current - 1)} disabled={current === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#053629] text-slate-300 font-medium hover:bg-[#053629]/50 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Anterior
        </button>
        <div className="flex items-center gap-4">
        <button onClick={() => setGuiaAbierta(v => !v)} title="Guía para explicar esta diapositiva (tecla G)"
          className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs uppercase tracking-widest font-bold transition-all',
            guiaAbierta ? 'bg-[#00df9a] text-[#02120e] border-[#00df9a]' : 'border-[#084f3c] text-[#00df9a] hover:bg-[#053629]/60')}>
          <MessageCircle className="w-3.5 h-3.5" /> Guía
        </button>
        <button onClick={abrirGuiaEnVentana} title="Abrir la guía a pantalla completa en otra ventana, para llevarla a otra pantalla"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#084f3c] text-[#00df9a] text-xs uppercase tracking-widest font-bold hover:bg-[#053629]/60 transition-all">
          <ExternalLink className="w-3.5 h-3.5" /> Guía en otra pantalla
        </button>
        <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">
          Diapositiva <span className="text-white">{current + 1}</span> / {slides.length} · <span className="font-mono normal-case tracking-normal text-slate-600">Confidencial — Uso Interno</span>
        </div>
        </div>
        <button onClick={() => go(current + 1)} disabled={current === slides.length - 1}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#00df9a] text-[#02120e] font-bold hover:bg-[#5cffd6] transition-all disabled:opacity-30 disabled:hover:bg-[#00df9a] disabled:cursor-not-allowed group shadow-lg shadow-[#00df9a]/10">
          Siguiente <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>
    </div>
  );
}
