// Secuencia 04.mp4 (versión con voz en off) · 1080×1920 · 23.976 fps · 28.40 s
// Cortes de toma: 6.80 · 9.22 · 11.22 · 13.81 · 15.02 · 16.22 · 17.48 · 18.98 · 19.73 · 23.19 (fachada)
// Las frases siguen a la voz (tiempos de la transcripción). Cada una se acomoda a su toma:
// posición, alineación y estilo (placa, sin placa en morado o blanco, tarjeta crema) cambian según el fondo.
VIDEO.frames = 681;

VIDEO.sections = [
  { name:'Inicio', bg:C.morado, accent:C.durazno, dashes:[C.azul,C.verde,C.naranja], beats:[
    // pasillo: la bebé ocupa el centro y abajo, la mamá llega al margen superior → tarjeta crema
    // compacta en la columna izquierda, a media altura (dentro de la zona segura de Reels)
    { in:0.08, out:3.62, style:'card', top:560, width:620, size:54,
      lines:[['Trabajar desde casa'],['también requiere'],['tiempo para'],[['concentrarte','kw']]] },
    { in:3.70, out:6.74, style:'card', top:560, width:620, size:54, decor:'pasos', decorX:640, decorY:1420,
      lines:[['mientras tu bebé'],['está comenzando'],['a ',['explorar','kw']],['el mundo.']] },
  ]},
  { name:'Conexión', bg:C.terracota, accent:C.morado, dashes:[C.crema,C.verde,C.azul], beats:[
    // guía con el niño: pared clara arriba → placa terracota arriba a la izquierda
    { in:6.90, out:9.16, top:300,
      lines:[['¿Buscas un ambiente'],['que te dé ',['confianza','kw'],',']] },
    // niños sentados en círculo: pared blanca arriba → morado sin placa, a la derecha
    { in:9.28, out:11.16, style:'ink', align:'right', top:330, size:70,
      lines:[['que interactúe con otros'],['niños de su ',['edad','kw']]] },
    // grupo con la guía al fondo: tarjeta crema centrada arriba
    { in:11.30, out:13.75, style:'card', align:'center', top:300, size:60,
      lines:[['y donde pueda desarrollar'],['todo su ',['potencial','kw'],'?']] },
  ]},
  { name:'Propuesta', bg:C.rey, accent:C.menta, dashes:[C.verde,C.naranja,C.crema], beats:[
    // niña escribiendo / niña pintando: placa azul a la derecha, abajo
    { in:13.86, out:15.56, align:'right', bottom:560, width:840,
      lines:[['En maternal de'],[['Itard y Seguin','kw'],',']] },
    // pintura / libros: blanco sin placa, palabra clave en grande
    { in:15.64, out:17.36, style:'plain', align:'left', bottom:520, size:66, accent:C.durazno,
      lines:[['le ofrecemos un'],{t:[['ambiente','kw']],size:118},{t:[['preparado','kw']],size:118}] },
    // tarjeta del niño: blanco arriba → morado sin placa, centrado arriba
    { in:17.40, out:18.54, style:'ink', align:'center', top:300, size:84,
      lines:[['para su ',['etapa','kw'],',']] },
    // tarjeta / tarjetas de vocabulario: tarjeta crema abajo, con la torre rosa
    { in:18.62, out:19.66, style:'card', align:'center', bottom:470, size:64, decor:'torre', decorX:880, decorY:1260,
      lines:[[['actividades','kw']],['a su alcance']] },
    // grupo con las guías: abajo, sobre los mandiles, para no tapar la cara de las guías
    { in:19.78, out:23.12, bottom:430, size:66,
      lines:[['y guías que observan'],['y ',['acompañan','kw'],' sus'],[['descubrimientos','kw'],'.']] },
  ]},
];
VIDEO.close = 23.29;
