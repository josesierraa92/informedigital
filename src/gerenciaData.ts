// Datos del Informe de Gerencia · Canal Digital, convocatoria Otoño 2026.
// Son cifras agregadas y fijas (no se derivan de rawData): vienen del informe de
// gerencia en Slides (corte 7 dic 2026), de "datos_canal_digital_2026.csv" y del
// export completo del CRM ("todo digital.csv"). Aquí no hay datos personales.

export const PAUTA_MENSUAL = 1_100_000;
export const PAUTA_TOTAL = 7_700_000; // abril a octubre

export const resumen = {
  datosCaptados: 2742, // mayo-octubre, incluye estimado de «no pasaron filtro» en mayo y junio
  leadsCRM: 1357,
  noPasaronFiltro: 1385,
  leadsConvocatoria: 1252, // leads de Digital con convocatoria Otoño 2026 en el CRM
  matriculas: 38,
  valorMatriculas: 476_000_000,
  retorno: 62, // veces el valor de matrículas sobre la pauta
  costoPorDato: 2407,
  costoPorLead: 4864,
  costoPorMatricula: 202_632,
  valorPromedioMatricula: 12_500_000,
  pctFiltro: 49.5,
  mejorFiltro: 56.5,
  cotizaciones: 506,
  pasaCupon: 86,
  diasCierre: 12,
  becaPromedio: 52,
  reservasPagadas: 13_983_500,
};

// Mes a mes. estimado = «no pasaron filtro» estimado (antes de julio no se registraba).
export const mensual = [
  { mes: 'Abril', datos: 0, crm: 0, noFiltro: 0, pctFiltro: null as number | null, matriculas: 6, estimado: false, sinRegistro: true },
  { mes: 'Mayo', datos: 864, crm: 419, noFiltro: 445, pctFiltro: 48.5, matriculas: 3, estimado: true, sinRegistro: false },
  { mes: 'Junio', datos: 381, crm: 185, noFiltro: 196, pctFiltro: 48.6, matriculas: 4, estimado: true, sinRegistro: false },
  { mes: 'Julio', datos: 484, crm: 228, noFiltro: 256, pctFiltro: 47.1, matriculas: 9, estimado: false, sinRegistro: false },
  { mes: 'Agosto', datos: 277, crm: 137, noFiltro: 140, pctFiltro: 49.5, matriculas: 3, estimado: false, sinRegistro: false },
  { mes: 'Septiembre', datos: 338, crm: 191, noFiltro: 147, pctFiltro: 56.5, matriculas: 6, estimado: false, sinRegistro: false },
  { mes: 'Octubre', datos: 398, crm: 197, noFiltro: 201, pctFiltro: 49.5, matriculas: 7, estimado: false, sinRegistro: false },
].map(m => ({
  ...m,
  costoDato: m.datos ? Math.round(PAUTA_MENSUAL / m.datos) : null,
  costoLead: m.crm ? Math.round(PAUTA_MENSUAL / m.crm) : null,
}));

// Leads que entraron al CRM por universidad, mes a mes (datos_canal_digital_2026.csv).
export const crmPorUniversidadMes = [
  { mes: 'Mayo', UNIR: 300, FUNIR: 38, Asturias: 68, Otras: 13 },
  { mes: 'Junio', UNIR: 152, FUNIR: 28, Asturias: 4, Otras: 1 },
  { mes: 'Julio', UNIR: 210, FUNIR: 1, Asturias: 16, Otras: 1 },
  { mes: 'Agosto', UNIR: 122, FUNIR: 5, Asturias: 7, Otras: 3 },
  { mes: 'Septiembre', UNIR: 139, FUNIR: 9, Asturias: 43, Otras: 0 },
  { mes: 'Octubre', UNIR: 157, FUNIR: 6, Asturias: 31, Otras: 3 },
];

