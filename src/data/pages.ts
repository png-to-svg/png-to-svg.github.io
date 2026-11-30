import type { Locale } from '../consts';

export type InfoKey = 'contact' | 'privacy' | 'terms';

export interface InfoSection {
  h2?: string;
  p: string[];
}
export interface InfoContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: InfoSection[];
}

export const pageSlugs: Record<InfoKey, string> = {
  contact: 'contact',
  privacy: 'privacy-policy',
  terms: 'terms-of-use',
};

export const pages: Record<InfoKey, Record<Locale, InfoContent>> = {
  contact: {
    en: {
      metaTitle: 'Contact us',
      metaDescription: 'Contact the PNG to SVG team with questions, bug reports or suggestions about the free image conversion and compression tools.',
      h1: 'Contact us',
      lead: 'We are glad you are here. If you have a question, a bug report or an idea for a new tool, we would like to hear it.',
      sections: [
        {
          h2: 'How to reach us',
          p: [
            'The quickest way to get a useful answer is to describe what you were doing, what you expected, and what happened instead. A sample file or a screenshot helps a lot when something looks off.',
            'We read every message, though replies can take a little time. Feature suggestions are always welcome and often shape what we build next.',
          ],
        },
        {
          h2: 'Before you write',
          p: [
            'Many questions are already answered on the tool pages themselves, where each converter has a short guide and a list of common questions. It is worth a quick look first.',
          ],
        },
      ],
    },
    ru: {
      metaTitle: 'Свяжитесь с нами',
      metaDescription: 'Свяжитесь с командой PNG to SVG, чтобы задать вопрос, сообщить об ошибке или предложить улучшение конвертера и других инструментов.',
      h1: 'Свяжитесь с нами',
      lead: 'Мы рады, что вы здесь. Если у вас есть вопрос, сообщение об ошибке или идея нового инструмента, мы хотим об этом услышать.',
      sections: [
        {
          h2: 'Как с нами связаться',
          p: [
            'Быстрее всего получить полезный ответ, если описать, что вы делали, чего ожидали и что произошло вместо этого. Пример файла или скриншот сильно помогает, когда что-то выглядит не так.',
            'Мы читаем каждое сообщение, хотя ответ может занять немного времени. Предложения по функциям всегда приветствуются и часто определяют, что мы сделаем дальше.',
          ],
        },
        {
          h2: 'Перед тем как написать',
          p: [
            'На многие вопросы уже есть ответы на самих страницах инструментов, где у каждого конвертера есть краткий гайд и список частых вопросов. Стоит сначала заглянуть туда.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Contáctanos',
      metaDescription: 'Contacta con el equipo de PNG to SVG para hacer preguntas, informar de errores o sugerir mejoras para las herramientas de imagen.',
      h1: 'Contáctanos',
      lead: 'Nos alegra que estés aquí. Si tienes una pregunta, un informe de error o una idea para una herramienta nueva, queremos escucharla.',
      sections: [
        {
          h2: 'Cómo localizarnos',
          p: [
            'La forma más rápida de recibir una respuesta útil es describir qué hacías, qué esperabas y qué ocurrió en su lugar. Un archivo de ejemplo o una captura ayudan mucho cuando algo se ve mal.',
            'Leemos cada mensaje, aunque las respuestas pueden tardar un poco. Las sugerencias de funciones siempre son bienvenidas y a menudo guían lo que construimos después.',
          ],
        },
        {
          h2: 'Antes de escribir',
          p: [
            'Muchas preguntas ya se responden en las propias páginas de las herramientas, donde cada convertidor tiene una guía breve y una lista de preguntas comunes. Vale la pena mirar primero.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Kontakt',
      metaDescription: 'Kontaktiere das Team von PNG to SVG bei Fragen, Fehlermeldungen oder Vorschlägen zu den kostenlosen Konvertern und Bildkompressoren.',
      h1: 'Kontakt',
      lead: 'Schön, dass du hier bist. Wenn du eine Frage, einen Fehlerbericht oder eine Idee für ein neues Werkzeug hast, möchten wir davon hören.',
      sections: [
        {
          h2: 'So erreichst du uns',
          p: [
            'Am schnellsten bekommst du eine nützliche Antwort, wenn du beschreibst, was du getan hast, was du erwartet hast und was stattdessen passiert ist. Eine Beispieldatei oder ein Screenshot hilft sehr.',
            'Wir lesen jede Nachricht, auch wenn Antworten etwas dauern können. Funktionswünsche sind stets willkommen und prägen oft, was wir als Nächstes bauen.',
          ],
        },
        {
          h2: 'Bevor du schreibst',
          p: [
            'Viele Fragen sind bereits auf den Werkzeugseiten beantwortet, wo jeder Konverter eine kurze Anleitung und häufige Fragen hat. Ein kurzer Blick lohnt sich zuerst.',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Contactez-nous',
      metaDescription: 'Contactez l’équipe de PNG to SVG pour poser une question, signaler un problème ou proposer une amélioration des outils de conversion.',
      h1: 'Contactez-nous',
      lead: 'Nous sommes ravis de votre visite. Si vous avez une question, un rapport de bug ou une idée de nouvel outil, nous aimerions l entendre.',
      sections: [
        {
          h2: 'Comment nous joindre',
          p: [
            'Le plus rapide pour obtenir une réponse utile est de décrire ce que vous faisiez, ce que vous attendiez et ce qui s est passé à la place. Un fichier d exemple ou une capture aide beaucoup.',
            'Nous lisons chaque message, même si les réponses peuvent prendre un peu de temps. Les suggestions de fonctions sont toujours bienvenues et guident souvent la suite.',
          ],
        },
        {
          h2: 'Avant d écrire',
          p: [
            'Beaucoup de questions trouvent déjà réponse sur les pages des outils, où chaque convertisseur propose un guide court et une liste de questions fréquentes. Un coup d oeil vaut la peine.',
          ],
        },
      ],
    },
  },
  privacy: {
    en: {
      metaTitle: 'Privacy Policy',
      metaDescription: 'Learn how PNG to SVG handles your data and why images stay on your device when you convert or compress them in your browser.',
      h1: 'Privacy Policy',
      lead: 'This site is built around a simple principle. Your images are yours, and they stay on your device.',
      sections: [
        {
          h2: 'Your files',
          p: [
            'Every conversion and compression runs locally in your browser. The images you drop in are never uploaded to a server, never stored by us, and never seen by anyone else.',
            'When you close the tab, the working data is gone. Nothing about your files is transmitted, logged or retained.',
          ],
        },
        {
          h2: 'What is stored on your device',
          p: [
            'The only thing this site remembers is your theme choice, kept in your browser local storage so the page loads in light or dark mode as you prefer. You can clear it at any time through your browser settings.',
          ],
        },
        {
          h2: 'Hosting and analytics',
          p: [
            'Like any website, the host that serves these pages may record standard technical information such as the requesting address and browser type in its access logs. This is used to keep the service running and secure.',
            'If analytics are added in the future, they will be limited to aggregate, non personal usage data, and this page will be updated to describe them.',
          ],
        },
        {
          h2: 'Changes',
          p: [
            'If this policy changes, the updated version will appear on this page. Continuing to use the site after a change means you accept the revised policy.',
          ],
        },
      ],
    },
    ru: {
      metaTitle: 'Политика конфиденциальности',
      metaDescription: 'Узнайте, как PNG to SVG обращается с вашими данными и почему при конвертации и сжатии файлы остаются на вашем устройстве.',
      h1: 'Политика конфиденциальности',
      lead: 'Этот сайт построен на простом принципе. Ваши изображения принадлежат вам и остаются на вашем устройстве.',
      sections: [
        {
          h2: 'Ваши файлы',
          p: [
            'Каждая конвертация и сжатие выполняются локально в браузере. Загруженные изображения никогда не отправляются на сервер, не хранятся у нас и не видны никому другому.',
            'Когда вы закрываете вкладку, рабочие данные исчезают. Ничего о ваших файлах не передаётся, не логируется и не сохраняется.',
          ],
        },
        {
          h2: 'Что хранится на вашем устройстве',
          p: [
            'Единственное, что запоминает сайт, - это выбор темы, который хранится в локальном хранилище браузера, чтобы страница открывалась в светлом или тёмном режиме по вашему предпочтению. Его можно очистить в настройках браузера в любой момент.',
          ],
        },
        {
          h2: 'Хостинг и аналитика',
          p: [
            'Как и любой сайт, хостинг, отдающий эти страницы, может записывать стандартную техническую информацию, например адрес запроса и тип браузера, в журналы доступа. Это нужно для работы и безопасности сервиса.',
            'Если в будущем добавится аналитика, она будет ограничена агрегированными, обезличенными данными об использовании, и эта страница будет обновлена с их описанием.',
          ],
        },
        {
          h2: 'Изменения',
          p: [
            'Если политика изменится, обновлённая версия появится на этой странице. Продолжение использования сайта после изменения означает согласие с новой редакцией.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Política de privacidad',
      metaDescription: 'Descubre cómo PNG to SVG trata tus datos y por qué las imágenes permanecen en tu dispositivo al convertirlas o comprimirlas.',
      h1: 'Política de privacidad',
      lead: 'Este sitio se basa en un principio simple. Tus imágenes son tuyas y permanecen en tu dispositivo.',
      sections: [
        {
          h2: 'Tus archivos',
          p: [
            'Cada conversión y compresión se ejecuta localmente en tu navegador. Las imágenes que sueltas nunca se suben a un servidor, nunca las guardamos y nadie más las ve.',
            'Cuando cierras la pestaña, los datos de trabajo desaparecen. Nada sobre tus archivos se transmite, registra ni conserva.',
          ],
        },
        {
          h2: 'Qué se guarda en tu dispositivo',
          p: [
            'Lo único que recuerda este sitio es tu elección de tema, guardada en el almacenamiento local del navegador para que la página cargue en modo claro u oscuro según prefieras. Puedes borrarlo cuando quieras desde los ajustes del navegador.',
          ],
        },
        {
          h2: 'Alojamiento y analítica',
          p: [
            'Como cualquier web, el servidor que entrega estas páginas puede registrar información técnica estándar, como la dirección de la solicitud y el tipo de navegador, en sus registros de acceso. Sirve para mantener el servicio en marcha y seguro.',
            'Si en el futuro se añade analítica, se limitará a datos de uso agregados y no personales, y esta página se actualizará para describirla.',
          ],
        },
        {
          h2: 'Cambios',
          p: [
            'Si esta política cambia, la versión actualizada aparecerá en esta página. Seguir usando el sitio tras un cambio implica que aceptas la política revisada.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Datenschutzerklärung',
      metaDescription: 'Erfahre, wie PNG to SVG mit deinen Daten umgeht und warum deine Bilder beim Konvertieren und Komprimieren auf deinem Gerät bleiben.',
      h1: 'Datenschutzerklärung',
      lead: 'Diese Seite folgt einem einfachen Grundsatz. Deine Bilder gehören dir und bleiben auf deinem Gerät.',
      sections: [
        {
          h2: 'Deine Dateien',
          p: [
            'Jede Umwandlung und Komprimierung läuft lokal in deinem Browser. Die abgelegten Bilder werden nie auf einen Server geladen, nie von uns gespeichert und von niemandem sonst gesehen.',
            'Wenn du den Tab schließt, sind die Arbeitsdaten weg. Nichts über deine Dateien wird übertragen, protokolliert oder aufbewahrt.',
          ],
        },
        {
          h2: 'Was auf deinem Gerät gespeichert wird',
          p: [
            'Das Einzige, was diese Seite sich merkt, ist deine Themenwahl, gespeichert im lokalen Speicher des Browsers, damit die Seite im hellen oder dunklen Modus lädt. Du kannst das jederzeit in den Browsereinstellungen löschen.',
          ],
        },
        {
          h2: 'Hosting und Analyse',
          p: [
            'Wie jede Website kann der Host, der diese Seiten ausliefert, technische Standardinformationen wie Anfrageadresse und Browsertyp in seinen Zugriffsprotokollen erfassen. Das dient dem Betrieb und der Sicherheit des Dienstes.',
            'Falls künftig Analyse hinzukommt, beschränkt sie sich auf aggregierte, nicht personenbezogene Nutzungsdaten, und diese Seite wird entsprechend ergänzt.',
          ],
        },
        {
          h2: 'Änderungen',
          p: [
            'Ändert sich diese Erklärung, erscheint die aktualisierte Fassung auf dieser Seite. Die weitere Nutzung nach einer Änderung bedeutet, dass du die überarbeitete Fassung akzeptierst.',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Politique de confidentialité',
      metaDescription: 'Découvrez comment PNG to SVG traite vos données et pourquoi vos images restent sur votre appareil lors de la conversion ou de la compression.',
      h1: 'Politique de confidentialité',
      lead: 'Ce site repose sur un principe simple. Vos images vous appartiennent et restent sur votre appareil.',
      sections: [
        {
          h2: 'Vos fichiers',
          p: [
            'Chaque conversion et compression s exécute localement dans votre navigateur. Les images déposées ne sont jamais envoyées à un serveur, jamais stockées par nous et jamais vues par quiconque.',
            'Quand vous fermez l onglet, les données de travail disparaissent. Rien sur vos fichiers n est transmis, journalisé ou conservé.',
          ],
        },
        {
          h2: 'Ce qui est stocké sur votre appareil',
          p: [
            'La seule chose que ce site retient est votre choix de thème, gardé dans le stockage local du navigateur pour que la page se charge en mode clair ou sombre. Vous pouvez l effacer à tout moment dans les réglages du navigateur.',
          ],
        },
        {
          h2: 'Hébergement et analyse',
          p: [
            'Comme tout site, l hébergeur qui sert ces pages peut enregistrer des informations techniques standard, comme l adresse de la requête et le type de navigateur, dans ses journaux d accès. Cela sert au fonctionnement et à la sécurité du service.',
            'Si une analyse est ajoutée à l avenir, elle se limitera à des données d usage agrégées et non personnelles, et cette page sera mise à jour pour la décrire.',
          ],
        },
        {
          h2: 'Modifications',
          p: [
            'Si cette politique change, la version mise à jour apparaîtra sur cette page. Continuer à utiliser le site après un changement vaut acceptation de la version révisée.',
          ],
        },
      ],
    },
  },
  terms: {
    en: {
      metaTitle: 'Terms of Use',
      metaDescription: 'Read the terms for using PNG to SVG, including the conditions that apply to its free browser-based image converters and compressors.',
      h1: 'Terms of Use',
      lead: 'By using this site you agree to the terms below. They are meant to be fair and easy to follow.',
      sections: [
        {
          h2: 'Use of the tools',
          p: [
            'The converters and compressors are provided free of charge for personal and commercial use. You are responsible for having the right to convert or edit the files you process.',
            'Please do not use the site to handle content that is illegal or that infringes the rights of others.',
          ],
        },
        {
          h2: 'No warranty',
          p: [
            'The tools are offered as is, without guarantees of any kind. While they are built with care, we cannot promise that every file will convert perfectly or that the service will always be available.',
            'Keep a backup of your original files. We are not liable for any loss or damage that results from using the site.',
          ],
        },
        {
          h2: 'Intellectual property',
          p: [
            'The files you convert remain entirely yours. The site name, design and code belong to their respective owners and may not be copied without permission.',
          ],
        },
        {
          h2: 'Changes to these terms',
          p: [
            'These terms may be updated from time to time. The current version always lives on this page, and continued use means you accept it.',
          ],
        },
      ],
    },
    ru: {
      metaTitle: 'Условия использования',
      metaDescription: 'Прочитайте условия использования PNG to SVG и бесплатных инструментов для конвертации, векторизации и сжатия изображений в браузере.',
      h1: 'Условия использования',
      lead: 'Используя этот сайт, вы соглашаетесь с приведёнными ниже условиями. Они задуманы честными и понятными.',
      sections: [
        {
          h2: 'Использование инструментов',
          p: [
            'Конвертеры и компрессоры предоставляются бесплатно для личного и коммерческого использования. Вы отвечаете за наличие прав на конвертацию и редактирование обрабатываемых файлов.',
            'Пожалуйста, не используйте сайт для работы с контентом, который незаконен или нарушает права других.',
          ],
        },
        {
          h2: 'Без гарантий',
          p: [
            'Инструменты предоставляются как есть, без каких-либо гарантий. Они сделаны с заботой, но мы не можем обещать, что каждый файл сконвертируется идеально или что сервис всегда будет доступен.',
            'Храните резервную копию оригиналов. Мы не несём ответственности за потери или ущерб от использования сайта.',
          ],
        },
        {
          h2: 'Интеллектуальная собственность',
          p: [
            'Файлы, которые вы конвертируете, полностью остаются вашими. Название, дизайн и код сайта принадлежат их владельцам и не могут копироваться без разрешения.',
          ],
        },
        {
          h2: 'Изменения условий',
          p: [
            'Эти условия могут время от времени обновляться. Актуальная версия всегда находится на этой странице, и продолжение использования означает согласие с ней.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Términos de uso',
      metaDescription: 'Consulta las condiciones de uso de PNG to SVG y de sus herramientas gratuitas de conversión y compresión de imágenes en el navegador.',
      h1: 'Términos de uso',
      lead: 'Al usar este sitio aceptas los términos siguientes. Buscan ser justos y fáciles de seguir.',
      sections: [
        {
          h2: 'Uso de las herramientas',
          p: [
            'Los conversores y compresores se ofrecen gratis para uso personal y comercial. Eres responsable de tener derecho a convertir o editar los archivos que procesas.',
            'Por favor, no uses el sitio para manejar contenido ilegal o que infrinja los derechos de otros.',
          ],
        },
        {
          h2: 'Sin garantía',
          p: [
            'Las herramientas se ofrecen tal cual, sin garantías de ningún tipo. Aunque están hechas con cuidado, no podemos prometer que cada archivo se convierta a la perfección ni que el servicio esté siempre disponible.',
            'Guarda una copia de tus archivos originales. No somos responsables de ninguna pérdida o daño derivado del uso del sitio.',
          ],
        },
        {
          h2: 'Propiedad intelectual',
          p: [
            'Los archivos que conviertes siguen siendo enteramente tuyos. El nombre, el diseño y el código del sitio pertenecen a sus titulares y no pueden copiarse sin permiso.',
          ],
        },
        {
          h2: 'Cambios en los términos',
          p: [
            'Estos términos pueden actualizarse de vez en cuando. La versión vigente siempre está en esta página, y seguir usando el sitio implica aceptarla.',
          ],
        },
      ],
    },
    de: {
      metaTitle: 'Nutzungsbedingungen',
      metaDescription: 'Lies die Nutzungsbedingungen für PNG to SVG und die kostenlosen Werkzeuge zum Konvertieren und Komprimieren von Bildern im Browser.',
      h1: 'Nutzungsbedingungen',
      lead: 'Mit der Nutzung dieser Seite stimmst du den folgenden Bedingungen zu. Sie sollen fair und leicht verständlich sein.',
      sections: [
        {
          h2: 'Nutzung der Werkzeuge',
          p: [
            'Die Konverter und Kompressoren werden kostenlos für private und kommerzielle Nutzung bereitgestellt. Du bist dafür verantwortlich, das Recht zu haben, die verarbeiteten Dateien umzuwandeln oder zu bearbeiten.',
            'Bitte nutze die Seite nicht für Inhalte, die rechtswidrig sind oder Rechte anderer verletzen.',
          ],
        },
        {
          h2: 'Keine Gewährleistung',
          p: [
            'Die Werkzeuge werden ohne jede Gewähr angeboten, so wie sie sind. Sie sind mit Sorgfalt gebaut, aber wir können nicht versprechen, dass jede Datei perfekt umwandelt oder der Dienst stets verfügbar ist.',
            'Bewahre eine Sicherung deiner Originaldateien auf. Für Verluste oder Schäden aus der Nutzung der Seite haften wir nicht.',
          ],
        },
        {
          h2: 'Geistiges Eigentum',
          p: [
            'Die Dateien, die du umwandelst, bleiben vollständig deine. Name, Design und Code der Seite gehören ihren jeweiligen Inhabern und dürfen nicht ohne Erlaubnis kopiert werden.',
          ],
        },
        {
          h2: 'Änderungen dieser Bedingungen',
          p: [
            'Diese Bedingungen können von Zeit zu Zeit aktualisiert werden. Die aktuelle Fassung steht stets auf dieser Seite, und die weitere Nutzung bedeutet Zustimmung.',
          ],
        },
      ],
    },
    fr: {
      metaTitle: 'Conditions d utilisation',
      metaDescription: 'Consultez les conditions d’utilisation de PNG to SVG et de ses outils gratuits de conversion et de compression d’images dans le navigateur.',
      h1: 'Conditions d utilisation',
      lead: 'En utilisant ce site, vous acceptez les conditions ci-dessous. Elles se veulent justes et faciles à suivre.',
      sections: [
        {
          h2: 'Usage des outils',
          p: [
            'Les convertisseurs et compresseurs sont fournis gratuitement pour un usage personnel et commercial. Vous êtes responsable d avoir le droit de convertir ou modifier les fichiers que vous traitez.',
            'Merci de ne pas utiliser le site pour du contenu illégal ou portant atteinte aux droits d autrui.',
          ],
        },
        {
          h2: 'Aucune garantie',
          p: [
            'Les outils sont fournis tels quels, sans garantie d aucune sorte. Ils sont conçus avec soin, mais nous ne pouvons pas promettre que chaque fichier se convertira parfaitement ni que le service sera toujours disponible.',
            'Gardez une sauvegarde de vos fichiers d origine. Nous ne sommes pas responsables des pertes ou dommages résultant de l usage du site.',
          ],
        },
        {
          h2: 'Propriété intellectuelle',
          p: [
            'Les fichiers que vous convertissez restent entièrement les vôtres. Le nom, le design et le code du site appartiennent à leurs propriétaires et ne peuvent être copiés sans autorisation.',
          ],
        },
        {
          h2: 'Modifications de ces conditions',
          p: [
            'Ces conditions peuvent être mises à jour de temps à autre. La version en vigueur figure toujours sur cette page, et l usage continu vaut acceptation.',
          ],
        },
      ],
    },
  },
};
