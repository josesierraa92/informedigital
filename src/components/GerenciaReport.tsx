import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence, animate, type Variants } from 'motion/react';
import {
  ChevronLeft, ChevronRight, ArrowLeft, Briefcase, Wallet, CalendarRange, Filter,
  Building, BookOpen, Users, Timer, Rocket, Lightbulb, Target, TrendingDown, Layers, Trophy
} from 'lucide-react';
import {
  BarChart, Bar, ComposedChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LabelList, ReferenceLine, CartesianGrid
} from 'recharts';
import { cn } from '../utils';
import {
  resumen, mensual, crmPorUniversidadMes, embudo, leadsPorUniversidad,
  matriculasPorUniversidad, matriculasPorNivel, matriculasPorArea, programasMasPedidos,
  asesores, primavera, recomendaciones, ganadosPorCanal, digitalEnCanales, PAUTA_MENSUAL, PAUTA_TOTAL
} from '../gerenciaData';

// ---------- Estilo compartido ----------
const ACCENT = '#00df9a';
const UNI_COLORS: Record<string, string> = {
  UNIR: '#0ea5e9', FUNIR: '#00df9a', Asturias: '#f59e0b',
  'Summa University': '#a855f7', IEP: '#f43f5e', UNAC: '#64748b', Otras: '#64748b',
};
const STATUS_COLORS: Record<string, string> = {
  Perdido: '#ef4444', 'Valorando/Cupón': '#a855f7', Contactando: '#f97316',
  'Por contactar': '#3b82f6', Descartado: '#64748b', 'Siguiente Convocatoria': '#14b8a6', Ganado: '#10b981',
};
const tooltipStyle = { backgroundColor: '#02120e', border: '1px solid #084f3c', borderRadius: '8px', color: '#fff' };
const axisTick = { stroke: '#94a3b8', fontSize: 12, tickLine: false, axisLine: false } as const;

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
      <p className="text-xs uppercase tracking-[0.3em] text-[#00df9a] font-bold flex items-center gap-2">{icon}{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white leading-tight">{title}</h2>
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
      <p className="text-xs uppercase tracking-widest text-slate-400 font-medium leading-relaxed">{label}</p>
    </motion.div>
  );
}

function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <motion.div variants={item} className={cn('bg-[#032018]/80 border border-[#053629] rounded-xl p-5 flex flex-col min-h-0', className)}>
      {title && <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 shrink-0">{title}</h3>}
      <div className="flex-1 min-h-0 relative"><div className="absolute inset-0">{children}</div></div>
    </motion.div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <motion.p variants={item} className="text-[11px] text-slate-500 leading-relaxed shrink-0">{children}</motion.p>;
}

function Phrase({ children }: { children: ReactNode }) {
  return (
    <motion.p variants={item} className="text-lg text-slate-300 border-l-2 border-[#00df9a] pl-4 shrink-0">
      {children}
    </motion.p>
  );
}

// Barra horizontal animada (para rankings sin ejes).
function AnimatedBar({ label, value, max, display, color = ACCENT, delay = 0 }: {
  label: string; value: number; max: number; display: string; color?: string; delay?: number;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,11rem)_1fr_5.5rem] items-center gap-3">
      <span className="text-sm text-slate-300 truncate" title={label}>{label}</span>
      <div className="h-3 bg-[#053629]/70 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}55` }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.max((value / max) * 100, 1.5)}%` }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <span className="text-sm font-bold text-white text-right tabular-nums">{display}</span>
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
      <text x={x} y={y + 12} textAnchor="middle" fill="#94a3b8" fontSize={12}>{m.mes}</text>
      <text x={x} y={y + 30} textAnchor="middle" fill="#00df9a" fontSize={13} fontWeight={800}>{fmt(m.pctFiltro, 1)} %</text>
    </g>
  );
}