export const embudo = [
  { etapa: 'Datos captados', valor: 2742 },
  { etapa: 'Pasaron el filtro (CRM)', valor: 1357 },
  { etapa: 'Recibieron cotización', valor: 506 },
  { etapa: 'Pasaron cupón', valor: 86 },
  { etapa: 'Matrículas', valor: 38 },
];

export const leadsPorUniversidad = [
  { name: 'UNIR', value: 1008 },
  { name: 'Asturias', value: 162 },
  { name: 'FUNIR', value: 62 },
  { name: 'Summa University', value: 7 },
  { name: 'IEP', value: 7 },
  { name: 'UNAC', value: 6 },
];

export const matriculasPorUniversidad = [
  { name: 'UNIR', matriculas: 28, conversion: 2.8 },
  { name: 'FUNIR', matriculas: 7, conversion: 11.3 },
  { name: 'Asturias', matriculas: 2, conversion: 1.2 },
  { name: 'Summa University', matriculas: 1, conversion: 14.3 },
];

export const matriculasPorNivel = [
  { name: 'Maestrías', value: 29 },
  { name: 'Especializaciones', value: 9 },
];

export const matriculasPorArea = [
  { name: 'Educación', value: 21 },
  { name: 'Derecho', value: 5 },
  { name: 'Adm. de la Salud', value: 5 },
  { name: 'Económicas y Adm.', value: 3 },
  { name: 'MBA', value: 2 },
  { name: 'Ingeniería', value: 2 },
];

export const programasMasPedidos = [
  { name: 'Educación Inclusiva', value: 14 },
  { name: 'Neuropsicología y Ed.', value: 11 },
  { name: 'Psicopedagogía', value: 10 },
  { name: 'Gestión Pública', value: 10 },
  { name: 'Esp. Seguridad y Salud en el Trabajo', value: 7 },
];

export const asesores = [
  { name: 'Jineth Janeth Sarmiento', leads: 361, matriculas: 19 },
  { name: 'Yeisi Gallego', leads: 258, matriculas: 7 },
  { name: 'Camilo Loaiza', leads: 153, matriculas: 4 },
  { name: 'Nathaly Rojas Barreiro', leads: 198, matriculas: 3 },
  { name: 'Yesica Marcela Giraldo', leads: 20, matriculas: 2 },
  { name: 'Sofia Aricapa Ladino', leads: 87, matriculas: 2 },
  { name: 'Hilaryn Ruiz López', leads: 33, matriculas: 1 },
  { name: 'Jose Sierra', leads: 119, matriculas: 0 },
  { name: 'Otros (Karen, Stefani, Daniel)', leads: 23, matriculas: 0 },
].map(a => ({ ...a, conversion: a.leads ? (a.matriculas / a.leads) * 100 : 0 }));

// Lo que viene: Primavera 2027 (CRM al 7 dic 2026).
export const primavera = {
  leads: 244,
  valorando: 48,
  ganados: 4,
  guardadosOtono: 78, // leads de Otoño 2026 en «Siguiente convocatoria»
  estados: [
    { name: 'Perdido', value: 142 },
    { name: 'Valorando/Cupón', value: 48 },
    { name: 'Contactando', value: 19 },
    { name: 'Por contactar', value: 16 },
    { name: 'Descartado', value: 8 },
    { name: 'Siguiente Convocatoria', value: 7 },
    { name: 'Ganado', value: 4 },
  ],
};

export const recomendaciones = [
  { titulo: 'Sostener la pauta', texto: 'Mantener los $1,1 M mensuales: el flujo de datos es estable y cada matrícula cuesta una fracción de su valor.' },
  { titulo: 'Más peso a FUNIR y Educación', texto: 'FUNIR convierte el 11,3 % de sus leads y Educación aporta 21 de las 38 matrículas.' },
  { titulo: 'Replicar el método de Jineth', texto: 'Su 5,3 % de conversión sobre 361 leads es el estándar a llevar a todo el equipo.' },
  { titulo: 'Contactar antes de 24 horas', texto: 'El CRM ya muestra cuántos datos de Digital llevan más de 24 horas sin contactar, para no perder ninguno.' },
];
