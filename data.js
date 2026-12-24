/* =========================================================================
   DATA.JS — DATOS DE DEMOSTRACIÓN CENTRALIZADOS (ESPAÑOL DE CHILE)
   -------------------------------------------------------------------------
   Para pasar el sitio a producción con los datos reales de Marcelo:
   1. Cambia MODO_DEMO a false (esto oculta el aviso de "Vista previa").
   2. Reemplaza los textos, teléfono y reseñas marcados con DEMO.
   3. Sustituye las fotos dentro de la carpeta "assets/img/" por fotos reales
      manteniendo los mismos nombres de archivo, o actualiza sus rutas abajo.
   ========================================================================= */

// Interruptor del aviso discreto "Vista previa • Datos de demostración"
const MODO_DEMO = true;

// /* DEMO: reemplazar */ Rutas locales de fotografías en assets/img/
const IMAGENES = {
  hero: "assets/img/hero-taller.jpg",
  portrait: "assets/img/marcelo-retrato.jpg",
  proyectos: {
    cocinaNordica: "assets/img/proyecto-cocina-nordica.jpg",
    walkinCloset: "assets/img/proyecto-walkin-closet.jpg",
    pergolaDeck: "assets/img/proyecto-pergola-deck.jpg",
    bibliotecaEscritorio: "assets/img/proyecto-biblioteca-escritorio.jpg",
    vanitorioDoble: "assets/img/proyecto-vanitorio-doble.jpg",
    portonFachada: "assets/img/proyecto-porton-fachada.jpg"
  },
  comparadores: {
    cocinaAntes: "assets/img/ba1-cocina-antes.jpg",
    cocinaDespues: "assets/img/ba1-cocina-despues.jpg",
    patioAntes: "assets/img/ba2-patio-antes.jpg",
    patioDespues: "assets/img/ba2-patio-despues.jpg",
    closetAntes: "assets/img/ba3-closet-antes.jpg",
    closetDespues: "assets/img/ba3-closet-despues.jpg"
  }
};

// /* DEMO: reemplazar */ Configuración general del perfil y contacto
const CONFIG = {
  nombreCorto: "Marcelo Carpintería",
  nombreCompleto: "Marcelo — Maestro Carpintero",
  oficio: "Carpintería fina y muebles a medida",
  tituloCV: "Maestro Carpintero · Mueblería Fina, Terminaciones y Estructuras en Madera",
  ciudad: "Santiago, Chile",
  cobertura: "Santiago y comunas de la Región Metropolitana",
  telefono: "+56 9 8765 4321",
  whatsappNumero: "56987654321",
  whatsappUrl: "https://wa.me/56987654321?text=Hola%20Marcelo,%20quisiera%20cotizar%20un%20trabajo%20de%20carpinter%C3%ADa",
  instagram: "@marcelocarpinteria.demo",
  instagramUrl: "https://instagram.com/marcelocarpinteria.demo",
  disponibilidad: "Lunes a viernes 08:30 a 19:00 | Sábados 09:00 a 14:00",
  subtituloHero:
    "Más de 18 años de oficio en carpintería fina, muebles a medida y terminaciones en Santiago. Trabajo puntual, maderas seleccionadas y garantía real en cada entrega.",
  bioLarga:
    "Aprendí el oficio desde joven entre el banco de taller y las instalaciones en obra. Mi sello son las terminaciones limpias, la asesoría honesta en la elección de materiales —desde maderas nativas como raulí y lenga hasta pino impregnado, melamina de alto tráfico, terciado estructural y quincallería con cierre suave— y el respeto estricto por los plazos acordados.",
  bioSecundaria:
    "Cada proyecto parte escuchando cómo se va a usar el espacio, rectificando medidas con calma en terreno y cuidando la limpieza de tu casa al final de cada jornada.",
  kpis: [
    { num: "+18", label: "Años de experiencia" },
    { num: "+140", label: "Proyectos entregados" },
    { num: "100%", label: "Trabajos a medida" },
    { num: "RM", label: "Cobertura en Santiago" }
  ],
  maderas: [
    "Raulí",
    "Lenga",
    "Roble",
    "Pino impregnado",
    "Melamina alto tráfico",
    "Terciado estructural",
    "Quincallería soft-close"
  ]
};

