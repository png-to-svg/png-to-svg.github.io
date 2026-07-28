import type { ToolCopy } from '../types';

export const copy: Record<string, ToolCopy> = {
  'png-to-svg': {
    metaTitle: 'Convertisseur PNG en SVG - gratuit et dans le navigateur',
    metaDescription:
      'Convertissez PNG en SVG en ligne gratuitement. Vectorisez les images plates en tracés nets ou intégrez l image sans perte. Tout se passe dans le navigateur, sans envoi.',
    h1: 'Convertisseur PNG en SVG',
    lead: [
      'Transformez un PNG en SVG évolutif sans rien installer. Déposez un fichier, choisissez le mode et téléchargez le résultat en quelques secondes.',
      'Tout le traitement se déroule dans votre navigateur. L image n est jamais envoyée à un serveur, donc même un visuel sensible reste privé.',
    ],
    sections: [
      {
        h2: 'Deux façons de convertir',
        p: [
          'Le tracé vectoriel redessine les formes en véritables chemins SVG. Il excelle avec les logos, icônes et images plates, et le résultat se recolore ou s agrandit sans perte de qualité.',
          'L intégration du raster place les pixels d origine dans un conteneur SVG. Rien n est redessiné, donc les photos gardent chaque détail. Ce mode est sans perte et quasi instantané.',
        ],
      },
      {
        h2: 'Quand choisir un SVG',
        p: [
          'Les fichiers vectoriels restent nets à toute résolution, parfaits pour les sites adaptatifs, l impression et les écrans à haute densité. Un seul SVG remplace une pile de tailles PNG.',
          'Pour un graphisme simple, un SVG pèse souvent moins que le PNG d origine, et comme c est du texte il se compresse bien et se stylise en CSS.',
        ],
      },
    ],
    faq: [
      {
        q: 'Le convertisseur est-il vraiment gratuit ?',
        a: 'Oui. Aucune limite, aucun filigrane, aucune inscription. Vous pouvez convertir autant de fichiers que vous voulez.',
      },
      {
        q: 'Mes fichiers sont-ils envoyés quelque part ?',
        a: 'Non. La conversion s exécute localement dans votre navigateur, donc les données de l image restent sur votre appareil.',
      },
      {
        q: 'Pourquoi ma photo vectorisée semble-t-elle en aplats ?',
        a: 'Le tracé regroupe les couleurs proches en zones plates, ce qui convient aux logos et non aux photos. Pour une photo, choisissez le mode intégration.',
      },
    ],
  },
  'jpg-to-svg': {
    metaTitle: 'Convertisseur JPG en SVG - vectoriseur en ligne gratuit',
    metaDescription:
      'Convertissez les images JPG et JPEG en SVG gratuitement. Vectorisez-les en tracés modifiables ou intégrez-les sans perte. Tout se passe dans le navigateur.',
    h1: 'Convertisseur JPG en SVG',
    lead: [
      'Vectorisez un JPG directement dans le navigateur. L outil lit un JPG ou JPEG puis le trace en chemins nets ou l enveloppe dans un SVG sans toucher un pixel.',
      'Rien n est envoyé. La conversion s exécute sur votre appareil, ce qui la rend rapide et totalement privée.',
    ],
    sections: [
      {
        h2: 'Tracer ou intégrer',
        p: [
          'Le mode tracé est fait pour le contenu graphique. Si votre JPG contient un logo ou une illustration simple, le tracé le reconstruit à partir de formes vectorielles qui s agrandissent à l infini.',
          'Le mode intégration garde le JPG tel quel, dans un cadre SVG. Choisissez-le lorsqu il vous faut un fichier SVG sans perdre de détail, comme pour une photo.',
        ],
      },
      {
        h2: 'À propos des artefacts JPG',
        p: [
          'Le JPG est avec perte, donc la plupart des photos portent déjà un léger bruit sur les bords. Le tracé peut transformer ce bruit en contours irréguliers.',
          'Pour le tracé le plus net, préférez un JPG enregistré en haute qualité ou un graphisme avec de larges zones de couleur unie.',
        ],
      },
    ],
    faq: [
      {
        q: 'Tout JPG devient-il un vecteur net ?',
        a: 'Les JPG graphiques à couleurs plates se tracent bien. Les photos détaillées se traitent mieux en mode intégration, qui les garde sans perte dans un SVG.',
      },
      {
        q: 'L outil renvoie-t-il ma photo ?',
        a: 'Non. Le JPG est décodé et converti entièrement dans le navigateur, donc il ne quitte jamais votre appareil.',
      },
      {
        q: 'Quel mode choisir ?',
        a: 'Le tracé pour les logos et images plates à agrandir ou recolorer, l intégration pour les photos ou quand chaque pixel compte.',
      },
    ],
  },
  'jpg-to-png': {
    metaTitle: 'Convertisseur JPG en PNG - gratuit, sans envoi',
    metaDescription:
      'Convertissez les images JPG et JPEG en PNG gratuitement. Obtenez un PNG sans perte prêt pour la transparence et l édition. Fonctionne hors ligne dans le navigateur.',
    h1: 'Convertisseur JPG en PNG',
    lead: [
      'Changez un JPG ou JPEG en PNG en une étape. Déposez la photo, patientez un instant et enregistrez un PNG neuf à éditer ou à poser sur n importe quel fond.',
      'Comme tout se passe dans le navigateur, rien n est envoyé et il n y a pas de file d attente.',
    ],
    sections: [
      {
        h2: 'Pourquoi convertir JPG en PNG',
        p: [
          'Le PNG utilise une compression sans perte, donc une fois converti, les éditions et enregistrements suivants n ajoutent pas les blocs que provoque l enregistrement répété en JPG.',
          'Le PNG gère aussi un vrai canal alpha. Convertir d abord vous donne un format capable de conserver la transparence quand vous détourerez un fond plus tard.',
        ],
      },
      {
        h2: 'Comment l utiliser',
        p: [
          'Choisissez le fichier JPG à changer. L outil le décode, le dessine sur un canevas et encode un PNG qui conserve les dimensions et les couleurs d origine.',
          'Téléchargez le PNG dès qu il apparaît. Si vous voulez un fichier plus léger, le compresseur est à un clic.',
        ],
      },
    ],
    faq: [
      {
        q: 'Le PNG sera-t-il plus beau que le JPG ?',
        a: 'Il n ajoutera pas le détail que le JPG a perdu, mais il évite toute nouvelle perte de qualité lors des futures éditions.',
      },
      {
        q: 'Le PNG a-t-il un fond transparent ?',
        a: 'L image convertie garde le fond plein du JPG. Le PNG peut stocker la transparence, donc vous pourrez effacer le fond ensuite dans un éditeur.',
      },
      {
        q: 'Y a-t-il une limite de taille ?',
        a: 'La seule limite est la mémoire de votre appareil, car tout est traité localement. Les très grandes images prennent juste un peu plus de temps.',
      },
    ],
  },
  'webp-to-png': {
    metaTitle: 'Convertisseur WebP en PNG - gratuit, garde la transparence',
    metaDescription:
      'Convertissez les images WebP en PNG en ligne gratuitement. La transparence est conservée et le fichier est décodé localement, donc rien n est envoyé à un serveur.',
    h1: 'Convertisseur WebP en PNG',
    lead: [
      'Certaines applis et anciens outils refusent encore les fichiers WebP. Ce convertisseur transforme un WebP en PNG largement compatible tout en gardant la transparence.',
      'Tout s exécute sur votre appareil, ce qui rend le processus rapide et privé.',
    ],
    sections: [
      {
        h2: 'Pourquoi un PNG plutôt qu un WebP',
        p: [
          'Le WebP est efficace sur le web, mais tous les programmes ne le lisent pas. Les logiciels de design, les éditeurs de documents et certaines messageries attendent du PNG.',
          'Convertir en PNG donne un fichier qui s ouvre presque partout, avec le canal alpha repris pour que les détourages restent nets.',
        ],
      },
      {
        h2: 'Comment l utiliser',
        p: [
          'Déposez une image WebP. Le navigateur la décode, transparence comprise, et réencode un PNG sans perte à la même résolution.',
          'Enregistrez le PNG aussitôt, puis compressez-le si vous voulez un téléchargement plus petit.',
        ],
      },
    ],
    faq: [
      {
        q: 'Conserve-t-il la transparence ?',
        a: 'Oui. Les zones transparentes du WebP deviennent des zones transparentes du PNG.',
      },
      {
        q: 'Gère-t-il le WebP animé ?',
        a: 'Il convertit la première image en PNG fixe. Pour l animation, il vous faudrait un outil GIF ou APNG.',
      },
      {
        q: 'La conversion est-elle sans perte ?',
        a: 'L encodage PNG est sans perte. Si le WebP source était déjà avec perte, cette perte demeure, mais rien de nouveau n est ajouté.',
      },
    ],
  },
  'svg-compressor': {
    metaTitle: 'Compresseur SVG - optimisez et minifiez le SVG gratuitement',
    metaDescription:
      'Compressez les fichiers SVG en ligne gratuitement. Retirez les métadonnées d éditeur, les commentaires et les espaces, et arrondissez les coordonnées. Fonctionne dans le navigateur.',
    h1: 'Compresseur SVG',
    lead: [
      'Les fichiers vectoriels exportés depuis les outils de design portent beaucoup de poids caché. Ce compresseur le nettoie et rend un SVG plus léger au rendu identique.',
      'L optimisation s exécute localement, donc votre balisage n est jamais envoyé.',
    ],
    sections: [
      {
        h2: 'Ce qui est retiré',
        p: [
          'Les commentaires d éditeur, les blocs de métadonnées et les espaces de noms inutilisés sont retirés, car les navigateurs les ignorent. Les espaces superflus entre balises sont réduits.',
          'Les longs nombres de coordonnées sont arrondis à une précision raisonnable, ce qui à lui seul réduit une part notable de la taille sur les tracés détaillés.',
        ],
      },
      {
        h2: 'Comment l utiliser',
        p: [
          'Déposez un SVG et la version nettoyée apparaît à côté de l original avec le gain de taille en pourcentage.',
          'Téléchargez le fichier optimisé ou collez le résultat dans votre code. Le rendu reste identique à la source.',
        ],
      },
    ],
    faq: [
      {
        q: 'La compression change-t-elle l aspect du SVG ?',
        a: 'Non. Seules les données sans effet sur le rendu sont retirées, et les coordonnées sont arrondies dans une précision sûre.',
      },
      {
        q: 'Peut-elle casser mes animations ou scripts ?',
        a: 'Les styles en ligne et les identifiants sont conservés, donc la plupart des animations survivent. Gardez toujours l original en sauvegarde.',
      },
      {
        q: 'De combien mon fichier va-t-il rétrécir ?',
        a: 'Cela dépend de la source. Les fichiers issus d applis de design fondent souvent d un tiers ou plus, tandis que les SVG déjà propres changent peu.',
      },
    ],
  },
  'png-compressor': {
    metaTitle: 'Compresseur PNG - réduisez la taille des PNG gratuitement',
    metaDescription:
      'Compressez les images PNG en ligne gratuitement. Réduisez la taille avec un curseur de qualité tout en gardant la transparence. Tout fonctionne dans le navigateur.',
    h1: 'Compresseur PNG',
    lead: [
      'Les gros PNG ralentissent les pages et remplissent le stockage. Ce compresseur réduit la taille et vous laisse décider combien de qualité échanger contre du poids.',
      'L image est traitée sur votre appareil, donc elle n est jamais envoyée ailleurs.',
    ],
    sections: [
      {
        h2: 'Comment fonctionne la compression ici',
        p: [
          'Un curseur de qualité règle l équilibre entre taille et fidélité. Les valeurs hautes restent proches de l original, les basses réduisent la palette pour compresser davantage.',
          'La transparence est conservée du début à la fin, donc les logos et détourages gardent leurs bords nets.',
        ],
      },
      {
        h2: 'Comment l utiliser',
        p: [
          'Déposez un PNG, ajustez la qualité si vous voulez et observez le gain se mettre à jour. L aperçu vous laisse vérifier que le résultat tient toujours.',
          'Quand cela vous convient, téléchargez le PNG plus petit. Vous pouvez essayer une autre qualité sans recharger la page.',
        ],
      },
    ],
    faq: [
      {
        q: 'Conserve-t-il la transparence ?',
        a: 'Oui. Le canal alpha est conservé, donc les fonds transparents restent transparents.',
      },
      {
        q: 'Pourquoi mon fichier compressé est-il parfois plus gros ?',
        a: 'Les PNG photographiques aux millions de couleurs résistent à la compression. Pour ceux-là, un JPG ou WebP est souvent un meilleur format cible.',
      },
      {
        q: 'La perte de qualité est-elle réversible ?',
        a: 'Non, la compression écarte des données pour gagner de la place. Gardez l original si vous pourriez avoir besoin de la qualité complète plus tard.',
      },
    ],
  },
  'jpg-compressor': {
    metaTitle: 'Compresseur JPG - réduisez la taille des JPEG gratuitement',
    metaDescription:
      'Compressez les photos JPG et JPEG en ligne gratuitement. Un curseur de qualité équilibre taille et netteté. Fonctionne dans le navigateur, sans envoi et sans limite.',
    h1: 'Compresseur JPG',
    lead: [
      'Les photos sorties d un appareil ou d un téléphone sont plus lourdes que ce dont le web a besoin. Ce compresseur ramène un JPG à une taille qui charge vite tout en restant belle.',
      'Le traitement se fait localement, donc vos photos restent sur votre appareil.',
    ],
    sections: [
      {
        h2: 'Trouver le bon équilibre',
        p: [
          'Le JPG est avec perte, donc les fichiers plus petits cèdent un peu de détail. Le curseur de qualité met ce choix entre vos mains.',
          'Pour la plupart des images web, un réglage moyen à élevé retire du poids que vous ne remarquerez jamais, tout en gardant des bords et des tons de peau doux.',
        ],
      },
      {
        h2: 'Comment l utiliser',
        p: [
          'Déposez un JPG et fixez la qualité. Le gain de taille et l aperçu se mettent à jour pour juger le résultat avant d enregistrer.',
          'Téléchargez le JPG plus léger quand il vous plaît. Ajustez et relancez autant de fois que vous voulez, sans frais.',
        ],
      },
    ],
    faq: [
      {
        q: 'Jusqu où réduire ?',
        a: 'Pour le web, visez la qualité la plus basse qui reste nette sur votre écran. Autour des trois quarts de qualité est un point courant.',
      },
      {
        q: 'Compresser deux fois abîme-t-il l image ?',
        a: 'Les enregistrements avec perte s additionnent, donc compressez une fois depuis l original plutôt que de recompresser un fichier déjà compressé.',
      },
      {
        q: 'Retire-t-il les métadonnées de la photo ?',
        a: 'Le réencodage écarte la plupart des données intégrées comme les infos d appareil, ce qui aide la vie privée et gagne un peu de taille.',
      },
    ],
  },
};
