// Secuencia 04.mp4 · 1080×1920 · 23.976 fps · 26.19 s · sin voz en off (solo música)
// Cortes de toma: 6.80 · 10.05 · 13.14 · 14.31 · 15.52 · 16.73 · 17.98 · 19.48 · 20.98 (fachada)
// Bloques: inicio 0–6.8 · conexión 6.8–13.1 · propuesta 13.1–21 · invitación 21–final
VIDEO.frames = 628;

VIDEO.sections = [
  { name:'Inicio', bg:C.morado, accent:C.durazno, dashes:[C.azul,C.verde,C.naranja], beats:[
    { in:0.20, out:3.35, bottom:250, lines:[['Trabajar desde casa'],['también requiere tiempo'],['para ',['concentrarte','kw']]] },
    { in:3.45, out:6.74, bottom:250, lines:[['mientras tu bebé está'],['comenzando a ',['explorar','kw']],['el mundo.']], decor:'pasos' },
  ]},
  { name:'Conexión', bg:C.terracota, accent:C.morado, dashes:[C.crema,C.verde,C.azul], beats:[
    { in:6.88, out:9.99, lines:[['¿Buscas un ambiente'],['que te dé ',['confianza','kw'],',']] },
    { in:10.13, out:11.55, lines:[['que interactúe con otros'],['niños de su ',['edad','kw']]] },
    { in:11.63, out:13.08, lines:[['y donde pueda desarrollar'],['todo su ',['potencial','kw'],'?']] },
  ]},
  { name:'Propuesta', bg:C.rey, accent:C.menta, dashes:[C.verde,C.naranja,C.crema], beats:[
    { in:13.22, out:14.26, lines:[['En maternal de'],[['Itard y Seguin','kw'],',']] },
    { in:14.39, out:15.47, lines:[['le ofrecemos un'],[['ambiente preparado','kw']]] },
    { in:15.60, out:16.68, lines:[['para su ',['etapa','kw'],',']] },
    { in:16.81, out:17.93, lines:[['actividades'],[['a su alcance','kw']]], decor:'torre' },
    { in:18.06, out:19.43, lines:[['y guías que observan'],['y ',['acompañan','kw']]] },
    { in:19.56, out:20.93, lines:[['sus ',['descubrimientos','kw'],'.']], decor:'globo' },
  ]},
];
VIDEO.close = 21.08;