// /* DEMO: reemplazar */ 6 Servicios detallados
const SERVICIOS = [
  {
    icono: "🍳",
    titulo: "Cocinas integrales y cubiertas a medida",
    desc: "Diseño funcional, fabricación de muebles base y aéreos, integración de electrodomésticos y herrajes soft-close de uso diario.",
    detalle: "Melamina hidro-resistente · Cubiertas a medida"
  },
  {
    icono: "🚪",
    titulo: "Clósets, walk-in closets y repisas empotradas",
    desc: "Aprovechamiento inteligente de muros y rincones con división interior personalizada, zapateros, cajoneras e iluminación LED.",
    detalle: "Piso a techo · Correderas telescópicas"
  },
  {
    icono: "🌿",
    titulo: "Terrazas, pérgolas y decks de exterior",
    desc: "Estructuras firmes tratadas para resistir intemperie, lluvia y sol de Santiago, ancladas sobre poyos y fijaciones inoxidables.",
    detalle: "Pino impregnado · Barniz marino y filtro UV"
  },
  {
    icono: "🪵",
    titulo: "Remodelaciones interiores, puertas y terminaciones",
    desc: "Instalación y ajuste de puertas macizas, marcos, guardapolvos, revestimientos de muros en madera y terminaciones de pisos.",
    detalle: "Cortes precisos · Nivelación limpia"
  },
  {
    icono: "🛁",
    titulo: "Vanitorios y mobiliario comercial",
    desc: "Muebles de baño suspendidos o con pedestal resistentes a la humedad, además de mostradores, estanterías y recepciones para locales.",
    detalle: "Sellado antihumedad · Diseño a pedido"
  },
  {
    icono: "✨",
    titulo: "Restauración y barnizado de maderas finas",
    desc: "Lijado fino, reparación estructural de ensambles sueltos, recuperación de vetas originales y protección con aceites o barniz natural.",
    detalle: "Maderas nativas · Acabado satinado o mate"
  }
];

// /* DEMO: reemplazar */ Currículum digital (optimizado para impresión y PDF)
const CV_DATA = {
  resumen:
    "Maestro carpintero con más de 18 años de experiencia en fabricación de mobiliario a medida, remodelaciones residenciales, terminaciones finas y estructuras exteriores en Santiago. Destaco por la lectura precisa de planos, cubicación exacta de materiales, cumplimiento de plazos y entregas limpias listas para usar.",
  timeline: [
    {
      periodo: "2020 – Presente",
      titulo: "Maestro Carpintero Independiente",
      desc: "Desarrollo integral de proyectos residenciales y comerciales en la Región Metropolitana: cocinas, clósets, pérgolas, vanitorios, puertas y restauraciones con trato directo."
    },
    {
      periodo: "2015 – 2020",
      titulo: "Maestro de Terminaciones — Constructora Cordillera Sur (demo)",
      desc: "Ejecución y supervisión de terminaciones en madera, marcos, guardapolvos, revestimientos interiores, puertas de acceso y control de calidad antes de entrega a clientes."
    },
    {
      periodo: "2008 – 2015",
      titulo: "Carpintero Mueblista — Taller Madera Noble (demo)",
      desc: "Fabricación en serie y a pedido de muebles de cocina, bibliotecas en lenga y raulí, escritorios empotrados y armado con quincallería de cierre suave."
    }
  ],
  formacion: [
    "Certificación en Prevención de Riesgos en obra (ejemplo).",
    "Capacitación en manejo seguro de maquinaria de carpintería (ejemplo).",
    "Interpretación de planos arquitectónicos y cubicación de materiales.",
    "Aplicación de barnices marinos, lacas satinadas y protectores UV."
  ],
  skills: [
    { nombre: "Carpintería fina y muebles a medida", nivel: 96 },
    { nombre: "Lectura de planos y cubicación", nivel: 92 },
    { nombre: "Estructuras de exterior (pérgolas y decks)", nivel: 90 },
    { nombre: "Terminaciones, puertas y revestimientos", nivel: 94 },
    { nombre: "Sierra de banco, router y escuadradora", nivel: 95 }
  ],
  servicios: [
    "Cocinas integrales y cubiertas a medida",
    "Clósets, walk-in closets y repisas empotradas",
    "Terrazas, pérgolas y decks de exterior",
    "Remodelaciones interiores, puertas y guardapolvos",
    "Vanitorios antihumedad y mobiliario comercial",
    "Restauración y barnizado de maderas finas"
  ],
  herramientas: [
    "Sierra de banco, escuadradora y sierra ingletadora telescópica",
    "Router fresador, cepillo eléctrico y lijadoras orbitales",
    "Taladros atornilladores, nivel láser y prensas rápidas",
    "Quincallería soft-close, correderas ocultas y fijaciones inox"
  ]
};

