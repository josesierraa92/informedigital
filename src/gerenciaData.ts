// Datos del Informe de Gerencia · Canal Digital, convocatoria Otoño 2026.
// Son cifras agregadas y fijas (no se derivan de rawData): vienen del informe de
// gerencia en Slides (corte 7 dic 2026), de "datos_canal_digital_2026.csv" y del
// export completo del CRM ("todo digital.csv"). Aquí no hay datos personales.

export const PAUTA_MENSUAL = 1_100_000;
export const PAUTA_TOTAL = 7_700_000; // abril a octubre

export const resumen = {
  datosCaptados: 2742, // abril-octubre (abril y mayo repartidos), incluye estimado de «no pasaron filtro» antes de julio
  leadsCRM: 1357,
  noPasaronFiltro: 1385,
  leadsConvocatoria: 1252, // leads de Digital con convocatoria Otoño 2026 en el CRM
  matriculas: 38,
  valorMatriculas: 476_000_000,
  retorno: 62, // veces el valor de matrículas sobre la pauta
  costoPorDato: 2808, // $7,7 M / 2.742 datos
  costoPorLead: 5674, // $7,7 M / 1.357 leads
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
// repartido = el CRM abrió el 18 de mayo con la carga de abril y mayo juntas: ese total
// (864 datos, 419 al CRM, 445 no pasaron) se reparte en partes iguales entre los dos meses.
export const mensual = [
  { mes: 'Abril', datos: 432, crm: 210, noFiltro: 222, pctFiltro: 48.6, matriculas: 6, estimado: true, repartido: true },
  { mes: 'Mayo', datos: 432, crm: 209, noFiltro: 223, pctFiltro: 48.4, matriculas: 3, estimado: true, repartido: true },
  { mes: 'Junio', datos: 381, crm: 185, noFiltro: 196, pctFiltro: 48.6, matriculas: 4, estimado: true, repartido: false },
  { mes: 'Julio', datos: 484, crm: 228, noFiltro: 256, pctFiltro: 47.1, matriculas: 9, estimado: false, repartido: false },
  { mes: 'Agosto', datos: 277, crm: 137, noFiltro: 140, pctFiltro: 49.5, matriculas: 3, estimado: false, repartido: false },
  { mes: 'Septiembre', datos: 338, crm: 191, noFiltro: 147, pctFiltro: 56.5, matriculas: 6, estimado: false, repartido: false },
  { mes: 'Octubre', datos: 398, crm: 197, noFiltro: 201, pctFiltro: 49.5, matriculas: 7, estimado: false, repartido: false },
].map(m => ({
  ...m,
  costoDato: m.datos ? Math.round(PAUTA_MENSUAL / m.datos) : null,
  costoLead: m.crm ? Math.round(PAUTA_MENSUAL / m.crm) : null,
}));

// Leads que entraron al CRM por universidad, mes a mes (datos_canal_digital_2026.csv).
export const crmPorUniversidadMes = [
  { mes: 'Abril', UNIR: 150, FUNIR: 19, Asturias: 34, Otras: 7 }, // abril y mayo: carga conjunta repartida
  { mes: 'Mayo', UNIR: 150, FUNIR: 19, Asturias: 34, Otras: 6 },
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

// Matrículas (Ganado) de Otoño 2026 en TODO el CRM, por canal de ingreso.
// Export completo del CRM del 17/12/2026: 950 ganados en 16 canales, + 1 de Digital:
// en el export 37 ganados tienen canal Digital; la 38.ª del informe (Asturias, especialización,
// reserva pagada el 19/10) figura hoy como Descartado. Total: 951.
export const ganadosPorCanal = [
  { name: 'Corporativo', value: 486 },
  { name: 'Referido', value: 120 },
  { name: 'Stand Portal del Quindío', value: 74 },
  { name: 'Carta de Intención', value: 64 },
  { name: 'Digital', value: 38 },
  { name: 'Eventos', value: 35 },
  { name: 'Stand Arboleda', value: 32 },
  { name: 'Stand Progreso', value: 29 },
  { name: 'Front', value: 25 },
  { name: 'Lista Cerrada', value: 25 },
  { name: 'Telemercadeo', value: 15 },
  { name: 'Convenios', value: 3 },
  { name: 'Visita programada', value: 2 },
  { name: 'Página Web', value: 1 },
  { name: 'Stand', value: 1 },
  { name: 'Visita en frío', value: 1 },
];

export const digitalEnCanales = {
  puesto: 5, // en matrículas, de 16 canales
  canales: 16,
  ganados: 38,
  totalGanados: 951,
  valorMatriculado: 475_582_406, // suma de VALOR FINAL de los 38 (468,1 M + 7,5 M)
  puestoValor: 4, // en valor matriculado (tras Corporativo, Referido y Stand Portal del Quindío)
  ticket: 12_515_326, // valor final promedio por matrícula de Digital
  ticketPromedioCanales: 11_151_383, // promedio de los 889 ganados con valor final, todos los canales
  pctMaestrias: 76, // 29 de 38
  pctMaestriasTotal: 50, // 479 de 951, todos los canales
  listaCerrada: { ganados: 25, valorM: 275 }, // la otra fuente masiva de datos (1.539 leads; $275,4 M)
};

// Lo que viene: Primavera 2027 (CRM al 7 dic 2026).
export const primavera = {
  leads: 244,
  valorando: 48,
  ganados: 7, // 4 en noviembre y 3 en diciembre (al 17/12)
  guardadosOtono: 78, // leads de Otoño 2026 en «Siguiente convocatoria»
  estados: [
    { name: 'Perdido', value: 142 },
    { name: 'Valorando/Cupón', value: 48 },
    { name: 'Contactando', value: 19 },
    { name: 'Por contactar', value: 16 },
    { name: 'Descartado', value: 8 },
    { name: 'Siguiente Convocatoria', value: 7 },
    { name: 'Ganado', value: 7 }, // actualizado al 17/12; el resto de estados, corte 7/12
  ],
};

export const recomendaciones = [
  { titulo: 'Sostener la pauta', texto: 'Mantener los $1,1 M mensuales: el flujo de datos es estable y cada matrícula cuesta una fracción de su valor.' },
  { titulo: 'Más peso a Educación y maestrías', texto: 'Educación aporta 21 de las 38 matrículas y 29 son maestrías: los programas de mayor valor, donde la pauta rinde más.' },
  { titulo: 'Replicar el método de Jineth', texto: 'Su 5,3 % de conversión sobre 361 leads es el estándar a llevar a todo el equipo.' },
  { titulo: 'Contactar antes de 24 horas', texto: 'El CRM ya muestra cuántos datos de Digital llevan más de 24 horas sin contactar, para no perder ninguno.' },
];
