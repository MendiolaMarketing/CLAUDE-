// Secuencia 03.mp4 · 1080×1920 · 23.976 fps · 23.86 s · con voz en off
// Cortes de toma: 2.63 · 4.17 · 6.26 · 8.30 · 10.39 · 14.89 · 18.64 (fachada)
// Las frases siguen a la voz (tiempos de la transcripción) y, donde coincide, al corte de toma.
VIDEO.frames = 572;

VIDEO.sections = [
  { name:'Inicio', bg:C.morado, accent:C.durazno, dashes:[C.azul,C.verde,C.naranja], beats:[
    { in:0.04, out:2.58, lines:[['Un día empieza a querer'],['hacerlo por sí ',['mismo','kw'],',']], decor:'pasos' },
  ]},
  { name:'Desarrollo', bg:C.terracota, accent:C.morado, dashes:[C.crema,C.verde,C.azul], beats:[
    { in:2.70, out:4.12, lines:[['barrer lo que'],['se ',['cayó','kw'],',']] },
    { in:4.24, out:6.21, lines:[['doblar un ',['papel','kw'],',']] },
    { in:6.33, out:8.25, lines:[['concentrarse en'],['su ',['material','kw'],',']], decor:'torre' },
    { in:8.37, out:9.50, lines:[['limpiar su ',['mesa','kw'],'.']] },
    { in:9.58, out:13.52, lines:[['En Montessori, lo cotidiano'],['ofrece oportunidades'],['para ganar ',['autonomía','kw'],'.']] },
  ]},
  { name:'Escuela', bg:C.rey, accent:C.menta, dashes:[C.verde,C.naranja,C.crema], beats:[
    { in:13.62, out:15.02, lines:[['En ',['Itard y Seguin','kw'],',']] },
    { in:15.10, out:16.62, bottom:330, lines:[['nuestras guías muestran'],['cómo hacerlo']] },
    { in:16.70, out:18.59, bottom:330, lines:[['para que comiencen'],['a hacerlo ',['solos','kw'],'.']] },
  ]},
];
VIDEO.close = 18.74;
