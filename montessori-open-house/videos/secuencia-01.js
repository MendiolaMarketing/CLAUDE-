// Secuencia 01.mp4 · 1080×1920 · 23.976 fps · 25.73 s
// Cortes de toma: 5.09 · 6.84 · 8.26 · 10.14 · 12.64 · 14.56 · 17.06 · 18.98
VIDEO.frames = 617;
// Cada sección rota el color de bloque (morado → terracota → azul) y el cierre va en crema.
// Las frases entran justo después de cada corte y salen justo antes del siguiente.
VIDEO.sections = [
  { name:'Inicio', bg:C.morado, accent:C.durazno, dashes:[C.azul,C.verde,C.naranja], beats:[
    { in:0.25, out:5.04, lines:[['Sus primeros pasos'],['lo llevan hacia todo'],['lo que quiere ',['descubrir','kw']]], decor:'pasos' },
  ]},
  { name:'Desarrollo', bg:C.terracota, accent:C.morado, dashes:[C.crema,C.verde,C.azul], beats:[
    { in:5.16, out:6.79, lines:[['Acercarse a'],['un ',['material','kw'],',']] },
    { in:6.91, out:8.21, lines:[['agacharse'],['para tomarlo,']] },
    { in:8.33, out:10.09, lines:[['llevarlo y'],[['trabajarlo','kw'],':']] },
    { in:10.21, out:12.59, lines:[['en Montessori, la'],[['autonomía','kw']],['es parte del desarrollo.']] },
  ]},
  { name:'Escuela', bg:C.rey, accent:C.menta, dashes:[C.verde,C.naranja,C.crema], beats:[
    { in:12.71, out:14.51, lines:[['En maternal de'],[['Itard y Seguin','kw'],',']] },
    { in:14.63, out:17.01, lines:[['encuentra un ambiente'],[['a su escala','kw']]], decor:'torre' },
    { in:17.13, out:18.93, lines:[['y guías que acompañan'],['su ',['exploración','kw'],'.']], decor:'globo' },
  ]},
];
VIDEO.close = 19.08;