// /* DEMO: reemplazar */ 6 Proyectos concretos para la galería con ficha técnica
const PROYECTOS = [
  {
    id: 1,
    categoria: "Cocinas",
    titulo: "Cocina integral estilo nórdico",
    resumen: "Muebles base y aéreos en melamina roble claro con cubierta blanca y herrajes de cierre suave.",
    imagen: IMAGENES.proyectos.cocinaNordica,
    alt: "Cocina integral estilo nórdico en melamina roble claro con cubierta blanca y luz cálida bajo mueble",
    material: "Melamina roble claro y cubierta blanca",
    dimensiones: "3,8 m lineales · distribución en L",
    duracion: "3 semanas",
    sector: "Providencia",
    tipoCotizacion: "Cocina integral a medida",
    garantia: "24 meses en estructura y herrajes",
    detalle:
      "Renovación completa de cocina con módulos fabricados a medida en melamina roble claro de 18 mm, cantos PVC reforzados, cubierta blanca resistente a rayaduras, iluminación LED cálida bajo mueble y bisagras soft-close en todas las puertas y cajones."
  },
  {
    id: 2,
    categoria: "Clósets",
    titulo: "Walk-in closet con luz cálida",
    resumen: "Distribución interior optimizada en melamina grafito con cajoneras y tiras LED integradas.",
    imagen: IMAGENES.proyectos.walkinCloset,
    alt: "Walk-in closet en melamina grafito con iluminación LED cálida integrada y repisas ordenadas",
    material: "Melamina grafito e iluminación LED integrada",
    dimensiones: "3,2 m × 2,4 m · piso a techo",
    duracion: "10 días",
    sector: "Ñuñoa",
    tipoCotizacion: "Clóset o walk-in closet",
    garantia: "24 meses en armado y correderas",
    detalle:
      "Diseño personalizado para aprovechar cada centímetro del dormitorio principal. Incluye módulos para colgado largo y corto, zapatero extraíble, cajoneras con correderas telescópicas de cierre suave y canaletas de aluminio con iluminación LED cálida."
  },
  {
    id: 3,
    categoria: "Exteriores",
    titulo: "Pérgola y deck para patio trasero",
    resumen: "Estructura exterior en pino impregnado con terminación en barniz marino y sombra filtrada.",
    imagen: IMAGENES.proyectos.pergolaDeck,
    alt: "Pérgola y deck de madera en pino impregnado con barniz marino en patio trasero de Peñalolén",
    material: "Pino impregnado con barniz marino",
    dimensiones: "4,8 m × 3,5 m (16,8 m²)",
    duracion: "12 días",
    sector: "Peñalolén",
    tipoCotizacion: "Terraza, pérgola o deck",
    garantia: "24 meses en estructura y fijaciones",
    detalle:
      "Construcción completa de zona de estar exterior con pilares anclados sobre poyos metálicos para aislar la madera de la humedad, entablado deck con separaciones de drenaje, tornillería inoxidable y doble mano de barniz marino con filtro UV."
  },
  {
    id: 4,
    categoria: "Muebles a medida",
    titulo: "Biblioteca y escritorio empotrado",
    resumen: "Mueble de muro completo para estudio en casa fabricado en enchapado de lenga natural.",
    imagen: IMAGENES.proyectos.bibliotecaEscritorio,
    alt: "Biblioteca y escritorio empotrado de piso a techo fabricado en enchapado de lenga natural",
    material: "Enchapado en lenga natural",
    dimensiones: "3,0 m ancho × 2,5 m alto",
    duracion: "2 semanas",
    sector: "La Reina",
    tipoCotizacion: "Mueble a medida o repisas",
    garantia: "24 meses en estructura y acabado",
    detalle:
      "Biblioteca empotrada diseñada a medida para libros, decoración y estación de trabajo diario. Terminada en enchapado de lenga natural con sellado satinado que realza la veta cálida, pasacables ocultos y cajón lapicero integrado."
  },
  {
    id: 5,
    categoria: "Baños y comercio",
    titulo: "Vanitorio suspendido doble",
    resumen: "Mueble de baño doble en madera sellada antihumedad con cajones de extracción total.",
    imagen: IMAGENES.proyectos.vanitorioDoble,
    alt: "Vanitorio suspendido doble en madera sellada antihumedad con dos lavamanos blancos",
    material: "Madera sellada antihumedad",
    dimensiones: "1,60 m ancho × 0,50 m fondo",
    duracion: "5 días",
    sector: "Las Condes",
    tipoCotizacion: "Vanitorio o mobiliario comercial",
    garantia: "24 meses en fijación y sellado",
    detalle:
      "Vanitorio flotante anclado con soporte reforzado a muro, fabricado en madera tratada con triple sellado antihumedad para resistir vapor y salpicaduras diarias, con dos cajones amplios y rebaje limpio para desagües."
  },
  {
    id: 6,
    categoria: "Exteriores",
    titulo: "Portón y revestimiento de fachada",
    resumen: "Portón corredero y muro revestido en listones de roble con protector UV para intemperie.",
    imagen: IMAGENES.proyectos.portonFachada,
    alt: "Portón y revestimiento de fachada en listones horizontales de roble con protector UV",
    material: "Listones de roble con protector UV",
    dimensiones: "4,5 m frente × 2,1 m alto",
    duracion: "1 semana",
    sector: "La Florida",
    tipoCotizacion: "Puertas, portones o terminaciones",
    garantia: "24 meses en instalación y sellado",
    detalle:
      "Frente residencial renovado con listones horizontales de roble calibrado instalados con separación uniforme sobre bastidor metálico anticorrosivo. Acabado con protector UV satinado que mantiene el tono cálido frente al sol y la lluvia."
  }
];

