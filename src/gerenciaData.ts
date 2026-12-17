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
  matriculas: 37,
  valorMatriculas: 468_082_406, // suma de VALOR FINAL de los 37 ganados (CRM 17/12)
  retorno: 61, // veces el valor de matrículas sobre la pauta ($468,1 M / $7,7 M)
  costoPorDato: 2808, // $7,7 M / 2.742 datos
  costoPorLead: 5674, // $7,7 M / 1.357 leads
  costoPorMatricula: 208_108, // $7,7 M / 37 (solo la pauta de la estrategia digital)
  costoTotalCanal: 35_700_000, // pauta ($7,7 M) + equipo ($4 M al mes x 7 meses)
  costoEquipo: 28_000_000, // $4 M al mes x 7 meses (abril a octubre)
  costoPorMatriculaTotal: 964_865, // $35,7 M / 37
  retornoCanal: 13.1, // veces el valor de matrículas sobre todo el canal ($468,1 M / $35,7 M)
  valorPromedioMatricula: 12_650_876, // $468,1 M / 37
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
  { mes: 'Octubre', datos: 398, crm: 197, noFiltro: 201, pctFiltro: 49.5, matriculas: 6, estimado: false, repartido: false },
].map(m => ({
  ...m,
  costoDato: m.datos ? Math.round(PAUTA_MENSUAL / m.datos) : null,
  costoLead: m.crm ? Math.round(PAUTA_MENSUAL / m.crm) : null,
  conversion: m.crm ? Math.round((m.matriculas / m.crm) * 1000) / 10 : 0, // % matrículas del mes / leads al CRM del mes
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

// Lo mismo agrupado como se presenta: UNIR + FUNIR, Asturias + Summa, Otros (UNAC e IEP).
// Summa sale de «Otras» según el CRM (export 17/12): 6 en la carga de mayo (3 a abril y 3 a mayo)
// y 1 en octubre; el resto de «Otras» es UNAC e IEP.
const SUMMA_MES: Record<string, number> = { Abril: 3, Mayo: 3, Octubre: 1 };
export const crmPorGrupoMes = crmPorUniversidadMes.map(m => {
  const summa = SUMMA_MES[m.mes] ?? 0;
  const unirFunir = m.UNIR + m.FUNIR;
  const asturiasSumma = m.Asturias + summa;
  const otros = m.Otras - summa;
  return { mes: m.mes, unirFunir, asturiasSumma, otros, total: unirFunir + asturiasSumma + otros };
});

export const embudo = [
  { etapa: 'Datos captados', valor: 2742 },
  { etapa: 'Pasaron el filtro (CRM)', valor: 1357 },
  { etapa: 'Recibieron cotización', valor: 506 },
  { etapa: 'Pasaron cupón', valor: 86 },
  { etapa: 'Matrículas', valor: 37 },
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
  { name: 'Asturias', matriculas: 1, conversion: 0.6 },
  { name: 'Summa University', matriculas: 1, conversion: 14.3 },
];

export const matriculasPorNivel = [
  { name: 'Maestrías', value: 29 },
  { name: 'Especializaciones', value: 8 },
];

export const matriculasPorArea = [
  { name: 'Educación', value: 21 },
  { name: 'Derecho', value: 5 },
  { name: 'Adm. de la Salud', value: 4 },
  { name: 'Económicas y Adm.', value: 3 },
  { name: 'MBA', value: 2 },
  { name: 'Ingeniería', value: 2 },
];

export const programasMasPedidos = [
  { name: 'Educación Inclusiva', value: 14 },
  { name: 'Neuropsicología y Ed.', value: 11 },
  { name: 'Psicopedagogía', value: 10 },
  { name: 'Gestión Pública', value: 10 },
  { name: 'Seg. y Salud en el Trabajo', value: 7 },
];

export const asesores = [
  { name: 'Jineth Janeth Sarmiento', leads: 361, matriculas: 19 },
  { name: 'Yeisi Gallego', leads: 258, matriculas: 7 },
  { name: 'Camilo Loaiza', leads: 153, matriculas: 4 },
  { name: 'Nathaly Rojas Barreiro', leads: 198, matriculas: 3 },
  { name: 'Yesica Marcela Giraldo', leads: 20, matriculas: 2 },
  { name: 'Sofia Aricapa Ladino', leads: 87, matriculas: 2 },
  { name: 'Hilaryn Ruiz López', leads: 33, matriculas: 0 },
  { name: 'Jose Sierra', leads: 119, matriculas: 0 },
  { name: 'Otros (Karen, Stefani, Daniel)', leads: 23, matriculas: 0 },
].map(a => ({ ...a, conversion: a.leads ? (a.matriculas / a.leads) * 100 : 0 }));

// Matrículas (Ganado) de Otoño 2026 en TODO el CRM, por canal de ingreso.
// Export completo del CRM del 17/12/2026: 950 ganados en 16 canales; 37 de Digital.
// (El lead #2696 de Asturias con reserva pagada el 19/10 está Descartado: no cuenta.)
export const ganadosPorCanal = [
  { name: 'Corporativo', value: 486 },
  { name: 'Referido', value: 120 },
  { name: 'Stand Portal del Quindío', value: 74 },
  { name: 'Carta de Intención', value: 64 },
  { name: 'Digital', value: 37 },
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
  puesto: 5, // en matrículas, de 16 canales (top 5: Corporativo, Referido, Stand Portal del Quindío, Carta de Intención, Digital)
  canales: 16,
  ganados: 37,
  totalGanados: 950,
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

// Por qué Digital convierte menos: conversión por canal de ingreso en todo el CRM
// (export del 17/12/2026, leads de la convocatoria Otoño 2026; Digital = 1.253, por eso
// aquí da 3,0 % y no 2,7 %, que incluye leads de otras convocatorias).
// Presenciales = Eventos, Carta de Intención, los 4 stands, Front, Ferias y visitas.
// pctCupon = cupones / leads · pctCierre = matrículas / cupones ·
// pctAlto = % con nivel de interés «Alto» sobre los leads que tienen ese campo registrado.
export const conversionPorCanal = [
  { name: 'Referido', leads: 203, cupones: 136, matriculas: 120, pctCupon: 67.0, pctCierre: 88.2, pctAlto: 57 },
  { name: 'Presenciales', leads: 1426, cupones: 570, matriculas: 263, pctCupon: 40.0, pctCierre: 46.1, pctAlto: 27 },
  { name: 'Corporativo', leads: 7022, cupones: 1426, matriculas: 486, pctCupon: 20.3, pctCierre: 34.1, pctAlto: 10 },
  { name: 'Digital', leads: 1253, cupones: 86, matriculas: 37, pctCupon: 6.9, pctCierre: 43.0, pctAlto: 8 },
  { name: 'Lista Cerrada', leads: 1539, cupones: 46, matriculas: 25, pctCupon: 3.0, pctCierre: 54.3, pctAlto: 4 },
];

export const recomendaciones = [
  { titulo: 'Sostener la pauta', texto: 'Mantener los $1,1 M mensuales: el flujo de datos es estable y cada matrícula cuesta una fracción de su valor.' },
  { titulo: 'Más peso a Educación y maestrías', texto: 'Educación aporta 21 de las 37 matrículas y 29 son maestrías: los programas de mayor valor, donde la pauta rinde más.' },
  { titulo: 'Replicar el método de Jineth', texto: 'Su 5,3 % de conversión sobre 361 leads es el estándar a llevar a todo el equipo.' },
  { titulo: 'Contactar antes de 24 horas', texto: 'El CRM ya muestra cuántos datos de Digital llevan más de 24 horas sin contactar, para no perder ninguno.' },
];
