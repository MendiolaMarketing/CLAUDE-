// Secuencia 05.mp4 · 1080×1920 · 23.976 fps · 23.65 s · con voz en off
// Cortes de toma: 3.50 · 9.05 · 10.89 · 13.39 · 15.27 · 18.52 (fachada); fundido a negro 22.6–23.6
// Sin placas: texto con delineado (blanco/morado o morado/crema) y sombra suave.
// Cada frase dentro de la zona segura de Reels (arriba ≥250, abajo ≥420) y sin tapar caras.
VIDEO.frames = 567;
VIDEO.fadeOut = [22.62, 23.62];

VIDEO.sections = [
  { name:'Inicio', bg:C.morado, accent:C.durazno, dashes:[C.azul,C.verde,C.naranja], beats:[
    // grupo con la guía: cada acción aparece cuando la dice la voz, abajo sobre las sillas
    { in:0.02, out:3.44, style:'stroke', align:'center', bottom:440, size:76,
      lines:[{t:['Señala, te mira,'],at:0.02},{t:['hace un sonido,'],at:1.40},{t:['tiene algo por ',['compartir','kw'],'.'],at:2.38}] },
  ]},
  { name:'Desarrollo', bg:C.terracota, accent:C.morado, dashes:[C.azul,C.verde,C.naranja], beats:[
    // círculo de niños: pared blanca arriba → morado con delineado crema, a la derecha (la guía asoma a la izquierda)
    { in:3.62, out:6.80, style:'inkstroke', align:'right', top:270, left:190, width:740, size:64,
      lines:[['En Montessori, las palabras'],['se conectan con lo que ',['vive','kw'],',']] },
    { in:6.86, out:9.00, style:'stroke', align:'center', bottom:440, size:72,
      lines:[['aprende de lo que experimenta'],['con sus ',['sentidos','kw'],'.']] },
  ]},
  { name:'Escuela', bg:C.rey, accent:C.menta, dashes:[C.verde,C.naranja,C.crema], beats:[
    // guía agachada con el niño: piso claro abajo a la izquierda
    { in:9.22, out:10.84, style:'stroke', align:'left', bottom:440, size:72,
      lines:[['En maternal de'],[['Itard y Seguin','kw'],',']] },
    // niña doblando su mandil: abajo a la derecha, sobre la mesa
    { in:10.97, out:12.78, style:'stroke', align:'right', bottom:440, width:840, size:72,
      lines:[['iniciamos el desarrollo'],['del ',['lenguaje','kw']]] },
    // niña poniéndose el mandil: arriba a la izquierda, sobre el mueble
    { in:12.84, out:15.22, style:'stroke', align:'left', top:270, size:72,
      lines:[['nombrando cada ',['material','kw']],['que los niños utilizan']] },
    // guía sentada hablando: abajo a la izquierda, sobre el primer plano desenfocado
    { in:15.32, out:18.46, style:'stroke', align:'left', bottom:440, size:72,
      lines:[['para que más adelante'],['expresen sus ideas'],['con ',['palabras','kw'],'.']] },
  ]},
];
VIDEO.close = 18.62;