// /* DEMO: reemplazar */ 3 Comparadores interactivos de Antes y Después
const COMPARADORES = [
  {
    id: "ba1",
    titulo: "Renovación de cocina antigua a estilo nórdico",
    desc: "De gabinetes oscuros y gastados a una cocina luminosa en madera clara, cubierta blanca continua, luz cálida bajo mueble y herrajes de cierre suave.",
    before: IMAGENES.comparadores.cocinaAntes,
    after: IMAGENES.comparadores.cocinaDespues,
    altBefore: "Antes: cocina antigua y oscura con muebles desgastados",
    altAfter: "Después: cocina renovada luminosa en madera clara y cubierta blanca",
    tags: ["Cocinas", "3 semanas", "Madera clara & cubierta blanca"]
  },
  {
    id: "ba2",
    titulo: "Patio de tierra transformado en pérgola y deck",
    desc: "Un patio trasero sin sombra ni pavimento convertido en terraza habitable con deck elevado, pérgola en pino impregnado, barniz marino y luces cálidas.",
    before: IMAGENES.comparadores.patioAntes,
    after: IMAGENES.comparadores.patioDespues,
    altBefore: "Antes: patio vacío sin estructura con suelo de tierra",
    altAfter: "Después: terraza terminada con pérgola y deck de madera",
    tags: ["Exteriores", "12 días", "Pino impregnado"]
  },
  {
    id: "ba3",
    titulo: "Muro vacío a clóset empotrado terminado",
    desc: "Aprovechamiento completo de un muro despejado de dormitorio con clóset de piso a techo, puertas alineadas, cajoneras e iluminación interior cálida.",
    before: IMAGENES.comparadores.closetAntes,
    after: IMAGENES.comparadores.closetDespues,
    altBefore: "Antes: habitación con muro vacío sin muebles",
    altAfter: "Después: clóset empotrado de piso a techo terminado en madera",
    tags: ["Clósets", "10 días", "Cierre suave & LED"]
  }
];

