import type { UiTranslation } from './types';

export const UI_PART_1: Record<'en' | 'es' | 'fr' | 'de' | 'pt', UiTranslation> = {
  en: {
    seo: {
      title: 'ChoiceCue — Interactive Branching Story & Choose Your Path',
      description:
        'Play free visual choose-your-own-adventure stories online. Pick choices, collect clues, undo steps, and unlock 16 endings locally without AI API calls.',
      ogTitle: 'ChoiceCue — Visual Interactive Story & Branching Adventure Game',
      ogDescription:
        'Play free visual choose-your-own-adventure stories online. Pick choices, collect clues, undo steps, and unlock 16 endings locally without AI API calls.',
      howToName: 'How to Play Visual Branching Interactive Stories on ChoiceCue',
      howToSteps: [
        {
          name: 'Pick an Adventure',
          text: 'Select one of four illustrated branching stories with distinct settings, clues, and endings.',
        },
        {
          name: 'Choose Your Path & Collect Clues',
          text: 'Decide between meaningful options, watch the dynamic SVG illustration shift, and keep key items.',
        },
        {
          name: 'Step Back, Replay & Save',
          text: 'Use Step Back to test alternate forks, unlock all 16 endings, print your story, or export JSON.',
        },
      ],
      faqs: [
        {
          q: 'Do ChoiceCue interactive stories require an account or AI API key?',
          a: 'No. ChoiceCue runs 100% locally and deterministically in your browser. All choices, clues, discovered endings, and notes stay private in localStorage without AI API calls.',
        },
        {
          q: 'How do clues and items affect story branches?',
          a: 'Early decisions grant specific clues such as a Prism Lens or Brass Key. Those items unlock special options in later scenes and lead to unique endings.',
        },
        {
          q: 'Can I step back or replay to discover all endings?',
          a: 'Yes. Click Step Back at any scene or ending to return to the previous fork, or restart the story while keeping your discovered endings log intact.',
        },
        {
          q: 'Can I print my completed story or back up my progress?',
          a: 'Yes. Use Print Story for a clean paper layout without menus or ads, and Export JSON to back up or transfer your progress and notes.',
        },
      ],
    },
    nav: {
      adventures: 'Adventures',
      howItWorks: 'Guide',
      faq: 'FAQ',
      readingShelf: 'Reading Shelf',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Visual Interactive Fiction · 4 Worlds · 16 Endings',
      h1: 'Interactive Choose-Your-Own-Adventure Stories Online',
      subtitle:
        'Shape every scene with meaningful choices, dynamic SVG illustrations, remembered clues, instant step-back undo, and 100% private local saves.',
    },
    stats: {
      stepsTaken: 'Steps Taken',
      scenesVisited: 'Scenes Visited',
      storyEndings: 'Story Endings',
      totalEndings: 'Total Endings',
      completion: 'Completion',
      chapter: 'Scene',
      endingReached: 'Ending Reached',
    },
    controls: {
      stepBack: 'Step Back',
      restart: 'Restart',
      copyLink: 'Copy Link',
      linkCopied: 'Link copied',
      printStory: 'Print Story',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      importSuccess: 'Progress restored from JSON.',
      importError: 'Invalid ChoiceCue JSON file.',
      chooseNext: 'Choose what happens next',
      requiresItem: 'Requires clue',
      grantsItem: 'Finds clue',
      replayFromStart: 'Replay from Start',
      stepBackExplore: 'Step Back to Previous Fork',
    },
    sidebar: {
      cluesTitle: 'Clues & Items Carried',
      cluesEmpty: 'No clues collected yet. Early choices reveal key items.',
      endingsTitle: 'Discovered Endings',
      undiscoveredEnding: 'Undiscovered Ending',
      historyTitle: 'Decision Log',
      historyEmpty: 'Make your first choice to start recording your path.',
      notesTitle: 'Reader Notes',
      notesPlaceholder: 'Write clues, theories, or family reading notes for this adventure...',
      saveToolsTitle: 'Local Backup & Transfer',
      saveToolsDesc: 'Saved automatically in this browser. Export or restore a JSON snapshot anytime.',
    },
    tiers: {
      triumph: 'Triumph Ending',
      discovery: 'Discovery Ending',
      mystery: 'Mystery Ending',
      reflection: 'Quiet Ending',
    },
    ads: {
      sponsoredSlot: 'Advertisement',
      adSpaceReserved: 'Media.net Responsive Placement',
    },
    editorial: {
      sectionTitle: 'Why Visual Branching Stories Captivate Every Reader',
      sectionLead:
        'Great interactive fiction turns passive reading into active curiosity. Every fork carries weight when clues persist and illustrations respond to your route.',
      cards: [
        {
          title: 'Consequential Decisions & Remembered Clues',
          body: 'Unlike linear tales, branching stories reward observation. Picking up a brass key on a stormy jetty or a folded star-map in a bazaar tent unlocks hidden choices chapters later.',
        },
        {
          title: 'Smart Replaying with Step Back',
          body: 'Instead of forcing you to repeat solved chapters from scratch, Step Back lets you rewind to the exact fork you want to test while keeping your discovered endings log safe.',
        },
        {
          title: 'Built for Solo Readers, Classrooms & Family Storytelling',
          body: 'Read aloud together, debate which lantern path to follow, switch seamlessly across 10 languages, or print the finished chronicle as a keepsake booklet.',
        },
      ],
      howToTitle: 'How to Play & Uncover All 16 Endings',
      howToSteps: [
        {
          name: 'Choose an illustrated adventure',
          text: 'Switch between four distinct worlds—coastal lighthouse, sky-bridge city, midnight bazaar, or winter pine cabin.',
        },
        {
          name: 'Track your clues and scene artwork',
          text: 'Notice how each opening choice grants a different clue and shifts the ChoiceSceneSvg artwork in real time.',
        },
        {
          name: 'Rewind forks and archive your favorite runs',
          text: 'Use Step Back to reach alternate endings, record notes, print your chronicle, or export a JSON save file.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Do ChoiceCue interactive stories require an account or AI API key?',
          a: 'No. ChoiceCue runs 100% locally and deterministically in your browser. All choices, clues, discovered endings, and notes stay private in localStorage without AI API calls.',
        },
        {
          q: 'How do clues and items affect story branches?',
          a: 'Early decisions grant specific clues such as a Prism Lens or Brass Key. Those items unlock special options in later scenes and lead to unique endings.',
        },
        {
          q: 'Can I step back or replay to discover all endings?',
          a: 'Yes. Click Step Back at any scene or ending to return to the previous fork, or restart the story while keeping your discovered endings log intact.',
        },
        {
          q: 'Can I print my completed story or back up my progress?',
          a: 'Yes. Use Print Story for a clean paper layout without menus or ads, and Export JSON to back up or transfer your progress and notes.',
        },
      ],
      privacyNotice:
        '100% client-side interactive branching story game. All choices, discovered endings, and notes remain stored locally in your browser without AI API calls.',
    },
    affiliate: {
      title: 'Curated Physical Gamebooks & Reading Gear',
      subtitle:
        'Enjoy tactile storytelling offline with classic interactive novels, warm desk lighting, illustrated field journals, and narrative board games.',
      disclosure: 'Affiliate-ready links (rel="sponsored nofollow noopener")',
      ctaLabel: 'Explore Pick',
      items: [
        {
          category: 'Interactive Novels',
          title: 'Classic Choose-Your-Path Gamebooks',
          description: 'Hardcover branching adventures and puzzle mystery books for solo or family evenings.',
          href: 'https://www.amazon.com/s?k=choose+your+own+adventure+gamebook+hardcover',
        },
        {
          category: 'Reading Lighting',
          title: 'Warm Amber Clip & Desk Reading Lamps',
          description: 'Glare-free warm 2700K LED lamps designed for late-night reading without eye strain.',
          href: 'https://www.amazon.com/s?k=warm+reading+desk+lamp+2700k',
        },
        {
          category: 'Notebooks',
          title: 'Illustrated Dotted Field Journals',
          description: 'Heavyweight lay-flat notebooks for mapping story trees, clues, and family tales.',
          href: 'https://www.amazon.com/s?k=illustrated+dotted+hardcover+journal',
        },
        {
          category: 'Board Games',
          title: 'Cooperative Narrative & Mystery Board Games',
          description: 'Story-driven tabletop adventures with branching cards, maps, and shared decisions.',
          href: 'https://www.amazon.com/s?k=narrative+storytelling+board+game',
        },
      ],
    },
    print: {
      chronicleHeading: 'Story Chronicle',
      generatedOn: 'Printed from ChoiceCue',
      cluesCarried: 'Clues Collected',
      pathLog: 'Choices & Scenes Visited',
      endingReached: 'Final Ending',
      personalNotes: 'Reader Notes',
    },
    footer: {
      tagline: 'ChoiceCue — Visual Interactive Stories & Branching Adventures',
      canonicalNote: 'Canonical edition:',
    },
  },

  es: {
    seo: {
      title: 'ChoiceCue — Cuento Interactivo y Aventura Ramificada',
      description:
        'Juega cuentos interactivos online gratis eligiendo opciones. Recoge pistas, retrocede pasos y descubre 16 finales distintos en tu navegador sin llamadas a IA.',
      ogTitle: 'ChoiceCue — Cuento Interactivo Visual con Múltiples Finales',
      ogDescription:
        'Vive historias interactivas donde tus decisiones cambian la escena SVG, desbloquean pistas y revelan 16 finales diferentes sin cuentas ni IA.',
      howToName: 'Cómo jugar cuentos interactivos ramificados en ChoiceCue',
      howToSteps: [
        {
          name: 'Elige una aventura ilustrada',
          text: 'Selecciona una de las cuatro historias con escenarios únicos, pistas y múltiples finales.',
        },
        {
          name: 'Toma decisiones y guarda pistas',
          text: 'Escoge entre distintas opciones, observa cómo cambia la escena SVG y conserva objetos clave.',
        },
        {
          name: 'Retrocede, rejugabilidad y copia JSON',
          text: 'Usa Paso Anterior para probar otras rutas, desbloquea los 16 finales, imprime el relato o exporta JSON.',
        },
      ],
      faqs: [
        {
          q: '¿Necesito cuenta o clave API de IA para jugar en ChoiceCue?',
          a: 'No. ChoiceCue es 100 % local y determinista en tu navegador. Todas tus elecciones, finales descubiertos y notas se guardan en localStorage sin llamadas a APIs de IA.',
        },
        {
          q: '¿Cómo influyen las pistas y objetos en la historia?',
          a: 'Las primeras decisiones otorgan objetos como la Lente Prisma o la Llave de Latón, que desbloquean opciones especiales y finales exclusivos más adelante.',
        },
        {
          q: '¿Puedo retroceder una decisión para explorar otro camino?',
          a: 'Sí. Pulsa Paso Anterior en cualquier escena o final para volver justo a la bifurcación previa, o reinicia conservando tus finales descubiertos.',
        },
        {
          q: '¿Se puede imprimir la historia o guardar una copia en JSON?',
          a: 'Sí. Imprimir relato genera una edición limpia en papel sin menús ni anuncios, y Exportar JSON descarga tu progreso y notas.',
        },
      ],
    },
    nav: {
      adventures: 'Aventuras',
      howItWorks: 'Guía',
      faq: 'Preguntas',
      readingShelf: 'Lecturas',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Ficción Interactiva Visual · 4 Mundos · 16 Finales',
      h1: 'Cuentos Interactivos para Elegir tu Propia Aventura',
      subtitle:
        'Decide qué ocurre en cada capítulo con escenas SVG dinámicas, pistas recordadas, botón para retroceder decisión y guardado 100 % privado en tu navegador.',
    },
    stats: {
      stepsTaken: 'Decisiones',
      scenesVisited: 'Escenas',
      storyEndings: 'Finales historia',
      totalEndings: 'Finales totales',
      completion: 'Progreso',
      chapter: 'Escena',
      endingReached: 'Final alcanzado',
    },
    controls: {
      stepBack: 'Paso anterior',
      restart: 'Reiniciar',
      copyLink: 'Copiar enlace',
      linkCopied: 'Enlace copiado',
      printStory: 'Imprimir relato',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Progreso restaurado desde JSON.',
      importError: 'Archivo JSON de ChoiceCue no válido.',
      chooseNext: 'Elige qué sucede a continuación',
      requiresItem: 'Requiere pista',
      grantsItem: 'Consigue pista',
      replayFromStart: 'Volver a empezar',
      stepBackExplore: 'Retroceder a la bifurcación anterior',
    },
    sidebar: {
      cluesTitle: 'Pistas y objetos',
      cluesEmpty: 'Aún no llevas pistas. Tus primeras decisiones revelan objetos clave.',
      endingsTitle: 'Finales descubiertos',
      undiscoveredEnding: 'Final sin descubrir',
      historyTitle: 'Historial de decisiones',
      historyEmpty: 'Elige tu primera opción para registrar el recorrido.',
      notesTitle: 'Notas de lectura',
      notesPlaceholder: 'Anota pistas, teorías o recuerdos de esta aventura...',
      saveToolsTitle: 'Copia local JSON',
      saveToolsDesc: 'Guardado automático en este navegador. Exporta o restaura tu partida cuando quieras.',
    },
    tiers: {
      triumph: 'Final Triunfo',
      discovery: 'Final Descubrimiento',
      mystery: 'Final Misterio',
      reflection: 'Final Sereno',
    },
    ads: {
      sponsoredSlot: 'Publicidad',
      adSpaceReserved: 'Espacio reservado Media.net',
    },
    editorial: {
      sectionTitle: 'Qué hace inolvidable a un cuento interactivo ramificado',
      sectionLead:
        'La mejor ficción interactiva convierte la lectura en exploración real: decisiones con consecuencias visibles, pistas recordadas y finales sorprendentes.',
      cards: [
        {
          title: 'Decisiones con peso y objetos recordados',
          body: 'Recoger una llave en el espigón o un mapa estelar en el bazar abre rutas ocultas capítulos después y transforma el desenlace.',
        },
        {
          title: 'Rejugabilidad ágil sin repetir todo desde cero',
          body: 'Con Paso Anterior puedes volver a la bifurcación clave y comprobar qué habría ocurrido con la otra opción manteniendo tus finales descubiertos.',
        },
        {
          title: 'Ideal para leer en familia, clase o momentos de calma',
          body: 'Comparte cada elección en voz alta, cambia entre 10 idiomas al instante o imprime el relato resultante como recuerdo en papel.',
        },
      ],
      howToTitle: 'Cómo jugar y descubrir los 16 finales',
      howToSteps: [
        {
          name: 'Escoge una historia visual',
          text: 'Explora el faro costero, la ciudad relojera, el bazar nocturno o la cabaña invernal.',
        },
        {
          name: 'Observa la escena SVG y tus pistas',
          text: 'Cada elección actualiza la ilustración vectorial y puede añadir una pista clave a tu inventario.',
        },
        {
          name: 'Retrocede, imprime o exporta en JSON',
          text: 'Desbloquea los 4 finales de cada cuento, anota tus hallazgos y guarda copias en JSON.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Necesito cuenta o clave API de IA para jugar en ChoiceCue?',
          a: 'No. ChoiceCue es 100 % local y determinista en tu navegador. Todas tus elecciones, finales descubiertos y notas se guardan en localStorage sin llamadas a APIs de IA.',
        },
        {
          q: '¿Cómo influyen las pistas y objetos en la historia?',
          a: 'Las primeras decisiones otorgan objetos como la Lente Prisma o la Llave de Latón, que desbloquean opciones especiales y finales exclusivos más adelante.',
        },
        {
          q: '¿Puedo retroceder una decisión para explorar otro camino?',
          a: 'Sí. Pulsa Paso Anterior en cualquier escena o final para volver justo a la bifurcación previa, o reinicia conservando tus finales descubiertos.',
        },
        {
          q: '¿Se puede imprimir la historia o guardar una copia en JSON?',
          a: 'Sí. Imprimir relato genera una edición limpia en papel sin menús ni anuncios, y Exportar JSON descarga tu progreso y notas.',
        },
      ],
      privacyNotice:
        '100% client-side interactive branching story game. Todas tus decisiones, finales descubiertos y notas se guardan localmente en tu navegador sin llamadas a APIs de IA.',
    },
    affiliate: {
      title: 'Libros-juego, lámparas de lectura y cuadernos recomendados',
      subtitle:
        'Complementa tus aventuras digitales con ediciones impresas, iluminación cálida de sobremesa y juegos narrativos de mesa.',
      disclosure: 'Enlaces preparados para afiliación (rel="sponsored nofollow noopener")',
      ctaLabel: 'Ver selección',
      items: [
        {
          category: 'Libros-juego',
          title: 'Novelas interactivas de elige tu aventura',
          description: 'Ediciones en tapa dura con múltiples rutas y enigmas para leer a tu ritmo.',
          href: 'https://www.amazon.com/s?k=libro+juego+elige+tu+propia+aventura',
        },
        {
          category: 'Iluminación cálida',
          title: 'Lámparas de lectura 2700K de sobremesa',
          description: 'Luz cálida sin reflejos diseñada para leer de noche cuidando la vista.',
          href: 'https://www.amazon.com/s?k=lampara+lectura+calida+sobremesa',
        },
        {
          category: 'Cuadernos',
          title: 'Cuadernos ilustrados para mapas e historias',
          description: 'Papel de alto gramaje y apertura plana para anotar pistas y bocetos.',
          href: 'https://www.amazon.com/s?k=cuaderno+ilustrado+tapa+dura',
        },
        {
          category: 'Juegos de mesa',
          title: 'Juegos de mesa narrativos y cooperativos',
          description: 'Aventuras de sobremesa con cartas ramificadas y decisiones compartidas.',
          href: 'https://www.amazon.com/s?k=juego+de+mesa+narrativo+cooperativo',
        },
      ],
    },
    print: {
      chronicleHeading: 'Crónica de la aventura',
      generatedOn: 'Impreso desde ChoiceCue',
      cluesCarried: 'Pistas recogidas',
      pathLog: 'Decisiones y escenas recorridas',
      endingReached: 'Final alcanzado',
      personalNotes: 'Notas del lector',
    },
    footer: {
      tagline: 'ChoiceCue — Cuentos Interactivos Visuales y Aventuras Ramificadas',
      canonicalNote: 'Edición canónica:',
    },
  },

  fr: {
    seo: {
      title: 'ChoiceCue — Histoire Interactive & Aventure à Choix',
      description:
        'Jouez gratuitement à des histoires interactives visuelles. Faites des choix, collectez des indices, revenez en arrière et débloquez 16 fins sans IA.',
      ogTitle: 'ChoiceCue — Jeu d’Histoire Interactive Visuelle à Fins Multiples',
      ogDescription:
        'Vivez des récits ramifiés illustrés en SVG avec objets-indices, retour arrière, sauvegarde JSON locale et 16 fins à découvrir.',
      howToName: 'Comment jouer aux histoires interactives ChoiceCue',
      howToSteps: [
        {
          name: 'Choisir une aventure',
          text: 'Sélectionnez l’un des quatre récits illustrés aux univers et fins multiples.',
        },
        {
          name: 'Décider et collecter des indices',
          text: 'Chaque choix modifie la scène SVG et peut débloquer des objets clés.',
        },
        {
          name: 'Revenir en arrière et sauvegarder',
          text: 'Annulez une étape pour explorer d’autres embranchements, imprimez ou exportez en JSON.',
        },
      ],
      faqs: [
        {
          q: 'Faut-il un compte ou une clé API IA pour jouer ?',
          a: 'Non. ChoiceCue fonctionne à 100 % localement dans votre navigateur. Vos choix, fins découvertes et notes restent privés sans appel IA.',
        },
        {
          q: 'À quoi servent les indices collectés ?',
          a: 'Les objets trouvés au début débloquent des choix exclusifs et des fins secrètes plus tard dans le récit.',
        },
        {
          q: 'Puis-je annuler un choix pour tester une autre voie ?',
          a: 'Oui, le bouton Étape précédente vous ramène immédiatement à l’embranchement d’avant.',
        },
        {
          q: 'Puis-je imprimer mon histoire ou exporter ma progression ?',
          a: 'Oui, l’impression génère un livret épuré sans menus ni publicités, et l’export JSON sauvegarde toutes vos données.',
        },
      ],
    },
    nav: {
      adventures: 'Aventures',
      howItWorks: 'Guide',
      faq: 'FAQ',
      readingShelf: 'Sélection',
      languageLabel: 'Langue',
    },
    hero: {
      kicker: 'Fiction Interactive Visuelle · 4 Mondes · 16 Fins',
      h1: 'Histoires Interactives Où Vous Choisissez la Suite',
      subtitle:
        'Façonnez chaque chapitre avec des choix décisifs, des illustrations SVG dynamiques, des indices mémorisés et une sauvegarde locale 100 % privée.',
    },
    stats: {
      stepsTaken: 'Décisions',
      scenesVisited: 'Scènes',
      storyEndings: 'Fins du récit',
      totalEndings: 'Fins totales',
      completion: 'Progression',
      chapter: 'Scène',
      endingReached: 'Fin atteinte',
    },
    controls: {
      stepBack: 'Étape précédente',
      restart: 'Recommencer',
      copyLink: 'Copier le lien',
      linkCopied: 'Lien copié',
      printStory: 'Imprimer',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      importSuccess: 'Progression restaurée depuis le JSON.',
      importError: 'Fichier JSON ChoiceCue invalide.',
      chooseNext: 'Choisissez la suite de l’histoire',
      requiresItem: 'Indice requis',
      grantsItem: 'Indice obtenu',
      replayFromStart: 'Rejouer depuis le début',
      stepBackExplore: 'Revenir à l’embranchement précédent',
    },
    sidebar: {
      cluesTitle: 'Indices & objets',
      cluesEmpty: 'Aucun indice pour l’instant. Vos premiers choix en révèlent.',
      endingsTitle: 'Fins découvertes',
      undiscoveredEnding: 'Fin non découverte',
      historyTitle: 'Journal des choix',
      historyEmpty: 'Faites un premier choix pour enregistrer votre parcours.',
      notesTitle: 'Notes de lecture',
      notesPlaceholder: 'Notez vos indices ou idées pour cette aventure...',
      saveToolsTitle: 'Sauvegarde JSON locale',
      saveToolsDesc: 'Enregistré automatiquement dans ce navigateur. Exportez ou importez en JSON.',
    },
    tiers: {
      triumph: 'Fin Triomphe',
      discovery: 'Fin Découverte',
      mystery: 'Fin Mystère',
      reflection: 'Fin Paisible',
    },
    ads: {
      sponsoredSlot: 'Publicité',
      adSpaceReserved: 'Emplacement Media.net',
    },
    editorial: {
      sectionTitle: 'Pourquoi les récits interactifs visuels captivent les lecteurs',
      sectionLead:
        'Un bon livre dont vous êtes le héros combine choix lourds de sens, indices mémorisés et plaisir de rejouer pour tout découvrir.',
      cards: [
        {
          title: 'Des décisions à conséquences réelles',
          body: 'Trouver une lentille ou une clé en laiton dès le départ ouvre des passages secrets et des dénouements inédits.',
        },
        {
          title: 'Explorer toutes les fins sans frustration',
          body: 'Revenez en arrière d’un clic pour comparer deux pistes tout en conservant votre palmarès de fins découvertes.',
        },
        {
          title: 'Lecture en famille, classe ou moment détente',
          body: 'Partagez les choix à voix haute, basculez entre 10 langues ou imprimez votre chronique finale sur papier.',
        },
      ],
      howToTitle: 'Comment débloquer les 16 fins',
      howToSteps: [
        { name: 'Choisir un monde', text: 'Sélectionnez le phare, la cité céleste, le bazar nocturne ou le chalet d’hiver.' },
        { name: 'Observer la scène SVG', text: 'Repérez les indices visuels et gardez les objets utiles à la suite.' },
        { name: 'Revenir et imprimer', text: 'Testez chaque embranchement, imprimez votre récit ou sauvegardez en JSON.' },
      ],
      faqTitle: 'Questions fréquentes',
      faqs: [
        {
          q: 'Faut-il un compte ou une clé API IA pour jouer ?',
          a: 'Non. ChoiceCue fonctionne à 100 % localement dans votre navigateur. Vos choix, fins découvertes et notes restent privés sans appel IA.',
        },
        {
          q: 'À quoi servent les indices collectés ?',
          a: 'Les objets trouvés au début débloquent des choix exclusifs et des fins secrètes plus tard dans le récit.',
        },
        {
          q: 'Puis-je annuler un choix pour tester une autre voie ?',
          a: 'Oui, le bouton Étape précédente vous ramène immédiatement à l’embranchement d’avant.',
        },
        {
          q: 'Puis-je imprimer mon histoire ou exporter ma progression ?',
          a: 'Oui, l’impression génère un livret épuré sans menus ni publicités, et l’export JSON sauvegarde toutes vos données.',
        },
      ],
      privacyNotice:
        '100% client-side interactive branching story game. Tous vos choix, fins découvertes et notes restent stockés localement dans votre navigateur sans appel API IA.',
    },
    affiliate: {
      title: 'Livres-jeux, lampes de lecture et carnets illustrés',
      subtitle: 'Prolongez l’expérience sur papier avec des ouvrages interactifs et un éclairage chaleureux.',
      disclosure: 'Liens affiliés (rel="sponsored nofollow noopener")',
      ctaLabel: 'Découvrir',
      items: [
        {
          category: 'Livres-jeux',
          title: 'Romans interactifs à embranchements',
          description: 'Des aventures reliées pleines d’énigmes et de fins alternatives.',
          href: 'https://www.amazon.com/s?k=livre+dont+vous+etes+le+heros',
        },
        {
          category: 'Éclairage lecture',
          title: 'Lampes de bureau lumière chaude 2700K',
          description: 'Éclairage doux sans éblouissement pour lire confortablement le soir.',
          href: 'https://www.amazon.com/s?k=lampe+lecture+bureau+chaude',
        },
        {
          category: 'Carnets',
          title: 'Carnets illustrés à pages pointillées',
          description: 'Papier épais idéal pour tracer des cartes et noter vos récits.',
          href: 'https://www.amazon.com/s?k=carnet+illustre+couverture+rigide',
        },
        {
          category: 'Jeux de société',
          title: 'Jeux de plateau narratifs et coopératifs',
          description: 'Aventures en groupe guidées par des cartes et des choix communs.',
          href: 'https://www.amazon.com/s?k=jeu+de+societe+narratif',
        },
      ],
    },
    print: {
      chronicleHeading: 'Chronique du récit',
      generatedOn: 'Imprimé depuis ChoiceCue',
      cluesCarried: 'Indices recueillis',
      pathLog: 'Choix et scènes parcourues',
      endingReached: 'Fin obtenue',
      personalNotes: 'Notes du lecteur',
    },
    footer: {
      tagline: 'ChoiceCue — Histoires Interactives Visuelles et Aventures Ramifiées',
      canonicalNote: 'Version canonique :',
    },
  },

  de: {
    seo: {
      title: 'ChoiceCue — Interaktive Geschichte & Verzweigtes Abenteuer',
      description:
        'Spiele kostenlose visuelle Mitmach-Geschichten online. Triff Entscheidungen, sammle Hinweise, gehe Schritte zurück und entdecke 16 Enden ohne KI.',
      ogTitle: 'ChoiceCue — Visuelles Interaktives Story-Spiel mit 16 Enden',
      ogDescription:
        'Erlebe verzweigte Geschichten mit dynamischen SVG-Szenen, Hinweis-Gegenständen, Rückgängig-Funktion und lokalem JSON-Speicher.',
      howToName: 'So spielst du interaktive Geschichten auf ChoiceCue',
      howToSteps: [
        { name: 'Abenteuer wählen', text: 'Wähle eine von vier illustrierten Welten mit mehreren Enden.' },
        { name: 'Entscheiden & Hinweise sammeln', text: 'Jede Wahl verändert die SVG-Szene und kann Schlüsselgegenstände verleihen.' },
        { name: 'Zurückgehen & sichern', text: 'Nutze Schritt zurück für andere Wege, drucke deine Geschichte oder exportiere JSON.' },
      ],
      faqs: [
        {
          q: 'Brauche ich ein Konto oder einen KI-API-Schlüssel?',
          a: 'Nein. ChoiceCue läuft zu 100 % lokal und deterministisch im Browser. Alle Spielstände bleiben privat in localStorage.',
        },
        {
          q: 'Wie wirken sich Hinweise auf die Handlung aus?',
          a: 'Frühe Fundstücke wie die Prismenlinse schalten später besondere Optionen und geheime Enden frei.',
        },
        {
          q: 'Kann ich eine Entscheidung rückgängig machen?',
          a: 'Ja. Mit Schritt zurück kehrst du jederzeit zur vorherigen Weggabelung zurück.',
        },
        {
          q: 'Kann ich meine Geschichte drucken oder sichern?',
          a: 'Ja. Über Geschichte drucken erhältst du eine saubere Druckansicht, und JSON-Export sichert deinen Fortschritt.',
        },
      ],
    },
    nav: {
      adventures: 'Abenteuer',
      howItWorks: 'Anleitung',
      faq: 'FAQ',
      readingShelf: 'Lesetipps',
      languageLabel: 'Sprache',
    },
    hero: {
      kicker: 'Visuelle Interaktive Literatur · 4 Welten · 16 Enden',
      h1: 'Interaktive Geschichten zum Selbstentscheiden Online',
      subtitle:
        'Bestimme jeden Abschnitt selbst mit klaren Optionen, lebendigen SVG-Szenen, gemerkten Hinweisen, Schritt-zurück-Funktion und privater Speicherung.',
    },
    stats: {
      stepsTaken: 'Schritte',
      scenesVisited: 'Szenen',
      storyEndings: 'Story-Enden',
      totalEndings: 'Enden gesamt',
      completion: 'Fortschritt',
      chapter: 'Szene',
      endingReached: 'Erreichtes Ende',
    },
    controls: {
      stepBack: 'Schritt zurück',
      restart: 'Neu starten',
      copyLink: 'Link kopieren',
      linkCopied: 'Link kopiert',
      printStory: 'Drucken',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      importSuccess: 'Fortschritt aus JSON wiederhergestellt.',
      importError: 'Ungültige ChoiceCue-JSON-Datei.',
      chooseNext: 'Wähle, wie es weitergeht',
      requiresItem: 'Benötigt Hinweis',
      grantsItem: 'Findet Hinweis',
      replayFromStart: 'Von vorn beginnen',
      stepBackExplore: 'Zur vorherigen Weggabelung',
    },
    sidebar: {
      cluesTitle: 'Gesammelte Hinweise',
      cluesEmpty: 'Noch keine Hinweise. Frühe Entscheidungen liefern wichtige Gegenstände.',
      endingsTitle: 'Entdeckte Enden',
      undiscoveredEnding: 'Unentdecktes Ende',
      historyTitle: 'Entscheidungsverlauf',
      historyEmpty: 'Triff deine erste Wahl, um den Pfad aufzuzeichnen.',
      notesTitle: 'Lesenotizen',
      notesPlaceholder: 'Notiere Hinweise, Vermutungen oder Familienideen...',
      saveToolsTitle: 'Lokale JSON-Sicherung',
      saveToolsDesc: 'Automatisch im Browser gespeichert. Jederzeit als JSON exportieren oder laden.',
    },
    tiers: {
      triumph: 'Triumph-Ende',
      discovery: 'Entdeckungs-Ende',
      mystery: 'Geheimnis-Ende',
      reflection: 'Ruhiges Ende',
    },
    ads: {
      sponsoredSlot: 'Anzeige',
      adSpaceReserved: 'Media.net Werbeplatz',
    },
    editorial: {
      sectionTitle: 'Was interaktive Verzweigungsgeschichten so fesselnd macht',
      sectionLead:
        'Wenn Entscheidungen Konsequenzen haben und gefundene Hinweise neue Türen öffnen, wird jedes Kapitel zum eigenen Erlebnis.',
      cards: [
        {
          title: 'Spürbare Konsequenzen & gemerkte Fundstücke',
          body: 'Ein früh gefundener Messingschlüssel oder Sternenplan eröffnet später geheime Zweige und besondere Auflösungen.',
        },
        {
          title: 'Cleveres Wiederspielen mit Schritt zurück',
          body: 'Springe gezielt zur letzten Gabelung zurück, teste die Alternative und sammle alle 16 Enden ohne Frust.',
        },
        {
          title: 'Perfekt für Familien, Unterricht und ruhige Abende',
          body: 'Lest gemeinsam vor, wechselt zwischen 10 Sprachen oder druckt eure fertige Geschichte als Heft aus.',
        },
      ],
      howToTitle: 'In 3 Schritten alle 16 Enden entdecken',
      howToSteps: [
        { name: 'Welt auswählen', text: 'Starte am Leuchtturm, in der Himmelsstadt, auf dem Nachtbasar oder in der Winterhütte.' },
        { name: 'Hinweise beachten', text: 'Verfolge die Illustration und behalte nützliche Gegenstände im Blick.' },
        { name: 'Zurückgehen & sichern', text: 'Erkunde Nebenpfade, drucke die Chronik oder exportiere deinen Stand als JSON.' },
      ],
      faqTitle: 'Häufige Fragen',
      faqs: [
        {
          q: 'Brauche ich ein Konto oder einen KI-API-Schlüssel?',
          a: 'Nein. ChoiceCue läuft zu 100 % lokal und deterministisch im Browser. Alle Spielstände bleiben privat in localStorage.',
        },
        {
          q: 'Wie wirken sich Hinweise auf die Handlung aus?',
          a: 'Frühe Fundstücke wie die Prismenlinse schalten später besondere Optionen und geheime Enden frei.',
        },
        {
          q: 'Kann ich eine Entscheidung rückgängig machen?',
          a: 'Ja. Mit Schritt zurück kehrst du jederzeit zur vorherigen Weggabelung zurück.',
        },
        {
          q: 'Kann ich meine Geschichte drucken oder sichern?',
          a: 'Ja. Über Geschichte drucken erhältst du eine saubere Druckansicht, und JSON-Export sichert deinen Fortschritt.',
        },
      ],
      privacyNotice:
        '100% client-side interactive branching story game. Alle Entscheidungen, entdeckten Enden und Notizen bleiben lokal im Browser gespeichert ohne KI-API-Aufrufe.',
    },
    affiliate: {
      title: 'Ausgewählte Spielbücher, Leselampen & Notizbücher',
      subtitle: 'Entdecke gedruckte Abenteuerbücher und gemütliches Lesezubehör für bildschirmfreie Abende.',
      disclosure: 'Affiliate-Links (rel="sponsored nofollow noopener")',
      ctaLabel: 'Ansehen',
      items: [
        {
          category: 'Spielbücher',
          title: 'Interaktive Abenteuerbücher zum Mitraten',
          description: 'Gebundene Verzweigungsromane mit Rätseln und verschiedenen Enden.',
          href: 'https://www.amazon.com/s?k=spielbuch+abenteuer+entscheidung',
        },
        {
          category: 'Leselicht',
          title: 'Warme 2700K Schreibtisch- & Leselampen',
          description: 'Blendfreies warmweißes Licht für entspanntes Lesen am Abend.',
          href: 'https://www.amazon.com/s?k=leselampe+warmweiss+2700k',
        },
        {
          category: 'Notizbücher',
          title: 'Illustrierte Punkt-Notizbücher',
          description: 'Starkes Papier mit flacher Bindung für Story-Karten und Skizzen.',
          href: 'https://www.amazon.com/s?k=notizbuch+gepunktet+hardcover',
        },
        {
          category: 'Brettspiele',
          title: 'Kooperative Story- & Rätselspiele',
          description: 'Narrative Gesellschaftsspiele mit Entscheidungskarten für Gruppen.',
          href: 'https://www.amazon.com/s?k=narratives+brettspiel+kooperativ',
        },
      ],
    },
    print: {
      chronicleHeading: 'Geschichtschronik',
      generatedOn: 'Gedruckt mit ChoiceCue',
      cluesCarried: 'Gefundene Hinweise',
      pathLog: 'Besuchte Szenen & Entscheidungen',
      endingReached: 'Erreichtes Ende',
      personalNotes: 'Eigene Notizen',
    },
    footer: {
      tagline: 'ChoiceCue — Visuelle Interaktive Geschichten & Verzweigungsabenteuer',
      canonicalNote: 'Kanonische Ausgabe:',
    },
  },

  pt: {
    seo: {
      title: 'ChoiceCue — História Interativa e Aventura de Escolhas',
      description:
        'Jogue histórias interativas visuais grátis online. Escolha caminhos, colete pistas, volte etapas e descubra 16 finais sem APIs de IA.',
      ogTitle: 'ChoiceCue — Jogo de História Interativa Visual com 16 Finais',
      ogDescription:
        'Explore contos ramificados com cenas SVG dinâmicas, pistas guardadas, botão de voltar e salvamento local em JSON.',
      howToName: 'Como jogar histórias interativas no ChoiceCue',
      howToSteps: [
        { name: 'Escolha uma aventura', text: 'Selecione uma das quatro histórias ilustradas com múltiplos finais.' },
        { name: 'Decida e colete pistas', text: 'Suas escolhas mudam a cena SVG e liberam itens importantes.' },
        { name: 'Volte etapas e salve', text: 'Use Voltar Passo para testar rotas alternativas, imprima ou exporte em JSON.' },
      ],
      faqs: [
        {
          q: 'Preciso de conta ou chave de API de IA para jogar?',
          a: 'Não. O ChoiceCue funciona 100% localmente no navegador. Suas escolhas, finais e notas ficam salvos em localStorage sem chamadas de IA.',
        },
        {
          q: 'Como as pistas mudam a história?',
          a: 'Objetos coletados no início desbloqueiam escolhas exclusivas e finais secretos nos capítulos finais.',
        },
        {
          q: 'Posso voltar uma decisão para ver outro final?',
          a: 'Sim. Clique em Voltar Passo a qualquer momento para retornar à bifurcação anterior.',
        },
        {
          q: 'Posso imprimir minha história ou salvar um backup?',
          a: 'Sim. Imprimir gera uma versão limpa em papel e Exportar JSON salva todo o seu progresso.',
        },
      ],
    },
    nav: {
      adventures: 'Aventuras',
      howItWorks: 'Guia',
      faq: 'FAQ',
      readingShelf: 'Sugestões',
      languageLabel: 'Idioma',
    },
    hero: {
      kicker: 'Ficção Interativa Visual · 4 Mundos · 16 Finais',
      h1: 'Histórias Interativas para Escolher o Seu Caminho',
      subtitle:
        'Decida o rumo de cada capítulo com ilustrações SVG dinâmicas, pistas acumuladas, retorno instantâneo de decisão e salvamento privado local.',
    },
    stats: {
      stepsTaken: 'Decisões',
      scenesVisited: 'Cenas',
      storyEndings: 'Finais da história',
      totalEndings: 'Finais totais',
      completion: 'Progresso',
      chapter: 'Cena',
      endingReached: 'Final alcançado',
    },
    controls: {
      stepBack: 'Voltar passo',
      restart: 'Reiniciar',
      copyLink: 'Copiar link',
      linkCopied: 'Link copiado',
      printStory: 'Imprimir',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Progresso restaurado via JSON.',
      importError: 'Arquivo JSON ChoiceCue inválido.',
      chooseNext: 'Escolha o que acontece a seguir',
      requiresItem: 'Requer pista',
      grantsItem: 'Obtém pista',
      replayFromStart: 'Jogar do início',
      stepBackExplore: 'Voltar à escolha anterior',
    },
    sidebar: {
      cluesTitle: 'Pistas e itens',
      cluesEmpty: 'Nenhuma pista coletada ainda. As primeiras escolhas revelam itens.',
      endingsTitle: 'Finais descobertos',
      undiscoveredEnding: 'Final não descoberto',
      historyTitle: 'Histórico de escolhas',
      historyEmpty: 'Faça sua primeira escolha para registrar sua jornada.',
      notesTitle: 'Anotações',
      notesPlaceholder: 'Escreva pistas, teorias ou notas de leitura...',
      saveToolsTitle: 'Backup local JSON',
      saveToolsDesc: 'Salvo automaticamente neste navegador. Exporte ou restaure quando desejar.',
    },
    tiers: {
      triumph: 'Final Triunfo',
      discovery: 'Final Descoberta',
      mystery: 'Final Mistério',
      reflection: 'Final Sereno',
    },
    ads: {
      sponsoredSlot: 'Publicidade',
      adSpaceReserved: 'Espaço reservado Media.net',
    },
    editorial: {
      sectionTitle: 'Por que histórias ramificadas prendem tanto a atenção',
      sectionLead:
        'A ficção interativa transforma a leitura em descoberta ativa quando cada decisão deixa rastros e abre novos horizontes.',
      cards: [
        {
          title: 'Escolhas reais com pistas persistentes',
          body: 'Guardar uma chave de latão ou um mapa estelar logo no início desbloqueia caminhos ocultos nos momentos decisivos.',
        },
        {
          title: 'Rejogabilidade imediata com Voltar Passo',
          body: 'Retorne facilmente ao ponto exato da bifurcação para descobrir todos os 16 finais mantendo seu registro salvo.',
        },
        {
          title: 'Para leitura solo, em família ou sala de aula',
          body: 'Leia em voz alta em grupo, alterne entre 10 idiomas ou imprima a crônica completa em papel.',
        },
      ],
      howToTitle: 'Como descobrir todos os 16 finais',
      howToSteps: [
        { name: 'Selecione uma aventura', text: 'Alterne entre o farol, a cidade dos céus, o bazar noturno e a cabana na neve.' },
        { name: 'Observe a arte SVG e as pistas', text: 'Veja o cenário reagir às suas escolhas e guarde pistas essenciais.' },
        { name: 'Volte, imprima ou exporte', text: 'Explore rotas alternativas, imprima o conto ou salve em JSON.' },
      ],
      faqTitle: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Preciso de conta ou chave de API de IA para jogar?',
          a: 'Não. O ChoiceCue funciona 100% localmente no navegador. Suas escolhas, finais e notas ficam salvos em localStorage sem chamadas de IA.',
        },
        {
          q: 'Como as pistas mudam a história?',
          a: 'Objetos coletados no início desbloqueiam escolhas exclusivas e finais secretos nos capítulos finais.',
        },
        {
          q: 'Posso voltar uma decisão para ver outro final?',
          a: 'Sim. Clique em Voltar Passo a qualquer momento para retornar à bifurcação anterior.',
        },
        {
          q: 'Posso imprimir minha história ou salvar um backup?',
          a: 'Sim. Imprimir gera uma versão limpa em papel e Exportar JSON salva todo o seu progresso.',
        },
      ],
      privacyNotice:
        '100% client-side interactive branching story game. Todas as escolhas, finais descobertos e notas ficam armazenados localmente no navegador sem chamadas a APIs de IA.',
    },
    affiliate: {
      title: 'Livros-jogos, luminárias de leitura e cadernos ilustrados',
      subtitle: 'Leve a imaginação para a estante com livros interativos e acessórios confortáveis para leitura.',
      disclosure: 'Links preparados para afiliação (rel="sponsored nofollow noopener")',
      ctaLabel: 'Ver item',
      items: [
        {
          category: 'Livros-jogos',
          title: 'Livros interativos de escolha sua aventura',
          description: 'Edições ilustradas com múltiplos caminhos e finais surpreendentes.',
          href: 'https://www.amazon.com/s?k=livro+jogo+aventura+interativa',
        },
        {
          category: 'Iluminação',
          title: 'Luminárias de mesa luz quente 2700K',
          description: 'Luz suave sem reflexos para sessões confortáveis de leitura noturna.',
          href: 'https://www.amazon.com/s?k=luminaria+leitura+luz+quente',
        },
        {
          category: 'Cadernos',
          title: 'Cadernos pontilhados de capa dura',
          description: 'Papel encorpado para desenhar mapas de histórias e registrar pistas.',
          href: 'https://www.amazon.com/s?k=caderno+pontilhado+ilustrado',
        },
        {
          category: 'Jogos de mesa',
          title: 'Jogos de tabuleiro narrativos',
          description: 'Aventuras cooperativas com cartas de decisão para amigos e família.',
          href: 'https://www.amazon.com/s?k=jogo+tabuleiro+narrativo',
        },
      ],
    },
    print: {
      chronicleHeading: 'Crônica da História',
      generatedOn: 'Impresso via ChoiceCue',
      cluesCarried: 'Pistas coletadas',
      pathLog: 'Escolhas e cenas visitadas',
      endingReached: 'Final alcançado',
      personalNotes: 'Notas do leitor',
    },
    footer: {
      tagline: 'ChoiceCue — Histórias Interativas Visuais e Aventuras Ramificadas',
      canonicalNote: 'Edição canônica:',
    },
  },
};
