// Guía para el presentador del Informe de Gerencia: tarjetas con palabras sencillas para
// explicar cada diapositiva. Un elemento por diapositiva, en el MISMO orden que el array
// `slides` de GerenciaReport.tsx (si se agrega, quita o mueve una diapositiva, ajustar aquí).

export type TarjetaGuia = { titulo: string; texto: string };

// Nombre de cada diapositiva (mismo orden) para la guía a pantalla completa (#guia).
export const nombresDiapositivas = [
  'Portada', 'Inversión y costo', 'Digital frente a los demás canales', 'Mes a mes',
  'Calidad del dato', 'Embudo comercial', 'Mezcla del dato', 'Resultados por universidad',
  'Programas y áreas', 'Equipo comercial', 'Por qué Digital convierte menos',
  'Conclusiones y recomendaciones', 'Gracias',
];

// Canal para sincronizar la presentación y la guía abierta en otra ventana/pantalla.
export const CANAL_GUIA = 'gerencia-guia';
export type MensajeGuia = { tipo: 'diapositiva'; n: number } | { tipo: 'pedir' };

export const guiaPorDiapositiva: TarjetaGuia[][] = [
  // 1. Portada
  [
    { titulo: 'De qué trata', texto: 'Es lo que logró la publicidad digital de abril a octubre para la convocatoria Otoño 2026.' },
    { titulo: 'Las 3 cifras', texto: 'Llegaron 2.742 datos de personas interesadas, 37 se matricularon y se invirtieron $7,7 millones en pauta.' },
  ],
  // 2. Inversión y costo
  [
    { titulo: 'Solo publicidad', texto: 'Con los $7,7 millones de pauta, cada matrícula costó $208.108. Por cada peso de pauta hay 61 pesos en matrículas ($468 millones).' },
    { titulo: 'Todo el canal', texto: 'Sumando el equipo, el canal cuesta $35,7 millones: $7,7 de pauta + $28 del equipo ($4 millones al mes por 7 meses). Así, cada matrícula cuesta $964.865 y por cada peso del canal hay 13,1 pesos en matrículas.' },
    { titulo: 'Para aclarar', texto: 'Los $468 millones son lo que pagan los estudiantes a la universidad, no lo que recibe Unieduca.' },
    { titulo: 'Fácil de recordar', texto: 'Aun con todo incluido, una matrícula vale en promedio $12,7 millones: más de 13 veces lo que cuesta.' },
    { titulo: 'La gráfica', texto: 'Muestra el costo por dato y por lead de cada mes (en promedio, $2.808 por dato y $5.674 por lead). Agosto fue el mes más caro porque llegaron menos datos. La línea punteada es el costo por lead promedio.' },
  ],
  // 3. Canales de ingreso
  [
    { titulo: 'Qué muestra', texto: 'Todas las matrículas de Otoño 2026 de Unieduca, según el canal por donde llegó el estudiante (todo el CRM, exportado el 17 de diciembre).' },
    { titulo: 'Dónde está Digital', texto: 'En el puesto 5 de 16 canales, con 37 matrículas.' },
    { titulo: 'Para destacar', texto: 'Es el único canal en línea del top 5 y le gana a 11 canales, como Eventos, los stands de Arboleda y Progreso y Lista Cerrada. Esos canales pueden salir más caros: necesitan personas en el sitio, montaje y desplazamientos.' },
  ],
  // 4. Mes a mes
  [
    { titulo: 'Qué muestra', texto: 'Cuántos leads entraron al CRM cada mes, cuántas matrículas se cerraron y qué porcentaje representan.' },
    { titulo: 'Cómo leerla', texto: 'Barra azul: leads que pasaron al CRM. Línea verde: matrículas del mes y su % de conversión (matrículas del mes / leads del mes).' },
    { titulo: 'El mejor mes', texto: 'Julio: 9 matrículas sobre 228 leads, 3,9 %. En promedio el canal convierte 2,7 % (37 de 1.357).' },
    { titulo: 'Lo importante', texto: 'Todos los meses llegaron datos y todos los meses hubo matrículas: el canal es constante.' },
    { titulo: 'Abril y mayo', texto: 'El CRM abrió en mayo con los datos de los dos meses juntos; por eso se repartieron en partes iguales.' },
    { titulo: 'Si preguntan', texto: 'Las matrículas se cuentan en el mes en que se cerraron, aunque el lead haya entrado al CRM un mes antes.' },
  ],
  // 5. Calidad del dato
  [
    { titulo: 'Qué es el filtro', texto: 'Antes de pasarle un dato al asesor, revisamos si la persona tiene perfil para estudiar.' },
    { titulo: 'El resultado', texto: 'De 2.742 datos, 1.357 pasaron el filtro: casi la mitad (49,5 %).' },
    { titulo: 'Por qué es bueno', texto: 'Los asesores no pierden tiempo con personas que no van a estudiar.' },
    { titulo: 'Si preguntan', texto: 'Los datos que no pasan el filtro igual cuestan pauta. De abril a junio esa cifra es un estimado con la tasa de julio a noviembre.' },
  ],
  // 6. Embudo comercial
  [
    { titulo: 'Qué es', texto: 'El camino del dato hasta la matrícula, paso a paso.' },
    { titulo: 'Los pasos', texto: '2.742 datos → 1.357 al CRM → 506 cotizaciones → 86 cupones → 37 matrículas.' },
    { titulo: 'Cómo leerla', texto: 'Dentro de cada barra, el % sobre los 2.742 datos. Entre barras, el % que pasa de un paso al siguiente.' },
    { titulo: 'Lo importante', texto: 'De cada 100 que pasan cupón, 43 se matriculan: quien llega al cupón quiere estudiar de verdad.' },
  ],
  // 7. Mezcla del dato
  [
    { titulo: 'Qué muestra', texto: 'A qué universidad pertenecen los leads que llegan a Digital.' },
    { titulo: 'Lo principal', texto: 'Casi 9 de cada 10 leads son de UNIR y FUNIR: 1.167 de los 1.357 que entraron al CRM.' },
    { titulo: 'Asturias + Summa', texto: 'Suman 176 leads, el 13 %.' },
    { titulo: 'Cuántos se matriculan', texto: 'De UNIR y FUNIR salieron 35 matrículas (3 de cada 100 leads). De Asturias y Summa, 2 (1 de cada 100).' },
    { titulo: 'Otros', texto: 'UNAC e IEP casi no aparecen: 14 leads entre las dos.' },
  ],
  // 8. Universidades
  [
    { titulo: 'Qué muestra', texto: 'Dónde se matricularon los 37: UNIR 28, FUNIR 7, Asturias 1 y Summa 1.' },
    { titulo: 'Por nivel', texto: '29 son maestrías y 8 son especializaciones.' },
  ],
  // 9. Programas y áreas
  [
    { titulo: 'Qué muestra', texto: 'En qué áreas se matricula más la gente y qué programas pide más.' },
    { titulo: 'Lo principal', texto: 'Educación es la fuerte: 21 de las 37 matrículas.' },
    { titulo: 'Los más pedidos', texto: 'Educación Inclusiva, Neuropsicología y Psicopedagogía. Conviene reforzarlos en la publicidad.' },
  ],
  // 10. Asesores
  [
    { titulo: 'Qué muestra', texto: 'Cuántos leads recibió cada asesor y cuántos convirtió en matrícula.' },
    { titulo: 'Lo principal', texto: 'Jineth cerró 19 de las 37 matrículas: de cada 100 leads que atiende, matricula 5.' },
    { titulo: 'Rapidez', texto: 'Normalmente un lead de Digital paga la reserva unos 12 días después de entrar al CRM (mediana de 29 matrículas).' },
    { titulo: 'Si preguntan', texto: '«Otros» son Karen, Stefani y Daniel.' },
  ],
  // 11. Por qué Digital convierte menos
  [
    { titulo: 'Qué muestra', texto: 'De cada canal, cuántos leads llegan a cupón (barra azul) y, de esos cupones, cuántos terminan en matrícula (barra verde).' },
    { titulo: 'Por qué pasa', texto: 'El lead de Facebook deja sus datos mientras navega, sin haber buscado a la universidad. Solo 8 de cada 100 llegan con interés alto; en los presenciales son 27 y en los referidos 57.' },
    { titulo: 'Lo importante', texto: 'Cuando un lead de Digital llega a cupón, se matriculan 43 de cada 100: casi como los presenciales (46) y más que Corporativo (34). El cierre funciona.' },
    { titulo: 'Para comparar', texto: 'Frente a Lista Cerrada, que también llama a personas que no pidieron información, Digital convierte casi el doble: 3,0 % contra 1,6 %.' },
    { titulo: 'Qué proponemos', texto: 'Calentar el lead antes de pasarlo al asesor (contacto rápido, mensajes y contenido) para que más lleguen a cupón.' },
    { titulo: 'Si preguntan', texto: 'Aquí Digital da 3,0 % porque solo cuenta los 1.253 leads de Otoño 2026; en el resto del informe es 2,7 % porque incluye leads de otras convocatorias. El CRM no separa Facebook de otras fuentes digitales.' },
  ],
  // 12. Conclusiones
  [
    { titulo: 'En una frase', texto: 'Digital es rentable y constante: con $1,1 millones al mes de pauta trae unos 392 datos y más de 5 matrículas.' },
    { titulo: 'Qué proponemos', texto: 'Mantener la pauta, dar más peso a Educación y maestrías, copiar el método de Jineth y contactar antes de 24 horas.' },
  ],
  // 13. Gracias
  [
    { titulo: 'Cierre', texto: 'Agradecer la atención y abrir el espacio para preguntas.' },
  ],
];