// /* DEMO: reemplazar */ 4 Testimonios de clientes (5 estrellas)
const TESTIMONIOS = [
  {
    texto:
      "El walk-in closet quedó increíble y exactamente como lo imaginamos. Marcelo cumplió el plazo al día y dejó el dormitorio completamente limpio al terminar.",
    autor: "Carolina Soto",
    detalle: "Ñuñoa · Walk-in closet a medida"
  },
  {
    texto:
      "Nos hizo una biblioteca con escritorio empotrado en lenga que parece de revista. Se nota la dedicación en cada unión y lo bien que quedan las terminaciones.",
    autor: "Rodrigo Muñoz",
    detalle: "La Reina · Biblioteca y escritorio"
  },
  {
    texto:
      "Construyó la pérgola y el deck de nuestro patio en menos de dos semanas. Trabajo firme, súper ordenado durante toda la instalación y nos asesoró muy bien con el barniz.",
    autor: "Patricia Vera",
    detalle: "Peñalolén · Pérgola y terraza exterior"
  },
  {
    texto:
      "Renovamos la cocina completa y fue un agrado trabajar con él. Presupuesto claro desde el inicio, puertas perfectamente alineadas y cero sorpresas al final.",
    autor: "Andrés Morales",
    detalle: "Providencia · Renovación completa de cocina"
  }
];

// /* DEMO: reemplazar */ Preguntas frecuentes
const FAQS = [
  {
    q: "¿Cómo puedo pedir una cotización o visita en terreno?",
    a: "Puedes escribir directo por WhatsApp o enviar el formulario con una foto del espacio y medidas aproximadas. Con eso te damos una estimación inicial y coordinamos una visita en Santiago para rectificar medidas exactas."
  },
  {
    q: "¿Cuánto demora un trabajo a medida?",
    a: "Depende del tamaño y del material: un vanitorio o portón toma alrededor de 5 a 7 días, un clóset o pérgola entre 10 y 12 días, y una cocina integral completa alrededor de 3 semanas."
  },
  {
    q: "¿Con qué maderas y tableros trabajas?",
    a: "Trabajo maderas nativas como raulí, lenga y roble, pino impregnado para exteriores, terciado estructural y melamina de alto tráfico, siempre combinados con quincallería de cierre suave."
  },
  {
    q: "¿Los trabajos incluyen garantía?",
    a: "Sí. Todos los trabajos incluyen respaldo post-entrega en ajustes de bisagras, correderas, nivelación y terminaciones de fabricación."
  },
  {
    q: "¿Cómo se coordina el pago y los materiales?",
    a: "Se trabaja con un abono inicial para la compra de materiales y herrajes, y el saldo se paga al finalizar la instalación una vez revisado y aprobado el trabajo."
  }
];
