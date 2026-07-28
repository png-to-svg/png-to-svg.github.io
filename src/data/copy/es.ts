import type { ToolCopy } from '../types';

export const copy: Record<string, ToolCopy> = {
  'png-to-svg': {
    metaTitle: 'Convertidor de PNG a SVG - gratis y en el navegador',
    metaDescription:
      'Convierte PNG a SVG en línea gratis. Vectoriza arte plano en trazados limpios o incrusta la imagen sin pérdidas. Todo funciona en tu navegador, sin subir nada.',
    h1: 'Convertidor de PNG a SVG',
    lead: [
      'Convierte un PNG en un SVG escalable sin instalar nada. Suelta un archivo, elige el modo y descarga el resultado en unos segundos.',
      'Todo el proceso ocurre dentro de tu navegador. La imagen nunca se envía a un servidor, así que incluso el material sensible sigue siendo privado.',
    ],
    sections: [
      {
        h2: 'Dos formas de convertir',
        p: [
          'El trazado vectorial redibuja las formas como trazados SVG reales. Brilla con logotipos, iconos y arte plano, y el resultado se puede recolorear o escalar a cualquier tamaño sin perder calidad.',
          'La incrustación de ráster envuelve los píxeles originales dentro de un SVG. No se redibuja nada, así que las fotos conservan cada detalle. Este modo es sin pérdidas y casi instantáneo.',
        ],
      },
      {
        h2: 'Cuándo elegir un SVG',
        p: [
          'Los archivos vectoriales se mantienen nítidos en cualquier resolución, ideales para webs adaptables, impresión y pantallas de alta densidad. Un solo SVG reemplaza a un montón de tamaños PNG.',
          'Para gráficos sencillos, un SVG suele pesar menos que el PNG original y, al ser texto, se comprime bien y se puede estilizar con CSS.',
        ],
      },
    ],
    faq: [
      {
        q: '¿El convertidor es realmente gratis?',
        a: 'Sí. Sin límites, marcas de agua ni registros. Puedes convertir todos los archivos que quieras.',
      },
      {
        q: '¿Se suben mis archivos a algún sitio?',
        a: 'No. La conversión se ejecuta localmente en tu navegador, así que los datos de la imagen se quedan en tu equipo.',
      },
      {
        q: '¿Por qué mi foto vectorizada se ve como carteles?',
        a: 'El trazado agrupa colores cercanos en zonas planas, lo que conviene a los logotipos y no a las fotos. Para una fotografía usa el modo de incrustación.',
      },
    ],
  },
  'jpg-to-svg': {
    metaTitle: 'Convertidor de JPG a SVG - vectorizador en línea gratis',
    metaDescription:
      'Convierte imágenes JPG y JPEG a SVG gratis. Vectorízalas en trazados editables o incrústalas sin pérdidas. Todo funciona en tu navegador sin subir nada.',
    h1: 'Convertidor de JPG a SVG',
    lead: [
      'Vectoriza un JPG desde el navegador. La herramienta lee un JPG o JPEG y lo traza en contornos limpios o lo envuelve dentro de un SVG sin tocar un solo píxel.',
      'No se sube nada. La conversión se ejecuta en tu dispositivo, lo que la hace rápida y totalmente privada.',
    ],
    sections: [
      {
        h2: 'Trazar o incrustar',
        p: [
          'El modo de trazado está pensado para contenido gráfico. Si tu JPG lleva un logotipo o una ilustración sencilla, el trazado lo reconstruye con formas vectoriales que escalan para siempre.',
          'El modo de incrustación mantiene el JPG tal cual, dentro de un marco SVG. Elígelo cuando necesites un archivo SVG pero no puedas perder detalle, como en una fotografía.',
        ],
      },
      {
        h2: 'Sobre los artefactos del JPG',
        p: [
          'El JPG tiene pérdidas, así que la mayoría de las fotos ya arrastran algo de ruido en los bordes. El trazado puede convertir ese ruido en contornos irregulares.',
          'Para el trazado más limpio, usa un JPG guardado con alta calidad o un gráfico con amplias zonas de color plano.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Cualquier JPG se convierte en un vector limpio?',
        a: 'Los JPG gráficos con colores planos se trazan bien. Las fotos detalladas se manejan mejor con el modo de incrustación, que las mantiene sin pérdidas dentro de un SVG.',
      },
      {
        q: '¿La herramienta vuelve a subir mi foto?',
        a: 'No. El JPG se decodifica y convierte por completo en tu navegador, así que nunca sale de tu dispositivo.',
      },
      {
        q: '¿Qué modo elijo?',
        a: 'Usa el trazado para logotipos y arte plano que vayas a escalar o recolorear, y la incrustación para fotografías o cuando cada píxel importe.',
      },
    ],
  },
  'jpg-to-png': {
    metaTitle: 'Convertidor de JPG a PNG - gratis, sin subir archivos',
    metaDescription:
      'Convierte imágenes JPG y JPEG a PNG gratis. Obtén un PNG sin pérdidas listo para la transparencia y la edición. Funciona sin conexión en tu navegador.',
    h1: 'Convertidor de JPG a PNG',
    lead: [
      'Cambia un JPG o JPEG a PNG en un paso. Suelta la foto, espera un momento y guarda un PNG nuevo que puedes editar o colocar sobre cualquier fondo.',
      'Como funciona en el navegador, no se sube nada y no hay colas de espera.',
    ],
    sections: [
      {
        h2: 'Por qué convertir JPG a PNG',
        p: [
          'El PNG usa compresión sin pérdidas, así que una vez convertida, las ediciones y los guardados posteriores no añaden los bloques que provoca guardar en JPG repetidamente.',
          'El PNG también admite un canal alfa real. Convertir primero te da un formato capaz de guardar transparencia cuando recortes un fondo más adelante.',
        ],
      },
      {
        h2: 'Cómo usarlo',
        p: [
          'Elige el archivo JPG que quieras cambiar. La herramienta lo decodifica, lo dibuja en un lienzo y codifica un PNG que conserva las dimensiones y los colores originales.',
          'Descarga el PNG cuando aparezca. Si necesitas un archivo más ligero, el compresor está a un clic.',
        ],
      },
    ],
    faq: [
      {
        q: '¿El PNG se verá mejor que el JPG?',
        a: 'No añadirá el detalle que el JPG perdió, pero evita más pérdida de calidad en futuras ediciones y guardados.',
      },
      {
        q: '¿El PNG tiene fondo transparente?',
        a: 'La imagen convertida conserva el fondo sólido del JPG. El PNG admite transparencia, así que puedes borrar el fondo después en un editor.',
      },
      {
        q: '¿Hay un límite de tamaño?',
        a: 'El único límite es la memoria de tu dispositivo, porque todo se procesa localmente. Las imágenes muy grandes solo tardan un poco más.',
      },
    ],
  },
  'webp-to-png': {
    metaTitle: 'Convertidor de WebP a PNG - gratis, mantiene la transparencia',
    metaDescription:
      'Convierte imágenes WebP a PNG en línea gratis. Se conserva la transparencia y el archivo se decodifica localmente, así que no se sube nada a un servidor.',
    h1: 'Convertidor de WebP a PNG',
    lead: [
      'Algunas apps y herramientas antiguas todavía rechazan los archivos WebP. Este convertidor pasa un WebP a un PNG compatible en todas partes sin perder la transparencia.',
      'Todo se ejecuta en tu dispositivo, lo que mantiene el proceso rápido y privado.',
    ],
    sections: [
      {
        h2: 'Por qué necesitar PNG en lugar de WebP',
        p: [
          'El WebP es eficiente en la web, pero no todos los programas lo leen. El software de diseño, los editores de documentos y algunas apps de mensajería esperan PNG.',
          'Convertir a PNG te da un archivo que se abre casi en cualquier sitio, con el canal alfa incluido para que los recortes se vean limpios.',
        ],
      },
      {
        h2: 'Cómo usarlo',
        p: [
          'Suelta una imagen WebP. El navegador la decodifica, incluida la transparencia, y vuelve a codificar un PNG sin pérdidas a la misma resolución.',
          'Guarda el PNG enseguida y comprímelo después si quieres una descarga más pequeña.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Conserva la transparencia?',
        a: 'Sí. Las zonas transparentes del WebP pasan a ser zonas transparentes del PNG.',
      },
      {
        q: '¿Admite WebP animado?',
        a: 'Convierte el primer fotograma a un PNG fijo. Para animación necesitarías una herramienta de GIF o APNG.',
      },
      {
        q: '¿La conversión es sin pérdidas?',
        a: 'La codificación PNG es sin pérdidas. Si el WebP de origen ya tenía pérdidas, esa pérdida permanece, pero no se añade nada nuevo.',
      },
    ],
  },
  'svg-compressor': {
    metaTitle: 'Compresor de SVG - optimiza y minifica SVG gratis',
    metaDescription:
      'Comprime archivos SVG en línea gratis. Elimina metadatos de editores, comentarios y espacios, y redondea coordenadas grandes. Funciona en el navegador.',
    h1: 'Compresor de SVG',
    lead: [
      'Los archivos vectoriales exportados desde editores de diseño cargan mucho peso oculto. Este compresor lo limpia y devuelve un SVG más ligero que se ve igual.',
      'La optimización se ejecuta localmente, así que tu marcado nunca se sube.',
    ],
    sections: [
      {
        h2: 'Qué se elimina',
        p: [
          'Se quitan los comentarios de editor, los bloques de metadatos y los espacios de nombres sin uso, ya que los navegadores los ignoran. Los espacios sobrantes entre etiquetas se colapsan.',
          'Los números de coordenadas largos se redondean a una precisión razonable, y solo eso ya recorta buena parte del tamaño en trazados detallados.',
        ],
      },
      {
        h2: 'Cómo usarlo',
        p: [
          'Suelta un SVG y la versión limpia aparece junto al original con el ahorro de tamaño en porcentaje.',
          'Descarga el archivo optimizado o pega el resultado en tu código. El resultado visual es idéntico al original.',
        ],
      },
    ],
    faq: [
      {
        q: '¿La compresión cambia el aspecto del SVG?',
        a: 'No. Solo se elimina lo que no afecta al renderizado y las coordenadas se redondean dentro de una precisión segura.',
      },
      {
        q: '¿Puede romper mis animaciones o scripts?',
        a: 'Los estilos en línea y los IDs se conservan, así que la mayoría de las animaciones sobreviven. Guarda siempre el original como copia de seguridad.',
      },
      {
        q: '¿Cuánto se reducirá mi archivo?',
        a: 'Depende del origen. Los archivos de apps de diseño suelen encoger un tercio o más, mientras que los SVG ya ordenados cambian poco.',
      },
    ],
  },
  'png-compressor': {
    metaTitle: 'Compresor de PNG - reduce el tamaño de PNG gratis',
    metaDescription:
      'Comprime imágenes PNG en línea gratis. Reduce el tamaño con un control de calidad ajustable manteniendo la transparencia. Todo funciona en tu navegador.',
    h1: 'Compresor de PNG',
    lead: [
      'Los PNG grandes ralentizan las páginas y llenan el almacenamiento. Este compresor reduce el tamaño y te deja decidir cuánta calidad cambias por peso.',
      'La imagen se procesa en tu dispositivo, así que nunca se envía a ningún sitio.',
    ],
    sections: [
      {
        h2: 'Cómo funciona la compresión aquí',
        p: [
          'Un control de calidad regula el equilibrio entre tamaño y fidelidad. Los valores altos se mantienen cerca del original y los bajos reducen la paleta para apretar más el archivo.',
          'La transparencia se conserva en todo momento, así que los logotipos y los recortes mantienen sus bordes limpios.',
        ],
      },
      {
        h2: 'Cómo usarlo',
        p: [
          'Suelta un PNG, ajusta la calidad si quieres y observa cómo se actualiza el ahorro. La vista previa te deja comprobar que el resultado sigue bien.',
          'Cuando estés conforme, descarga el PNG más pequeño. Puedes probar otra calidad sin recargar la página.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Conserva la transparencia?',
        a: 'Sí. El canal alfa se conserva, así que los fondos transparentes siguen transparentes.',
      },
      {
        q: '¿Por qué a veces el archivo comprimido es mayor?',
        a: 'Los PNG fotográficos con millones de colores se resisten a la compresión. Para esos, un JPG o WebP suele ser mejor formato de destino.',
      },
      {
        q: '¿La pérdida de calidad es reversible?',
        a: 'No, la compresión descarta datos para ahorrar espacio. Guarda el original por si luego necesitas la calidad completa.',
      },
    ],
  },
  'jpg-compressor': {
    metaTitle: 'Compresor de JPG - reduce el tamaño de JPEG gratis',
    metaDescription:
      'Comprime fotos JPG y JPEG en línea gratis. Usa un control de calidad para equilibrar tamaño y nitidez. Funciona en tu navegador sin subir nada y sin límites.',
    h1: 'Compresor de JPG',
    lead: [
      'Las fotos que salen de una cámara o un teléfono pesan más de lo que la web necesita. Este compresor recorta un JPG a un tamaño que carga rápido y sigue viéndose bien.',
      'El procesamiento ocurre localmente, así que tus fotos se quedan en tu dispositivo.',
    ],
    sections: [
      {
        h2: 'Encontrar el equilibrio',
        p: [
          'El JPG tiene pérdidas, lo que significa que los archivos más pequeños ceden algo de detalle. El control de calidad pone ese cambio en tus manos.',
          'Para la mayoría de las imágenes web, un valor medio o alto quita peso que nunca notarás y mantiene suaves los bordes y los tonos de piel.',
        ],
      },
      {
        h2: 'Cómo usarlo',
        p: [
          'Suelta un JPG y fija la calidad. El ahorro de tamaño y la vista previa se actualizan para que juzgues el resultado antes de guardar.',
          'Descarga el JPG más ligero cuando se vea bien. Ajusta y repite tantas veces como quieras sin coste.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuánto debo reducir?',
        a: 'Para la web, busca la calidad más baja que aún se vea limpia en tu pantalla. Alrededor de tres cuartos de calidad es un punto habitual.',
      },
      {
        q: '¿Comprimir dos veces daña la imagen?',
        a: 'Los guardados con pérdidas se acumulan, así que comprime una vez desde el original en lugar de recomprimir un archivo ya comprimido.',
      },
      {
        q: '¿Elimina los metadatos de la foto?',
        a: 'La recodificación descarta la mayoría de los datos incrustados, como la información de la cámara, lo que ayuda a la privacidad y recorta algo de tamaño.',
      },
    ],
  },
};