function MatriculaLabel(props: { x?: number | string; y?: number | string; value?: number | string }) {
  const x = Number(props.x), y = Number(props.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const text = `${props.value} matr.`;
  const w = text.length * 7.6 + 14;
  return (
    <g pointerEvents="none">
      <rect x={x - w / 2} y={y - 34} width={w} height={22} rx={11} fill="#00df9a" />
      <text x={x} y={y - 19} textAnchor="middle" fill="#02120e" fontSize={13} fontWeight={800}>{text}</text>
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

  const slides: (() => ReactNode)[] = [
    // 1. Portada
    () => (
      <Slide className="items-center justify-center text-center">
        <motion.div variants={item} className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#00a672] to-[#00df9a] flex items-center justify-center shadow-2xl shadow-[#00df9a]/30 rotate-3">
          <Briefcase className="text-[#02120e] w-12 h-12" />
        </motion.div>
        <motion.p variants={item} className="text-sm uppercase tracking-[0.4em] text-[#00df9a] font-bold">Unieduca · Comité de gerencia</motion.p>
        <motion.h1 variants={item} className="text-5xl md:text-7xl font-light tracking-tight text-white leading-tight max-w-5xl">
          Informe de Gerencia <br />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#00df9a] to-[#5cffd6]">Canal Digital · Otoño 2026</span>
        </motion.h1>
        <motion.p variants={item} className="text-lg text-slate-400 max-w-3xl">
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
              <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">{d.label}</p>
            </div>
          ))}
        </motion.div>
      </Slide>
    ),

    // 2. Resumen ejecutivo
    () => (
      <Slide>
        <SlideHeader icon={<Target className="w-4 h-4" />} eyebrow="Resumen ejecutivo"
          title={<>Con <b className="font-semibold text-[#00df9a]">$7,7 millones</b> de pauta, Digital trajo <b className="font-semibold text-[#00df9a]">38 matrículas</b> en Otoño 2026</>} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 flex-1 min-h-0 auto-rows-fr">
          <Kpi label="datos captados por la pauta*"><CountUp value={resumen.datosCaptados} /></Kpi>
          <Kpi label="leads que pasaron el filtro y entraron al CRM"><CountUp value={resumen.leadsCRM} /></Kpi>
          <Kpi label="matrículas ganadas" tone="accent"><CountUp value={resumen.matriculas} /></Kpi>
          <Kpi label="en valor de matrículas vendidas" tone="blue"><CountUp value={resumen.valorMatriculas / 1e6} prefix="$" suffix=" M" /></Kpi>
          <Kpi label="en matrículas por cada $1 de pauta" tone="blue"><CountUp value={resumen.retorno} suffix="×" /></Kpi>
          <Kpi label="de pauta por cada matrícula"><CountUp value={resumen.costoPorMatricula} prefix="$" /></Kpi>
        </div>
        <Note>Pauta: $1.100.000 al mes, de abril a octubre ($7.700.000). Matrículas: ganados de la convocatoria Otoño 2026, con su valor final. El valor de matrículas es lo que pagan los estudiantes a la universidad, no el ingreso de Unieduca. *Datos de abril a octubre. El CRM abrió el 18 de mayo con abril y mayo juntos, así que esa carga se repartió en partes iguales entre los dos meses; antes de julio incluye una estimación de «no pasaron filtro».</Note>
      </Slide>
    ),

    // 3. Inversión y costo
    () => (
      <Slide>
        <SlideHeader icon={<Wallet className="w-4 h-4" />} eyebrow="Inversión y costo"
          title={<>Cada dato costó <b className="font-semibold text-sky-400">$2.808</b> y cada matrícula <b className="font-semibold text-[#00df9a]">$202.632</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-5 flex-1 min-h-0">
          <div className="grid grid-cols-2 gap-4 auto-rows-fr">
            <Kpi label="presupuesto mensual de pauta"><CountUp value={PAUTA_MENSUAL / 1e6} decimals={1} prefix="$" suffix=" M" /></Kpi>
            <Kpi label="invertidos de abril a octubre"><CountUp value={PAUTA_TOTAL / 1e6} decimals={1} prefix="$" suffix=" M" /></Kpi>
            <Kpi label="costo por dato captado" tone="blue"><CountUp value={resumen.costoPorDato} prefix="$" /></Kpi>
            <Kpi label="costo por lead que entró al CRM" tone="blue"><CountUp value={resumen.costoPorLead} prefix="$" /></Kpi>
            <Kpi label="costo por matrícula ganada" tone="accent"><CountUp value={resumen.costoPorMatricula} prefix="$" /></Kpi>
            <Kpi label="valor promedio de una matrícula"><CountUp value={resumen.valorPromedioMatricula / 1e6} decimals={1} prefix="$" suffix=" M" /></Kpi>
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
                  <LabelList dataKey="costoLead" position="top" fill="#cbd5e1" fontSize={11} formatter={(v) => money(Number(v))} />
                </Bar>
                <Line dataKey="costoDato" name="Costo por dato" stroke="#38bdf8" strokeWidth={3} dot={{ r: 5, fill: '#38bdf8' }} animationDuration={1600} />
              </ComposedChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>El valor de <b className="text-white">una sola matrícula promedio</b> equivale a <b className="text-[#00df9a]">más de 11 meses</b> de pauta digital.</Phrase>
        <Note>Costo por dato, por lead y por matrícula: pauta de abril a octubre ($7,7 M) sobre 2.742 datos, 1.357 leads y 38 matrículas. Abril y mayo llevan la carga inicial del CRM repartida en partes iguales. La línea punteada es el costo por lead promedio.</Note>
      </Slide>
    ),

    // 4. Mes a mes
    () => (
      <Slide>
        <SlideHeader icon={<CalendarRange className="w-4 h-4" />} eyebrow="Mes a mes"
          title={<>Datos todos los meses y <b className="font-semibold text-[#00df9a]">matrículas en cada mes</b></>} />
        <Panel title="Datos captados (al CRM + no pasaron filtro) y matrículas por mes de cierre" className="flex-1 min-h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            {/* Barras en la mitad de abajo (eje izq. hasta 1.250) y línea de matrículas arriba
                (eje der. empieza en -12) para que no se crucen y las cifras se lean. */}
            <ComposedChart data={mensual} margin={{ top: 40, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#053629" vertical={false} />
              <XAxis dataKey="mes" {...axisTick} />
              <YAxis yAxisId="d" {...axisTick} domain={[0, 1250]} ticks={[0, 250, 500]} />
              <YAxis yAxisId="m" orientation="right" hide domain={[-12, 10]} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} formatter={(v) => fmt(Number(v))} />
              <Legend iconType="circle" />
              <Bar yAxisId="d" dataKey="crm" stackId="a" name="Al CRM" fill="#0ea5e9" barSize={46} animationDuration={1200} />
              <Bar yAxisId="d" dataKey="noFiltro" stackId="a" name="No pasaron filtro" fill="#475569" radius={[6, 6, 0, 0]} animationDuration={1200}>
                <LabelList dataKey="crm" position="top" fill="#38bdf8" fontSize={13} fontWeight={800} formatter={(v) => fmt(Number(v))} />
              </Bar>
              <Line yAxisId="m" dataKey="matriculas" name="Matrículas" stroke="#00df9a" strokeWidth={3}
                dot={{ r: 6, fill: '#00df9a', stroke: '#02120e', strokeWidth: 2 }} animationDuration={1800}>
                <LabelList dataKey="matriculas" content={MatriculaLabel} />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </Panel>
        <motion.div variants={item} className="overflow-hidden rounded-xl border border-[#053629] shrink-0">
          <table className="w-full text-[13px]">
            <thead className="bg-[#032018] text-[11px] uppercase tracking-widest text-slate-400">
              <tr>{['Mes', 'Datos', 'Al CRM', 'No pasaron', '% pasó filtro', 'Matrículas', 'Costo / dato', 'Costo / lead'].map(h => <th key={h} className="px-3 py-1.5 text-right first:text-left font-bold">{h}</th>)}</tr>
            </thead>
            <tbody className="tabular-nums">
              {mensual.map(m => (
                <tr key={m.mes} className="border-t border-[#053629]/60 hover:bg-[#053629]/30">
                  <td className="px-3 py-1 text-left text-slate-200">{m.mes}</td>
                  <td className="px-3 py-1 text-right">{fmt(m.datos)}</td>
                  <td className="px-3 py-1 text-right">{fmt(m.crm)}</td>
                  <td className="px-3 py-1 text-right">{fmt(m.noFiltro)}</td>
                  <td className="px-3 py-1 text-right">{fmt(m.pctFiltro, 1)} %</td>
                  <td className="px-3 py-1 text-right font-bold text-[#00df9a]">{m.matriculas}</td>
                  <td className="px-3 py-1 text-right">{m.costoDato ? money(m.costoDato) : '—'}</td>
                  <td className="px-3 py-1 text-right">{m.costoLead ? money(m.costoLead) : '—'}</td>
                </tr>
              ))}
              <tr className="border-t border-[#00df9a]/40 bg-[#00df9a]/5 font-bold text-white">
                <td className="px-3 py-1">Total</td><td className="px-3 py-1 text-right">2.742</td><td className="px-3 py-1 text-right">1.357</td>
                <td className="px-3 py-1 text-right">1.385</td><td className="px-3 py-1 text-right">49,5 %</td><td className="px-3 py-1 text-right text-[#00df9a]">38</td>
                <td className="px-3 py-1 text-right">{money(resumen.costoPorDato)}</td><td className="px-3 py-1 text-right">{money(resumen.costoPorLead)}</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
        <Note>Cifra sobre cada barra: leads que pasaron el filtro al CRM. Matrículas por mes de cierre. El CRM abrió el 18 de mayo con los datos de abril y mayo juntos: se repartieron en partes iguales entre los dos meses. «No pasaron» de abril a junio, estimado con la tasa de filtro de julio a noviembre.</Note>
      </Slide>
    ),

    // 5. Leads al CRM por universidad, mes a mes
    () => (
      <Slide>
        <SlideHeader icon={<Layers className="w-4 h-4" />} eyebrow="Mezcla del dato"
          title={<>UNIR pone el volumen todos los meses; <b className="font-semibold text-amber-400">Asturias</b> repunta en septiembre y octubre</>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5 flex-1 min-h-0">
          <Panel title="Leads que entraron al CRM por universidad">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crmPorUniversidadMes} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#053629" vertical={false} />
                <XAxis dataKey="mes" {...axisTick} />
                <YAxis {...axisTick} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Legend iconType="circle" />
                {(['UNIR', 'FUNIR', 'Asturias', 'Otras'] as const).map((k, i, arr) => (
                  <Bar key={k} dataKey={k} stackId="u" fill={UNI_COLORS[k]} barSize={52} animationDuration={1000 + i * 250}
                    radius={i === arr.length - 1 ? [6, 6, 0, 0] : undefined} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Panel>
          <Panel title="Total de leads de Digital · Otoño 2026 (1.252)">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={leadsPorUniversidad} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%"
                  paddingAngle={2} stroke="none" animationDuration={1400}>
                  {leadsPorUniversidad.map(d => <Cell key={d.name} fill={UNI_COLORS[d.name] ?? '#64748b'} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmt(Number(v))} />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Note>Izquierda: leads de Digital que entraron al CRM cada mes, abril a octubre (todas las convocatorias, 1.357; abril y mayo, carga inicial repartida). «Otras»: Summa University, IEP y UNAC. Derecha: leads de Digital con convocatoria Otoño 2026 en el CRM, por universidad.</Note>
      </Slide>
    ),

    // 6. Filtro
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
                <Legend iconType="circle" verticalAlign="top" align="right" wrapperStyle={{ top: -4, fontSize: 13 }} />
                <Bar dataKey="datos" name="Datos que llegaron" fill="#475569" radius={[6, 6, 0, 0]} barSize={30} animationDuration={1200}>
                  <LabelList dataKey="datos" position="top" fill="#cbd5e1" fontSize={12} fontWeight={700} formatter={(v) => fmt(Number(v))} />
                </Bar>
                <Bar dataKey="crm" name="Pasaron al CRM" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={30} animationDuration={1400}>
                  <LabelList dataKey="crm" position="top" fill="#38bdf8" fontSize={12} fontWeight={800} formatter={(v) => fmt(Number(v))} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>Los asesores no pierden tiempo con datos que no van a estudiar: <b className="text-white">todo su esfuerzo va a los 1.357 leads</b> que sí tienen perfil.</Phrase>
        <Note>«No pasaron filtro»: datos registrados en el Calendario de canal digital que no entran al CRM. Debajo de cada mes, el % que pasó el filtro. Abril a junio, «no pasaron» estimado con la tasa de julio a noviembre; abril y mayo, carga inicial repartida. Los datos que no pasan el filtro igual cuestan pauta.</Note>
      </Slide>
    ),

    // 7. Universidades
    () => {
      return (
        <Slide>
          <SlideHeader icon={<Building className="w-4 h-4" />} eyebrow="Resultados por universidad"
            title={<>Las <b className="font-semibold text-[#00df9a]">38 matrículas</b> por universidad y por nivel</>} />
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
                    label={({ value }) => String(value)}>
                    <Cell fill="#00df9a" /><Cell fill="#0ea5e9" />
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </Panel>
          </div>
          <Note>Matrículas (ganados) de Digital en la convocatoria Otoño 2026.</Note>
        </Slide>
      );
    },

    // 8. Canales de ingreso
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
                  <YAxis type="category" dataKey="name" width={180} {...axisTick} interval={0}
                    tick={({ x, y, payload }) => (
                      <text x={Number(x) - 6} y={Number(y)} dy={4} textAnchor="end" fontSize={13}
                        fill={payload.value === 'Digital' ? ACCENT : '#94a3b8'} fontWeight={payload.value === 'Digital' ? 800 : 400}>
                        {payload.value}
                      </text>
                    )} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                  <Bar dataKey="value" name="Matrículas" radius={[0, 6, 6, 0]} animationDuration={1300}>
                    {ganadosPorCanal.map(c => (
                      <Cell key={c.name} fill={c.name === 'Digital' ? ACCENT : '#334155'} />
                    ))}
                    <LabelList dataKey="value" position="right" fill="#e2e8f0" fontSize={13} fontWeight={700} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Panel>
            <div className="grid grid-cols-2 grid-rows-2 gap-4">
              <Kpi label={`en matrículas entre ${d.canales} canales (${d.ganados} matrículas)`} tone="accent">
                <CountUp value={d.puesto} suffix=".º" />
              </Kpi>
              <Kpi label={`valor matriculado: ${d.puestoValor}.º de ${d.canales} canales`} tone="blue">
                <CountUp value={d.valorMatriculado / 1e6} prefix="$" suffix=" M" />
              </Kpi>
              <Kpi label={`por matrícula, sobre el promedio de todos los canales ($${fmt(d.ticketPromedioCanales / 1e6, 1)} M)`}>
                <CountUp value={d.ticket / 1e6} decimals={1} prefix="$" suffix=" M" />
              </Kpi>
              <Kpi label={`de sus matrículas son maestrías, frente al ${d.pctMaestriasTotal} % de todos los canales`} tone="accent">
                <CountUp value={d.pctMaestrias} suffix=" %" />
              </Kpi>
            </div>
          </div>
          <Phrase>Con <b className="text-white">${fmt(PAUTA_TOTAL / 1e6, 1)} M de pauta</b>, Digital matriculó <b className="text-[#00df9a]">${fmt(d.valorMatriculado / 1e6)} M</b> en programas, más que Lista Cerrada, la otra fuente masiva de datos ({d.listaCerrada.ganados} matrículas, ${d.listaCerrada.valorM} M).</Phrase>
          <Note>Matrículas (Ganado) de la convocatoria Otoño 2026 en todo el CRM, por canal de ingreso; export del 17 de diciembre de 2026. Valor matriculado: suma del valor final de cada matrícula. Digital: las 38 matrículas del informe (37 con canal Digital en el CRM, más una de Asturias con reserva pagada en octubre que hoy figura como Descartado).</Note>
        </Slide>
      );
    },

    // 9. Programas
    () => (
      <Slide>
        <SlideHeader icon={<BookOpen className="w-4 h-4" />} eyebrow="Programas y áreas"
          title={<><b className="font-semibold text-[#00df9a]">Educación</b> es el motor: 21 de las 38 matrículas</>} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1 min-h-0">
          <Panel title="Matrículas por área">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={matriculasPorArea} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={130} {...axisTick} fontSize={13} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="value" name="Matrículas" radius={[0, 6, 6, 0]} barSize={26} animationDuration={1300}>
                  {matriculasPorArea.map((d, i) => <Cell key={d.name} fill={i === 0 ? ACCENT : '#0ea5e9'} />)}
                  <LabelList dataKey="value" position="right" fill="#fff" fontSize={13} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
          <Panel title="Programas más pedidos (leads)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programasMasPedidos} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={190} {...axisTick} fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="value" name="Leads" fill="#f59e0b" radius={[0, 6, 6, 0]} barSize={26} animationDuration={1500}>
                  <LabelList dataKey="value" position="right" fill="#fff" fontSize={13} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>Las creatividades de Educación (inclusión, neuropsicología, psicopedagogía) son las que más venden: <b className="text-white">conviene reforzarlas</b> en la próxima convocatoria.</Phrase>
        <Note>Programas más pedidos: leads de Digital de Otoño 2026 con título de interés definido. Matrículas por área: facultad del programa ganado.</Note>
      </Slide>
    ),

    // 10. Asesores
    () => (
      <Slide>
        <SlideHeader icon={<Users className="w-4 h-4" />} eyebrow="Equipo comercial"
          title={<><b className="font-semibold text-[#00df9a]">Jineth</b> lidera con 19 de las 38 matrículas</>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 flex-1 min-h-0">
          <Panel title="Matrículas y conversión por asesor">
            <div className="h-full flex flex-col justify-around">
              <div className="grid grid-cols-[minmax(0,11rem)_1fr_5.5rem_4.5rem] gap-3 text-[10px] uppercase tracking-widest text-slate-500 font-bold pb-1">
                <span>Asesor</span><span>Matrículas</span><span className="text-right">Leads</span><span className="text-right">Conv.</span>
              </div>
              {asesores.map((a, i) => (
                <div key={a.name} className="grid grid-cols-[minmax(0,11rem)_1fr_5.5rem_4.5rem] items-center gap-3">
                  <span className="text-sm text-slate-300 truncate" title={a.name}>{a.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-[#053629]/70 rounded-full overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ backgroundColor: i === 0 ? ACCENT : '#0ea5e9' }}
                        initial={{ width: 0 }} animate={{ width: `${(a.matriculas / maxAsesor) * 100}%` }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                    <span className="w-6 text-sm font-bold text-white tabular-nums">{a.matriculas}</span>
                  </div>
                  <span className="text-sm text-slate-400 text-right tabular-nums">{fmt(a.leads)}</span>
                  <span className={cn('text-sm font-bold text-right tabular-nums', a.conversion >= 5 ? 'text-[#00df9a]' : 'text-slate-300')}>
                    {fmt(a.conversion, 1)} %
                  </span>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(0,11rem)_1fr_5.5rem_4.5rem] gap-3 border-t border-[#00df9a]/30 pt-2 text-sm font-bold text-white">
                <span>Total</span><span>38</span><span className="text-right">1.252</span><span className="text-right">3,0 %</span>
              </div>
            </div>
          </Panel>
          <Panel title="Leads de Digital asignados">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={asesores} dataKey="leads" nameKey="name" innerRadius="50%" outerRadius="85%" paddingAngle={1.5}
                  stroke="none" animationDuration={1400}>
                  {asesores.map((a, i) => (
                    <Cell key={a.name} fill={['#00df9a', '#0ea5e9', '#f59e0b', '#a855f7', '#f43f5e', '#14b8a6', '#f97316', '#64748b', '#334155'][i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${fmt(Number(v))} leads`} />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Phrase>El método de Jineth (<b className="text-[#00df9a]">5,3 % de conversión</b> sobre 361 leads, la mitad de las matrículas del canal) es el que conviene replicar.</Phrase>
        <Note>Leads de Digital de la convocatoria Otoño 2026, por asesor asignado. Matrículas: esos leads en estado Ganado. «Otros»: Karen, Stefani y Daniel.</Note>
      </Slide>
    ),

    // 11. Velocidad
    () => (
      <Slide>
        <SlideHeader icon={<Timer className="w-4 h-4" />} eyebrow="Velocidad de cierre"
          title={<>Un lead de Digital se cierra en <b className="font-semibold text-[#00df9a]">12 días</b></>} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 min-h-0 auto-rows-fr">
          <Kpi label="del ingreso al CRM al pago de la reserva (mediana)" tone="accent" className="justify-center">
            <span className="text-6xl md:text-7xl"><CountUp value={resumen.diasCierre} suffix=" días" /></span>
          </Kpi>
          <Kpi label="valor promedio de cada matrícula" tone="blue" className="justify-center">
            <span className="text-6xl md:text-7xl"><CountUp value={resumen.valorPromedioMatricula / 1e6} decimals={1} prefix="$" suffix=" M" /></span>
          </Kpi>
        </div>
        <Note>Mediana sobre los 30 ganados con fecha de pago de reserva posterior a su ingreso al CRM. Valor promedio: los 38 ganados.</Note>
      </Slide>
    ),

    // 12. Embudo
    () => {
      const max = embudo[0].valor;
      return (
        <Slide>
          <SlideHeader icon={<TrendingDown className="w-4 h-4" />} eyebrow="Embudo comercial"
            title={<><b className="font-semibold text-[#00df9a]">44 %</b> de los que pasan cupón terminan matriculados</>} />
          <motion.div variants={item} className="flex-1 min-h-0 flex flex-col justify-center gap-3">
            {embudo.map((e, i) => {
              const pct = (e.valor / max) * 100;
              const prev = i > 0 ? embudo[i - 1].valor : null;
              const isEnd = i >= 3;
              return (
                <div key={e.etapa} className="flex flex-col items-center">
                  {prev !== null && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.25 }}
                      className="text-[11px] uppercase tracking-widest text-slate-500 mb-1">
                      ↓ {fmt((e.valor / prev) * 100, 1)} % de la etapa anterior
                    </motion.span>
                  )}
                  <motion.div
                    initial={{ width: '0%', opacity: 0 }}
                    animate={{ width: `${Math.max(pct, 14)}%`, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'h-14 rounded-xl flex items-center justify-between px-5 overflow-hidden whitespace-nowrap',
                      isEnd ? 'bg-gradient-to-r from-[#00a672] to-[#00df9a] text-[#02120e] shadow-lg shadow-[#00df9a]/20'
                        : 'bg-gradient-to-r from-sky-700 to-sky-500 text-white',
                    )}
                  >
                    <span className="text-sm font-bold uppercase tracking-wider">{e.etapa}</span>
                    <span className="text-2xl font-bold tabular-nums ml-4"><CountUp value={e.valor} /></span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
          <Phrase>De los leads que pasan cupón, <b className="text-[#00df9a]">38 de 86 ya se matricularon</b>: el canal trae gente con intención real de estudiar.</Phrase>
          <Note>Datos y CRM: abril a octubre. Cotización, pasa cupón y matrículas: marcas registradas en el CRM sobre los 1.252 leads de Digital de la convocatoria Otoño 2026.</Note>
        </Slide>
      );
    },

    // 13. Lo que viene
    () => (
      <Slide>
        <SlideHeader icon={<Rocket className="w-4 h-4" />} eyebrow="Lo que viene"
          title={<>Primavera 2027 ya arranca con <b className="font-semibold text-sky-400">244 leads</b> y <b className="font-semibold text-[#00df9a]">{primavera.ganados} matrículas</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-5 flex-1 min-h-0">
          <div className="grid grid-rows-3 gap-4">
            <Kpi label="leads de Primavera 2027 en Valorando / Cupón" tone="accent"><CountUp value={primavera.valorando} /></Kpi>
            <Kpi label="leads de Digital ya inscritos para Primavera 2027" tone="blue"><CountUp value={primavera.leads} /></Kpi>
            <Kpi label="leads de Otoño 2026 guardados para la siguiente convocatoria"><CountUp value={primavera.guardadosOtono} /></Kpi>
          </div>
          <Panel title="Estado de los leads de Primavera 2027 en el CRM">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={primavera.estados} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={170} {...axisTick} fontSize={13} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="value" name="Leads" radius={[0, 6, 6, 0]} barSize={24} animationDuration={1300}>
                  {primavera.estados.map(s => <Cell key={s.name} fill={STATUS_COLORS[s.name] ?? '#64748b'} />)}
                  <LabelList dataKey="value" position="right" fill="#fff" fontSize={13} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>
        <Note>Matrículas (Ganado) al 17 de diciembre de 2026: 4 en noviembre y 3 en diciembre. Resto de estados y total de leads, corte del 7 de diciembre de 2026.</Note>
      </Slide>
    ),

    // 14. Conclusiones
    () => (
      <Slide>
        <SlideHeader icon={<Lightbulb className="w-4 h-4" />} eyebrow="Conclusiones y recomendaciones"
          title={<>Digital es un canal <b className="font-semibold text-[#00df9a]">rentable y predecible</b></>} />
        <motion.p variants={item} className="text-lg text-slate-400 max-w-4xl shrink-0">
          Con $1,1 M al mes trajo en promedio <b className="text-white">392 datos</b> y más de <b className="text-white">5 matrículas mensuales</b>, y cada matrícula vale <b className="text-[#00df9a]">62 veces</b> lo que costó.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 min-h-0 auto-rows-fr">
          {recomendaciones.map((r, i) => (
            <motion.div key={r.titulo} variants={item} whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden bg-[#032018] border border-[#053629] rounded-xl p-6 flex gap-5 items-start hover:border-[#00df9a]/40 transition-colors">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#00df9a]/15 border border-[#00df9a]/30 flex items-center justify-center text-xl font-bold text-[#00df9a]">{i + 1}</div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">{r.titulo}</h3>
                <p className="text-slate-400 leading-relaxed">{r.texto}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <Note>Convocatoria Otoño 2026. Promedios sobre los 7 meses de pauta, de abril a octubre.</Note>
      </Slide>
    ),

    // 15. Gracias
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
          <span className="text-sm">Informe de Gerencia · Canal Digital · Otoño 2026</span>
        </motion.div>
      </Slide>
    ),
  ];

  const go = (n: number) => setCurrent(Math.max(0, Math.min(slides.length - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setCurrent(c => Math.min(slides.length - 1, c + 1));
      if (e.key === 'ArrowLeft') setCurrent(c => Math.max(0, c - 1));
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length, onBack]);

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
      </main>

      <footer className="shrink-0 border-t border-[#053629]/60 bg-[#02120e]/80 backdrop-blur-xl z-50 p-4 flex justify-between items-center px-8">
        <button onClick={() => go(current - 1)} disabled={current === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#053629] text-slate-300 font-medium hover:bg-[#053629]/50 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Anterior
        </button>
        <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">
          Diapositiva <span className="text-white">{current + 1}</span> / {slides.length} · <span className="font-mono normal-case tracking-normal text-slate-600">Confidencial — Uso Interno</span>
        </div>
        <button onClick={() => go(current + 1)} disabled={current === slides.length - 1}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#00df9a] text-[#02120e] font-bold hover:bg-[#5cffd6] transition-all disabled:opacity-30 disabled:hover:bg-[#00df9a] disabled:cursor-not-allowed group shadow-lg shadow-[#00df9a]/10">
          Siguiente <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>
    </div>
  );
}
