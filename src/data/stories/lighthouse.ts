import type { LangCode, LocalizedStoryContent } from '../../types/story';

export const LIGHTHOUSE_CONTENT: Record<LangCode, LocalizedStoryContent> = {
  en: {
    title: 'The Glass Tide Lighthouse',
    subtitle: 'A stormy coastal tower where prism light and sea caves hide old beacons.',
    genre: 'Coastal Mystery',
    readingTime: '4 min',
    teaser: 'Waves batter the cliffside tower while a distant schooner drifts without a beacon.',
    items: {
      prism_lens: { name: 'Prism Lens', clue: 'Cut sea-glass lens that focuses the tower lantern beam.' },
      brass_key: { name: 'Brass Keeper Key', clue: 'Salt-worn key stamped with an anchor crest.' },
      tidal_chart: { name: 'Tidal Ledger', clue: 'Annotated tide map marking cave echoes and reef channels.' },
    },
    scenes: {
      start: {
        title: 'Arrival at Dusk',
        body: 'Wind lashes the wet basalt steps of Glass Tide Lighthouse. Through the rain, you spot a schooner’s faint mast light rolling toward the outer shoals while the tower lamp stays dark.',
        choices: {
          c_jetty: { label: 'Search the storm-swept jetty', hint: 'Check the moored lockbox' },
          c_stairs: { label: 'Climb the spiral stair landing', hint: 'Inspect the supply alcove' },
          c_study: { label: 'Enter the keeper’s study', hint: 'Look for logbooks and charts' },
        },
      },
      storm_jetty: {
        title: 'The Storm Jetty',
        body: 'Sea foam hisses over timber planks. Inside a bronze bell-box chained to the piling, you rescue a heavy Brass Keeper Key just before a cresting wave sweeps the pier.',
        choices: {
          c_cave: { label: 'Descend into the tide cave below the cliff' },
          c_climb: { label: 'Hurry back up toward the lantern room' },
        },
      },
      spiral_stairs: {
        title: 'The Spiral Landing',
        body: 'Halfway up the whitewashed masonry, a velvet-lined cabinet swings open with every gust. Nestled inside sits an undamaged crystal Prism Lens, humming faintly in the draft.',
        choices: {
          c_lantern: { label: 'Carry the lens straight to the lantern room' },
          c_desk: { label: 'Step into the keeper’s study for context' },
        },
      },
      keeper_study: {
        title: 'The Keeper’s Study',
        body: 'Salt-curled journals cover the oak table beside a brass barometer. A folded Tidal Ledger points to both a submerged reef chest and an acoustic foghorn sequence.',
        choices: {
          c_lantern_study: { label: 'Ascend to the glass lantern room' },
          c_tunnel: { label: 'Take the stone stairs down to the tide cave' },
          c_oil_watch: { label: 'Strike the spare desk oil lamp and hold a quiet watch' },
        },
      },
      tide_cave: {
        title: 'The Singing Tide Cave',
        body: 'Emerald water laps against sea-carved arches lit by pale bioluminescence. At the back shelf rests a riveted iron sea-chest beside the bronze mouth of an old horn.',
        choices: {
          c_unlock_chest: { label: 'Unlock the riveted chest with the Brass Key' },
          c_sound_horn: { label: 'Blow the bronze horn into the resonant cavern' },
          c_retreat_watch: { label: 'Return indoors before the high tide seals the arch' },
        },
      },
      lantern_room: {
        title: 'The Glass Lantern Room',
        body: 'Rain drums against the curved brass-framed panes. The central lamp cradle spins slowly, missing its main optical core while the schooner’s silhouette nears the rocks.',
        choices: {
          c_fit_prism: { label: 'Mount the Prism Lens into the rotating cradle' },
          c_read_chart: { label: 'Signal the foghorn cadence from the Tidal Ledger' },
          c_light_wick: { label: 'Trim and light the auxiliary wick for a steady shore glow' },
        },
      },
      end_prism_beacon: {
        title: 'The Emerald Beam',
        endingTitle: 'Beacon Restored',
        endingSummary: 'Your Prism Lens locks into place and slices a brilliant beam through the squall. The schooner alters course cleanly around the glass reef and sounds three grateful bells.',
        body: 'Warm brass clicks as the lens aligns. A sweeping arc of pure white and sea-green light cuts across the storm, guiding the vessel safely into deep harbor water.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Vault of the Shoals',
        endingTitle: 'The Sunken Archipelago Map',
        endingSummary: 'The Brass Key opens a watertight copper folio holding centuries-old coastal charts and glass-reef bearings, turning a stormy night into a historic discovery.',
        body: 'The lock yields with a crisp snap. Inside, dry parchment maps reveal forgotten safe channels carved beneath the glass cliffs, ready to guide every future voyage.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Chorus of the Glass Tide',
        endingTitle: 'The Luminous Tide Awakens',
        endingSummary: 'Your horn signal echoes across the bay, waking millions of bioluminescent plankton along the reef edge so the shoals glow brightly enough for ships to steer clear.',
        body: 'A deep bronze chord rolls over the waves. Moments later, the entire reef rim ignites in shimmering teal light, outlining every hazard naturally until dawn.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Calm Above the Spray',
        endingTitle: 'The Steady Vigil',
        endingSummary: 'With a modest warm flame in the window and the barometer steadying, the storm passes peacefully as morning gulls circle the tower.',
        body: 'You tend the warm wick and record the midnight tide in the ledger. By first light, the squall clears, the schooner anchors safely offshore, and peace returns to the cove.',
        choices: {},
      },
    },
  },
  es: {
    title: 'El Faro de la Marea de Cristal',
    subtitle: 'Un faro costero bajo la tormenta donde una lente prisma y cuevas marinas guardan secretos.',
    genre: 'Misterio Costero',
    readingTime: '4 min',
    teaser: 'Las olas golpean la torre mientras una goleta se acerca sin luz guía en el horizonte.',
    items: {
      prism_lens: { name: 'Lente Prisma', clue: 'Lente de cristal tallado que concentra el haz del faro.' },
      brass_key: { name: 'Llave de Latón', clue: 'Llave salina grabada con un ancla antigua.' },
      tidal_chart: { name: 'Cuaderno de Mareas', clue: 'Mapa anotado con canales y ecos de la cueva.' },
    },
    scenes: {
      start: {
        title: 'Llegada al Anochecer',
        body: 'El viento azota los peldaños húmedos del Faro de la Marea de Cristal. Entre la lluvia distingues la tenue luz de una goleta acercándose a los escollos mientras la linterna principal sigue apagada.',
        choices: {
          c_jetty: { label: 'Registrar el espigón batido por la tormenta', hint: 'Revisar la caja amarrada' },
          c_stairs: { label: 'Subir por la escalera de caracol', hint: 'Explorar el armario del rellano' },
          c_study: { label: 'Entrar al estudio del farero', hint: 'Buscar diarios y cartas' },
        },
      },
      storm_jetty: {
        title: 'El Espigón de la Tormenta',
        body: 'La espuma salta sobre las tablas. Dentro de una arqueta de bronce encadenada al poste rescatas una pesada Llave de Latón justo antes de que otra ola barra el muelle.',
        choices: {
          c_cave: { label: 'Bajar hacia la cueva marina bajo el acantilado' },
          c_climb: { label: 'Subir deprisa rumbo a la sala de la linterna' },
        },
      },
      spiral_stairs: {
        title: 'El Rellano en Espiral',
        body: 'A media altura, un gabinete forrado de terciopelo se abre con el vendaval. En su interior descansa intacta una Lente Prisma de cristal que vibra suavemente con el aire.',
        choices: {
          c_lantern: { label: 'Llevar la lente directo a la sala de la linterna' },
          c_desk: { label: 'Pasar por el estudio del farero en busca de pistas' },
        },
      },
      keeper_study: {
        title: 'El Estudio del Farero',
        body: 'Diarios ondulados por la sal cubren la mesa junto a un barómetro. Un Cuaderno de Mareas señala tanto un cofre sumergido como una cadencia acústica de niebla.',
        choices: {
          c_lantern_study: { label: 'Subir a la cúpula de cristal de la linterna' },
          c_tunnel: { label: 'Bajar por la galería hacia la cueva de la marea' },
          c_oil_watch: { label: 'Encender el quinqué de reserva y mantener guardia serena' },
        },
      },
      tide_cave: {
        title: 'La Cueva Sonora',
        body: 'El agua esmeralda lame arcos tallados iluminados por reflejos pálidos. Al fondo reposa un cofre remachado junto a la boca de bronce de una vieja bocina.',
        choices: {
          c_unlock_chest: { label: 'Abrir el cofre remachado con la Llave de Latón' },
          c_sound_horn: { label: 'Hacer sonar la bocina hacia la bóveda resonante' },
          c_retreat_watch: { label: 'Regresar arriba antes de que la pleamar cierre el arco' },
        },
      },
      lantern_room: {
        title: 'La Sala de la Linterna',
        body: 'La lluvia tamborilea sobre los cristales curvos. La cuna giratoria gira vacía sin su núcleo óptico mientras la silueta del barco se aproxima a las rocas.',
        choices: {
          c_fit_prism: { label: 'Encajar la Lente Prisma en el soporte giratorio' },
          c_read_chart: { label: 'Emitir la señal del Cuaderno de Mareas' },
          c_light_wick: { label: 'Encender la mecha auxiliar para dar una luz estable' },
        },
      },
      end_prism_beacon: {
        title: 'El Haz Esmeralda',
        endingTitle: 'Faro Restaurado',
        endingSummary: 'La Lente Prisma encaja con precisión y proyecta un haz nítido a través de la borrasca. La goleta vira a salvo y hace sonar tres campanadas de gratitud.',
        body: 'Un chasquido metálico sella la lente. El destello blanco y verde barre la tormenta guiando la nave hacia aguas profundas.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Archivo de los Escollos',
        endingTitle: 'El Mapa del Archipiélago Sumergido',
        endingSummary: 'La Llave de Latón abre un estuche estanco con cartas náuticas centenarias que revelan canales seguros para toda futura travesía.',
        body: 'La cerradura cede con nitidez. Los pergaminos secos muestran pasos olvidados entre los arrecifes de cristal.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Coro de la Marea de Cristal',
        endingTitle: 'Despierta la Marea Luminosa',
        endingSummary: 'La señal de bronce despierta un cinturón de plancton bioluminiscente sobre el arrecife, iluminando de forma natural todo el contorno peligroso.',
        body: 'Un acorde grave vibra sobre las olas y el perfil entero del escollo resplandece en azul turquesa hasta el alba.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Calma Sobre la Espuma',
        endingTitle: 'La Vigilia Serena',
        endingSummary: 'Con una llama cálida en el ventanal y el barómetro subiendo, el temporal amaina sin incidentes mientras amanecen las gaviotas.',
        body: 'Cuidas la mecha encendida y anotas la marea de medianoche. Al alba el cielo despeja y la goleta fondea en calma.',
        choices: {},
      },
    },
  },
  fr: {
    title: 'Le Phare de la Marée de Verre',
    subtitle: 'Une tour côtière battue par l’orage où prisme et grottes marines gardent d’anciens signaux.',
    genre: 'Mystère Côtier',
    readingTime: '4 min',
    teaser: 'Les vagues frappent la falaise tandis qu’une goélette dérive sans phare.',
    items: {
      prism_lens: { name: 'Lentille Prisme', clue: 'Verre taillé concentrant le faisceau du phare.' },
      brass_key: { name: 'Clé en Laiton', clue: 'Clé salée gravée d’une ancre marine.' },
      tidal_chart: { name: 'Registre des Marées', clue: 'Carte annotée des grottes et hauts-fonds.' },
    },
    scenes: {
      start: {
        title: 'Arrivée au Crépuscule',
        body: 'Le vent fouette les marches mouillées du phare. Sous la pluie, la faible lanterne d’une goélette dérive vers les récifs pendant que la tour reste sombre.',
        choices: {
          c_jetty: { label: 'Inspecter la jetée battue par les vagues', hint: 'Fouiller le coffret amarré' },
          c_stairs: { label: 'Monter l’escalier en colimaçon', hint: 'Ouvrir l’armoire du palier' },
          c_study: { label: 'Entrer dans le bureau du gardien', hint: 'Chercher cartes et journaux' },
        },
      },
      storm_jetty: {
        title: 'La Jetée de l’Orage',
        body: 'L’écume balaie les planches. Dans un coffret de bronze enchaîné au pieu, vous récupérez une lourde Clé en Laiton juste avant la vague suivante.',
        choices: {
          c_cave: { label: 'Descendre vers la grotte marine sous la falaise' },
          c_climb: { label: 'Remonter vite vers la salle de la lanterne' },
        },
      },
      spiral_stairs: {
        title: 'Le Palier en Spirale',
        body: 'À mi-hauteur, une armoire doublée de velours s’ouvre dans les courants d’air. Une Lentille Prisme intacte y scintille doucement.',
        choices: {
          c_lantern: { label: 'Monter la lentille jusqu’à la lanterne' },
          c_desk: { label: 'Passer par le bureau du gardien' },
        },
      },
      keeper_study: {
        title: 'Le Bureau du Gardien',
        body: 'Des carnets gondolés par le sel entourent un baromètre. Le Registre des Marées indique un coffre marin et un signal acoustique.',
        choices: {
          c_lantern_study: { label: 'Grimper dans la coupole de verre' },
          c_tunnel: { label: 'Descendre vers la grotte des marées' },
          c_oil_watch: { label: 'Allumer la lampe à huile de secours et veiller' },
        },
      },
      tide_cave: {
        title: 'La Grotte Chantante',
        body: 'Une eau émeraude baigne des arches bioluminescentes. Au fond reposent un coffre riveté et une trompe en bronze.',
        choices: {
          c_unlock_chest: { label: 'Ouvrir le coffre avec la Clé en Laiton' },
          c_sound_horn: { label: 'Souffler dans la trompe sous la voûte' },
          c_retreat_watch: { label: 'Remonter avant que la marée haute ferme l’arche' },
        },
      },
      lantern_room: {
        title: 'La Salle de la Lanterne',
        body: 'La pluie tambourine sur les vitres courbes. Le berceau rotatif attend son cœur optique tandis que le navire approche.',
        choices: {
          c_fit_prism: { label: 'Installer la Lentille Prisme au centre' },
          c_read_chart: { label: 'Actionner le signal du Registre des Marées' },
          c_light_wick: { label: 'Allumer la mèche auxiliaire pour une lueur stable' },
        },
      },
      end_prism_beacon: {
        title: 'Le Faisceau Émeraude',
        endingTitle: 'Phare Rétabli',
        endingSummary: 'La Lentille Prisme fend la bourrasque d’un rayon pur. La goélette contourne le récif et salue de trois coups de cloche.',
        body: 'Un déclic net verrouille le prisme. Le faisceau balaie la tempête et guide le bateau vers le port.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Le Coffre des Récifs',
        endingTitle: 'Carte de l’Archipel Englouti',
        endingSummary: 'La Clé en Laiton révèle un étui étanche contenant d’anciennes cartes marines de passages sûrs.',
        body: 'Les parchemins secs dévoilent des chenaux oubliés prêts à guider chaque future traversée.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Chœur de la Marée de Verre',
        endingTitle: 'La Marée Lumineuse S’éveille',
        endingSummary: 'L’écho de bronze réveille un ruban de plancton lumineux qui dessine tout le récif jusqu’à l’aube.',
        body: 'Une note grave roule sur les flots et la ligne entière des brisants s’illumine de turquoise.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Veille Paisible',
        endingTitle: 'La Garde Sereine',
        endingSummary: 'Une flamme douce brille à la fenêtre tandis que la tempête s’apaise et que le jour se lève.',
        body: 'Vous veillez près de la lampe jusqu’à l’éclaircie du matin, lorsque la goélette jette l’ancre en paix.',
        choices: {},
      },
    },
  },
  de: {
    title: 'Der Leuchtturm der Glasflut',
    subtitle: 'Ein stürmischer Küstenturm, in dem Prismenlicht und Gezeitenhöhlen alte Seezeichen hüten.',
    genre: 'Küstenrätsel',
    readingTime: '4 Min.',
    teaser: 'Wellen schlagen gegen den Turm, während draußen ein Schoner ohne Leuchtfeuer treibt.',
    items: {
      prism_lens: { name: 'Prismenlinse', clue: 'Geschliffene Glaslinse für den starken Leuchtstrahl.' },
      brass_key: { name: 'Messingschlüssel', clue: 'Salzverwitterter Schlüssel mit Ankerwappen.' },
      tidal_chart: { name: 'Gezeitenbuch', clue: 'Seekarte mit Höhlenechos und Riffen.' },
    },
    scenes: {
      start: {
        title: 'Ankunft in der Dämmerung',
        body: 'Regen peitscht über die nassen Stufen des Turms. Draußen treibt das schwache Licht eines Schoners auf die Klippen zu, doch das Hauptfeuer bleibt dunkel.',
        choices: {
          c_jetty: { label: 'Den sturmumtosten Steg absuchen', hint: 'Die angeleinte Kiste prüfen' },
          c_stairs: { label: 'Die Wendeltreppe hinaufsteigen', hint: 'Den Schrank am Absatz öffnen' },
          c_study: { label: 'Das Arbeitszimmer des Wärters betreten', hint: 'Logbücher durchsehen' },
        },
      },
      storm_jetty: {
        title: 'Der Sturmsteg',
        body: 'Gischt fegt über die Planken. Aus einer bronzenen Glockenkiste am Poller rettest du einen schweren Messingschlüssel vor der nächsten Welle.',
        choices: {
          c_cave: { label: 'Hinab in die Gezeitenhöhle unter der Klippe steigen' },
          c_climb: { label: 'Schnell hinauf zum Laternenraum eilen' },
        },
      },
      spiral_stairs: {
        title: 'Der Treppenabsatz',
        body: 'Auf halber Höhe schwingt ein samtbezogener Schrank im Luftzug auf. Darin liegt eine unversehrte Prismenlinse.',
        choices: {
          c_lantern: { label: 'Die Linse direkt in den Laternenraum tragen' },
          c_desk: { label: 'Im Wärterzimmer nach weiteren Hinweisen suchen' },
        },
      },
      keeper_study: {
        title: 'Das Wärterzimmer',
        body: 'Salzwellige Logbücher bedecken den Eichentisch. Das Gezeitenbuch markiert sowohl eine Truhe in der Höhle als auch ein Hornsignal.',
        choices: {
          c_lantern_study: { label: 'In die gläserne Laternenkuppel steigen' },
          c_tunnel: { label: 'Den Felsgang zur Gezeitenhöhle nehmen' },
          c_oil_watch: { label: 'Die Reservelampe entzünden und ruhig Wache halten' },
        },
      },
      tide_cave: {
        title: 'Die Singende Höhle',
        body: 'Smaragdgrünes Wasser schimmert unter leuchtenden Felsbögen. Hinten steht eine vernietete Truhe neben einem alten Bronzehorn.',
        choices: {
          c_unlock_chest: { label: 'Die Truhe mit dem Messingschlüssel öffnen' },
          c_sound_horn: { label: 'Das Bronzehorn in der Hallkammer blasen' },
          c_retreat_watch: { label: 'Umkehren, bevor die Flut den Bogen schließt' },
        },
      },
      lantern_room: {
        title: 'Der Laternenraum',
        body: 'Regen prasselt an das gebogene Glas. Der Drehkranz dreht sich leer, während der Schoner den Felsen bedrohlich nahe kommt.',
        choices: {
          c_fit_prism: { label: 'Die Prismenlinse in den Drehkranz einsetzen' },
          c_read_chart: { label: 'Das Signal aus dem Gezeitenbuch geben' },
          c_light_wick: { label: 'Den Hilfsdocht für ein ruhiges Küstenlicht entzünden' },
        },
      },
      end_prism_beacon: {
        title: 'Der Smaragdstrahl',
        endingTitle: 'Leuchtfeuer Wiederhergestellt',
        endingSummary: 'Die Prismenlinse schneidet ein klares Lichtband durch den Sturm. Der Schoner dreht sicher ab und dankt mit drei Glockenschlägen.',
        body: 'Warmes Messing rastet ein, und ein weiß-grüner Lichtkegel weist dem Schiff den Weg in den sicheren Hafen.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Archiv der Riffe',
        endingTitle: 'Die Versunkene Seekarte',
        endingSummary: 'Der Messingschlüssel öffnet eine wasserdichte Kupfermappe voller historischer Fahrwasser durch das Glasriff.',
        body: 'Trockenes Pergament enthüllt vergessene Fahrrinnen für alle künftigen Seefahrer.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Chor der Glasflut',
        endingTitle: 'Die Leuchtende Flut Erwacht',
        endingSummary: 'Der tiefe Bronzeklang weckt Millionen leuchtender Meeresorganismen, sodass die gesamte Riffkante hell erstrahlt.',
        body: 'Entlang der Brandung glüht plötzlich ein türkiser Lichtsaum, der jede Gefahr bis zum Morgen sichtbar macht.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Ruhige Wache',
        endingTitle: 'Die Stille Nachtwache',
        endingSummary: 'Bei warmem Lampenschein und steigendem Barometer zieht der Sturm ruhig vorüber.',
        body: 'Im ersten Morgenlicht kreisen Möwen über dem Turm und der Schoner ankert unversehrt in der Bucht.',
        choices: {},
      },
    },
  },
  pt: {
    title: 'O Farol da Maré de Cristal',
    subtitle: 'Uma torre costeira sob tempestade onde um prisma e cavernas escondem antigos sinais.',
    genre: 'Mistério Costeiro',
    readingTime: '4 min',
    teaser: 'Ondas batem no penhasco enquanto uma escuna navega sem luz guia.',
    items: {
      prism_lens: { name: 'Lente Prisma', clue: 'Cristal lapidado que foca o feixe do farol.' },
      brass_key: { name: 'Chave de Latão', clue: 'Chave marcada com uma âncora antiga.' },
      tidal_chart: { name: 'Diário das Marés', clue: 'Mapa com rotas seguras e ecos da caverna.' },
    },
    scenes: {
      start: {
        title: 'Chegada ao Anoitecer',
        body: 'O vento açoita os degraus molhados do farol. Sob a chuva, a luz fraca de uma escuna aproxima-se dos recifes enquanto a lanterna principal segue apagada.',
        choices: {
          c_jetty: { label: 'Vasculhar o cais batido pela tempestade', hint: 'Checar a caixa presa' },
          c_stairs: { label: 'Subir a escada em espiral', hint: 'Abrir o armário do patamar' },
          c_study: { label: 'Entrar no escritório do faroleiro', hint: 'Procurar mapas e diários' },
        },
      },
      storm_jetty: {
        title: 'O Cais da Tempestade',
        body: 'Espuma salta sobre as tábuas. Em uma caixa de bronze acorrentada, você resgata uma pesada Chave de Latão antes da onda seguinte.',
        choices: {
          c_cave: { label: 'Descer até a caverna da maré sob o penhasco' },
          c_climb: { label: 'Subir rápido rumo à sala da lanterna' },
        },
      },
      spiral_stairs: {
        title: 'O Patamar Espiral',
        body: 'A meia altura, um armário forrado de veludo se abre com a ventania. Dentro repousa intacta uma Lente Prisma reluzente.',
        choices: {
          c_lantern: { label: 'Levar a lente direto para a sala da lanterna' },
          c_desk: { label: 'Passar pelo escritório do faroleiro' },
        },
      },
      keeper_study: {
        title: 'Escritório do Faroleiro',
        body: 'Diários marcados pelo sal cobrem a mesa junto a um barômetro. O Diário das Marés aponta um baú na caverna e um sinal sonoro.',
        choices: {
          c_lantern_study: { label: 'Subir à cúpula de vidro da lanterna' },
          c_tunnel: { label: 'Descer pela galeria até a caverna da maré' },
          c_oil_watch: { label: 'Acender o lampião reserva e manter vigília calma' },
        },
      },
      tide_cave: {
        title: 'A Caverna Sonora',
        body: 'Água esmeralda banha arcos iluminados por bioluminescência. Ao fundo há um baú rebitado ao lado de uma trompa de bronze.',
        choices: {
          c_unlock_chest: { label: 'Abrir o baú com a Chave de Latão' },
          c_sound_horn: { label: 'Tocar a trompa de bronze na caverna' },
          c_retreat_watch: { label: 'Voltar antes que a maré alta feche o arco' },
        },
      },
      lantern_room: {
        title: 'Sala da Lanterna',
        body: 'A chuva tamborila no vidro curvo. O suporte gira vazio enquanto a escuna se aproxima das pedras.',
        choices: {
          c_fit_prism: { label: 'Encaixar a Lente Prisma no suporte giratório' },
          c_read_chart: { label: 'Emitir o código do Diário das Marés' },
          c_light_wick: { label: 'Acender o pavio auxiliar para uma luz estável' },
        },
      },
      end_prism_beacon: {
        title: 'O Feixe Esmeralda',
        endingTitle: 'Farol Restaurado',
        endingSummary: 'A Lente Prisma projeta um facho brilhante na tormenta. A escuna desvia do recife e toca três sinos de agradecimento.',
        body: 'O latão se trava no lugar e o feixe verde-branco guia o barco com segurança ao porto.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Arquivo dos Recifes',
        endingTitle: 'Mapa do Arquipélago Submerso',
        endingSummary: 'A Chave de Latão revela um estojo estanque com cartas antigas mostrando canais seguros pelo recife.',
        body: 'Pergaminhos secos revelam passagens esquecidas para todas as travessias futuras.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Coro da Maré de Cristal',
        endingTitle: 'A Maré Luminosa Desperta',
        endingSummary: 'O som grave desperta plâncton bioluminescente por todo o recife, iluminando o perigo até o amanhecer.',
        body: 'Um brilho turquesa contorna toda a costa naturalmente enquanto as ondas acalmam.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Vigília Serena',
        endingTitle: 'A Guarda Tranquila',
        endingSummary: 'Com a chama aquecendo a janela e o barômetro subindo, a tempestade passa em paz até o amanhecer.',
        body: 'Ao nascer do sol, as gaivotas circulam a torre e a escuna ancora segura na enseada.',
        choices: {},
      },
    },
  },
  ar: {
    title: 'منارة المد الزجاجي',
    subtitle: 'برج ساحلي وسط العاصفة تخفي فيه عدسة منشورية وكهوف البحر إشارات قديمة.',
    genre: 'غموض ساحلي',
    readingTime: '4 دقائق',
    teaser: 'تضرب الأمواج البرج بينما تقترب سفينة شراعية في الظلام بلا ضوء يهديها.',
    items: {
      prism_lens: { name: 'العدسة المنشورية', clue: 'عدسة بلورية تركز شعاع المنارة.' },
      brass_key: { name: 'مفتاح الحارس النحاسي', clue: 'مفتاح منقوش عليه مرساة قديمة.' },
      tidal_chart: { name: 'سجل المد والجزر', clue: 'خريطة توضح الممرات الآمنة وأصداء الكهف.' },
    },
    scenes: {
      start: {
        title: 'الوصول عند الغسق',
        body: 'تضرب الرياح درجات المنارة المبللة. وسط المطر يظهر ضوء خافت لسفينة تقترب من الشعاب بينما يظل مصباح البرج مطفأً.',
        choices: {
          c_jetty: { label: 'تفقد الرصيف البحري وسط العاصفة', hint: 'فحص الصندوق المثبت' },
          c_stairs: { label: 'صعود الدرج الحلزوني', hint: 'فتح خزانة الممر' },
          c_study: { label: 'دخول غرفة الحارس', hint: 'البحث عن السجلات والخرائط' },
        },
      },
      storm_jetty: {
        title: 'رصيف العاصفة',
        body: 'يتناثر الزبد فوق الألواح الخشبية. داخل صندوق برونزي تعثر على مفتاح الحارس النحاسي قبل أن تغمر الموجة التالية الرصيف.',
        choices: {
          c_cave: { label: 'النزول إلى كهف المد أسفل الجرف' },
          c_climb: { label: 'الصعود سريعًا نحو غرفة الفانوس' },
        },
      },
      spiral_stairs: {
        title: 'منعطف الدرج الحلزوني',
        body: 'في منتصف البرج تنفتح خزانة مبطنة بالمخمل مع هبوب الريح، وبداخلها تستقر العدسة المنشورية سليمة تمامًا.',
        choices: {
          c_lantern: { label: 'حمل العدسة مباشرة إلى غرفة الفانوس' },
          c_desk: { label: 'المرور بغرفة الحارس لقراءة السجلات' },
        },
      },
      keeper_study: {
        title: 'غرفة الحارس',
        body: 'تغطي السجلات المالحة الطاولة الخشبية. يشير سجل المد والجزر إلى صندوق في الكهف وإشارة بوق قديمة.',
        choices: {
          c_lantern_study: { label: 'الصعود إلى القبة الزجاجية للفانوس' },
          c_tunnel: { label: 'النزول عبر الممر الحجري إلى الكهف' },
          c_oil_watch: { label: 'إشعال مصباح الزيت الاحتياطي ومراقبة البحر بهدوء' },
        },
      },
      tide_cave: {
        title: 'الكهف الرنان',
        body: 'تتلألأ المياه الزمردية تحت أقواس صخرية مضاءة طبيعيًا، وفي العمق يستقر صندوق حديدي بجانب بوق برونزي.',
        choices: {
          c_unlock_chest: { label: 'فتح الصندوق بالمفتاح النحاسي' },
          c_sound_horn: { label: 'النفخ في البوق البرونزي داخل الكهف' },
          c_retreat_watch: { label: 'العودة للأعلى قبل أن يغلق المد العالي المدخل' },
        },
      },
      lantern_room: {
        title: 'غرفة الفانوس الزجاجية',
        body: 'ينقر المطر الزجاج المنحني بينما يدور الحامل فارغًا دون قلبه البلوري والسفينة تقترب من الصخور.',
        choices: {
          c_fit_prism: { label: 'تركيب العدسة المنشورية في الحامل الدوار' },
          c_read_chart: { label: 'إرسال إشارة البوق من سجل المد والجزر' },
          c_light_wick: { label: 'إشعال الفتيل الإضافي لضوء هادئ ومستقر' },
        },
      },
      end_prism_beacon: {
        title: 'الشعاع الزمردي',
        endingTitle: 'استعادة ضوء المنارة',
        endingSummary: 'تستقر العدسة المنشورية وتقطع العاصفة بشعاع ساطع، فتغير السفينة مسارها بأمان وتقرع جرس الامتنان ثلاثًا.',
        body: 'ينسدل الضوء الأبيض والأخضر فوق الأمواج ليقود السفينة إلى الميناء الهادئ.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'أرشيف الشعاب',
        endingTitle: 'خريطة الأرخبيل الغارق',
        endingSummary: 'يفتح المفتاح النحاسي حافظة محكمة تحوي خرائط بحرية نادرة تكشف الممرات الآمنة بين الصخور.',
        body: 'تبقى الرقوق الجافة دليلًا مضمونًا لكل رحلة بحرية قادمة.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'نشيد المد الزجاجي',
        endingTitle: 'استيقاظ المد المضيء',
        endingSummary: 'يوقظ صدى البوق كائنات مضيئة على طول الشعاب فتتوهج الحدود البحرية بوضوح حتى الفجر.',
        body: 'يتحول خط الأمواج إلى شريط فيروزي متوهج يرشد البحارة طبيعيًا.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'حراسة هادئة',
        endingTitle: 'السكون بعد العاصفة',
        endingSummary: 'مع دفء المصباح واستقرار الضغط الجوي تنقشع العاصفة بسلام وترسو السفينة عند الفجر.',
        body: 'تهدأ الرياح مع شروق الشمس وتحلق النوارس فوق البرج الآمن.',
        choices: {},
      },
    },
  },
  hi: {
    title: 'कांच ज्वार का प्रकाशस्तंभ',
    subtitle: 'तूफानी समुद्र तट का एक प्रकाशस्तंभ जहाँ प्रिज्म लेंस और समुद्री गुफाएँ रहस्य छिपाती हैं।',
    genre: 'तटीय रहस्य',
    readingTime: '4 मिनट',
    teaser: 'लहरें मीनार से टकरा रही हैं और दूर एक जहाज़ बिना रोशनी के चट्टानों की ओर बढ़ रहा है।',
    items: {
      prism_lens: { name: 'प्रिज्म लेंस', clue: 'तराशा हुआ कांच जो प्रकाश किरण को केंद्रित करता है।' },
      brass_key: { name: 'पीतल की चाबी', clue: 'लंगर के निशान वाली पुरानी चाबी।' },
      tidal_chart: { name: 'ज्वार पंजिका', clue: 'समुद्री चट्टानों और गुफा संकेतों का नक्शा।' },
    },
    scenes: {
      start: {
        title: 'साँझ का आगमन',
        body: 'तेज़ हवा भीगी सीढ़ियों से टकरा रही है। बारिश के बीच एक जहाज़ की धीमी रोशनी चट्टानों के पास दिखती है जबकि मीनार का मुख्य दीप बुझा हुआ है।',
        choices: {
          c_jetty: { label: 'तूफानी घाट की तलाशी लें', hint: 'बंधे संदूक को देखें' },
          c_stairs: { label: 'घुमावदार सीढ़ियाँ चढ़ें', hint: 'अलमारी की जांच करें' },
          c_study: { label: 'रक्षक के कक्ष में जाएँ', hint: 'नक्शे और डायरियाँ देखें' },
        },
      },
      storm_jetty: {
        title: 'तूफानी घाट',
        body: 'लकड़ी के पटरों पर झाग बह रहा है। एक कांस्य पेटी के भीतर से आपको अगली लहर आने से पहले ही पीतल की चाबी मिल जाती है।',
        choices: {
          c_cave: { label: 'चट्टान के नीचे समुद्री गुफा में उतरें' },
          c_climb: { label: 'जल्दी ऊपर लालटेन कक्ष की ओर बढ़ें' },
        },
      },
      spiral_stairs: {
        title: 'घुमावदार चौकी',
        body: 'आधी ऊँचाई पर मखमल से सजी अलमारी हवा से खुल जाती है, जिसके भीतर साबुत प्रिज्म लेंस रखा है।',
        choices: {
          c_lantern: { label: 'लेंस को सीधे लालटेन कक्ष में ले जाएँ' },
          c_desk: { label: 'जानकारी के लिए रक्षक के कक्ष में जाएँ' },
        },
      },
      keeper_study: {
        title: 'रक्षक का अध्ययन कक्ष',
        body: 'मेज़ पर नमी भरी डायरियाँ और बैरोमीटर रखा है। ज्वार पंजिका गुफा के संदूक और कोहरे के भोंपू संकेत दिखाती है।',
        choices: {
          c_lantern_study: { label: 'ऊपर कांच के लालटेन गुंबद में जाएँ' },
          c_tunnel: { label: 'पत्थर के रास्ते से ज्वार गुफा में उतरें' },
          c_oil_watch: { label: 'अतिरिक्त तेल का दीया जलाकर शांत पहरा दें' },
        },
      },
      tide_cave: {
        title: 'गूंजती ज्वार गुफा',
        body: 'चमकते पानी के पास एक कील जड़ा संदूक और पुराना कांस्य भोंपू रखा है।',
        choices: {
          c_unlock_chest: { label: 'पीतल की चाबी से संदूक खोलें' },
          c_sound_horn: { label: 'गुफा में कांस्य भोंपू बजाएँ' },
          c_retreat_watch: { label: 'ऊँचा ज्वार आने से पहले ऊपर लौटें' },
        },
      },
      lantern_room: {
        title: 'कांच का लालटेन कक्ष',
        body: 'घूमने वाला ढांचा अपने मुख्य लेंस के बिना खाली घूम रहा है और जहाज़ करीब आ रहा है।',
        choices: {
          c_fit_prism: { label: 'घूमते ढांचे में प्रिज्म लेंस लगाएँ' },
          c_read_chart: { label: 'ज्वार पंजिका का ध्वनि संकेत दें' },
          c_light_wick: { label: 'सहायक बत्ती जलाकर स्थिर रोशनी रखें' },
        },
      },
      end_prism_beacon: {
        title: 'पन्ना किरण',
        endingTitle: 'प्रकाशस्तंभ पुनः प्रज्वलित',
        endingSummary: 'प्रिज्म लेंस से निकली तेज़ किरण तूफान को चीर देती है और जहाज़ सुरक्षित बंदरगाह की ओर मुड़ जाता है।',
        body: 'सफेद और हरे प्रकाश की धारा समुद्र पर मार्ग बनाती है और जहाज़ धन्यवाद में तीन घंटियाँ बजाता है।',
        choices: {},
      },
      end_submerged_chart: {
        title: 'जलमग्न नक्शा',
        endingTitle: 'डूबे द्वीपसमूह का मानचित्र',
        endingSummary: 'पीतल की चाबी से प्राचीन जलरोधक नक्शे मिलते हैं जो सुरक्षित समुद्री रास्ते दर्शाते हैं।',
        body: 'ये सुरक्षित चर्मपत्र आने वाली हर समुद्री यात्रा के लिए अमूल्य मार्गदर्शक बनते हैं।',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'कांच ज्वार का नाद',
        endingTitle: 'चमकता ज्वार जाग उठा',
        endingSummary: 'भोंपू की गूंज से रीफ के पास प्राकृतिक चमक वाले सूक्ष्म जीव जगमगा उठते हैं।',
        body: 'पूरा समुद्री किनारा भोर तक नीली-हरी आभा से चमकता रहता है।',
        choices: {},
      },
      end_quiet_watch: {
        title: 'शांत पहरा',
        endingTitle: 'सुकून भरी सुबह',
        endingSummary: 'खिड़की में जलते दीये के साथ तूफान धीरे-धीरे थम जाता है और सुबह जहाज़ सुरक्षित लंगर डालता है।',
        body: 'भोर होते ही समुद्र शांत हो जाता है और मीनार के ऊपर समुद्री पक्षी उड़ने लगते हैं।',
        choices: {},
      },
    },
  },
  ru: {
    title: 'Маяк Стеклянного Прилива',
    subtitle: 'Штормовая башня на утёсе, где призматическая линза и морские гроты хранят сигналы.',
    genre: 'Морская тайна',
    readingTime: '4 мин',
    teaser: 'Волны бьют в скалу, а в темноте к рифам приближается шхуна без маячного луча.',
    items: {
      prism_lens: { name: 'Призматическая линза', clue: 'Огранённый хрусталь, собирающий луч маяка.' },
      brass_key: { name: 'Латунный ключ', clue: 'Тяжёлый ключ смотрителя с якорем.' },
      tidal_chart: { name: 'Журнал приливов', clue: 'Карта рифов и сигналов туманного горна.' },
    },
    scenes: {
      start: {
        title: 'Прибытие в сумерках',
        body: 'Ветер хлещет по мокрым ступеням маяка. Сквозь дождь виден слабый огонь шхуны у внешних мелей, а главный фонарь башни всё ещё тёмен.',
        choices: {
          c_jetty: { label: 'Осмотреть штормовой причал', hint: 'Проверить прикованный ларь' },
          c_stairs: { label: 'Подняться по винтовой лестнице', hint: 'Заглянуть в шкаф на площадке' },
          c_study: { label: 'Зайти в кабинет смотрителя', hint: 'Найти судовые журналы' },
        },
      },
      storm_jetty: {
        title: 'Штормовой причал',
        body: 'Пена катится по доскам. В бронзовом футляре у сваи вы находите тяжёлый Латунный ключ за миг до новой волны.',
        choices: {
          c_cave: { label: 'Спуститься в приливный грот под утёсом' },
          c_climb: { label: 'Поспешить вверх в фонарную башню' },
        },
      },
      spiral_stairs: {
        title: 'Винтовая площадка',
        body: 'На полпути вверх от сквозняка распахивается бархатный шкафчик, где целой и невредимой лежит хрустальная Призматическая линза.',
        choices: {
          c_lantern: { label: 'Отнести линзу прямо к фонарю' },
          c_desk: { label: 'Заглянуть в кабинет смотрителя' },
        },
      },
      keeper_study: {
        title: 'Кабинет смотрителя',
        body: 'На дубовом столе лежат просоленные тетради и барометр. Журнал приливов указывает на сундук в гроте и код горна.',
        choices: {
          c_lantern_study: { label: 'Подняться под стеклянный купол фонаря' },
          c_tunnel: { label: 'Спуститься каменным ходом в грот' },
          c_oil_watch: { label: 'Зажечь запасную керосиновую лампу и нести вахту' },
        },
      },
      tide_cave: {
        title: 'Поющий грот',
        body: 'Изумрудная вода плещется под светящимися сводами. В глубине стоит кованый сундук рядом с бронзовым раструбом горна.',
        choices: {
          c_unlock_chest: { label: 'Открыть сундук Латунным ключом' },
          c_sound_horn: { label: 'Подать звук в бронзовый горн под сводами' },
          c_retreat_watch: { label: 'Вернуться наверх до полного прилива' },
        },
      },
      lantern_room: {
        title: 'Фонарная комната',
        body: 'Дождь барабанит по изогнутым стёклам. Вращающаяся рама пустует без оптики, а шхуна всё ближе к камням.',
        choices: {
          c_fit_prism: { label: 'Установить Призматическую линзу в раму' },
          c_read_chart: { label: 'Подать сигнал по Журналу приливов' },
          c_light_wick: { label: 'Зажечь вспомогательный фитиль для ровного света' },
        },
      },
      end_prism_beacon: {
        title: 'Изумрудный луч',
        endingTitle: 'Маяк зажжён вновь',
        endingSummary: 'Линза фокусирует мощный луч сквозь шквал. Шхуна благополучно огибает риф и отвечает тремя ударами колокола.',
        body: 'Бело-зелёная полоса света ведёт корабль в спокойную гавань.',
        choices: {},
      },
      end_submerged_chart: {
        title: 'Архив рифов',
        endingTitle: 'Карта затонувшего архипелага',
        endingSummary: 'Латунный ключ открывает герметичный медный тубус со старинными лоциями безопасных проходов.',
        body: 'Сухие пергаменты сохранили забытые фарватеры для будущих капитанов.',
        choices: {},
      },
      end_foghorn_signal: {
        title: 'Хор Стеклянного Прилива',
        endingTitle: 'Пробуждение светящейся воды',
        endingSummary: 'Низкий гул горна пробуждает биолюминесцентный планктон, и вся кромка рифа светится до рассвета.',
        body: 'Бирюзовое сияние само очерчивает опасные мели вдоль бухты.',
        choices: {},
      },
      end_quiet_watch: {
        title: 'Тихая вахта',
        endingTitle: 'Спокойный рассвет',
        endingSummary: 'При тёплом огне лампы буря постепенно стихает, и утром шхуна спокойно бросает якорь.',
        body: 'На рассвете небо проясняется, а над башней кружат чайки.',
        choices: {},
      },
    },
  },
  zh: {
    title: '琉璃潮汐灯塔',
    subtitle: '暴风雨中的海岸高塔，棱镜透镜与海蚀洞穴隐藏着古老灯标之谜。',
    genre: '海岸悬疑',
    readingTime: '4 分钟',
    teaser: '巨浪拍打峭壁，远方一艘双桅帆船正摸黑驶向暗礁。',
    items: {
      prism_lens: { name: '棱镜透镜', clue: '精细切割的海玻璃透镜，可聚焦灯塔光束。' },
      brass_key: { name: '黄铜守灯钥匙', clue: '刻有船锚徽记的防锈铜钥匙。' },
      tidal_chart: { name: '潮汐手记', clue: '标注洞穴回声与安全航道的海图。' },
    },
    scenes: {
      start: {
        title: '暮色抵达',
        body: '狂风抽打着灯塔湿滑的石阶。雨幕之外，一艘帆船微弱的桅灯正飘向礁盘，而塔顶主灯依然熄灭。',
        choices: {
          c_jetty: { label: '搜寻风暴冲刷的木栈桥', hint: '查看铁链锁箱' },
          c_stairs: { label: '登上螺旋楼梯平台', hint: '检查储物壁橱' },
          c_study: { label: '进入守灯人书房', hint: '翻找航海日志与海图' },
        },
      },
      storm_jetty: {
        title: '风暴栈桥',
        body: '浪花漫过木板。就在下一道大浪扑来前，你从柱旁的青铜铃箱里救出了沉甸甸的黄铜钥匙。',
        choices: {
          c_cave: { label: '顺崖壁走入下方的潮汐海洞' },
          c_climb: { label: '迅速返身登上灯室' },
        },
      },
      spiral_stairs: {
        title: '螺旋阶梯平台',
        body: '行至半途，天鹅绒衬里的木柜被穿堂风吹开，里面安稳放着完好无损的棱镜透镜。',
        choices: {
          c_lantern: { label: '带着透镜直接前往顶层灯室' },
          c_desk: { label: '先去守灯人书房寻找线索' },
        },
      },
      keeper_study: {
        title: '守灯人书房',
        body: '海盐浸皱的航海日记摊在橡木桌上。潮汐手记标明了海洞暗箱的位置与雾号节奏。',
        choices: {
          c_lantern_study: { label: '登上玻璃灯罩穹顶' },
          c_tunnel: { label: '沿石阶通道下往潮汐海洞' },
          c_oil_watch: { label: '点亮备用油灯，静静守望海面' },
        },
      },
      tide_cave: {
        title: '回声海洞',
        body: '泛着微光的碧绿海水轻拍拱门。洞穴深处放着一只铆钉铁箱和古老的青铜雾号。',
        choices: {
          c_unlock_chest: { label: '用黄铜钥匙打开铆钉铁箱' },
          c_sound_horn: { label: '对着共鸣穹顶吹响青铜雾号' },
          c_retreat_watch: { label: '在涨潮封住洞口前返回塔内' },
        },
      },
      lantern_room: {
        title: '玻璃灯室',
        body: '雨水敲打弧形玻璃。旋转灯架空转着缺少核心光学镜片，而帆船已逼近礁石。',
        choices: {
          c_fit_prism: { label: '将棱镜透镜装入旋转灯架' },
          c_read_chart: { label: '按潮汐手记发出雾号信号' },
          c_light_wick: { label: '修剪并点亮备用灯芯提供稳定岸光' },
        },
      },
      end_prism_beacon: {
        title: '翡翠光柱',
        endingTitle: '灯塔重燃',
        endingSummary: '棱镜透镜精准落位，穿透风暴划出亮白与海绿光柱。帆船顺利绕过暗礁，鸣钟三声致谢。',
        body: '光束扫过狂风骤雨，稳稳引导航船驶入深水避风港。',
        choices: {},
      },
      end_submerged_chart: {
        title: '暗礁秘档',
        endingTitle: '沉没群岛古海图',
        endingSummary: '黄铜钥匙打开防水铜卷轴盒，露出尘封百年的安全水道图，成为后世航行的珍贵指南。',
        body: '干燥如初的羊皮海图清晰标明了琉璃礁间的隐秘航道。',
        choices: {},
      },
      end_foghorn_signal: {
        title: '琉璃潮汐合唱',
        endingTitle: '夜光海潮苏醒',
        endingSummary: '青铜雾号的共鸣唤醒礁边发光浮游生物，整片暗礁自然亮起青蓝光带直至天明。',
        body: '整片危险礁盘在浪尖勾勒出清晰轮廓，为海员照亮夜路。',
        choices: {},
      },
      end_quiet_watch: {
        title: '静夜守望',
        endingTitle: '平静守夜人',
        endingSummary: '窗畔暖灯静静燃烧，气压回升，风暴在黎明前悄然散去，海鸥重回高塔。',
        body: '天光初现时，帆船在平静海湾安全下锚。',
        choices: {},
      },
    },
  },
  ja: {
    title: '硝子潮の灯台',
    subtitle: '嵐の岬に立つ灯台で、プリズムと海食洞が古の導きを隠す物語。',
    genre: '海辺のミステリー',
    readingTime: '4分',
    teaser: '激しい波が塔を打つ夜、明かりのない沖で帆船が岩礁へ近づいている。',
    items: {
      prism_lens: { name: 'プリズムレンズ', clue: '光を鋭く集めるカットガラスのレンズ。' },
      brass_key: { name: '真鍮の灯台守の鍵', clue: '錨の紋章が刻まれた塩気のある鍵。' },
      tidal_chart: { name: '潮汐日誌', clue: '岩礁の水路と霧笛の合図が記された海図。' },
    },
    scenes: {
      start: {
        title: '夕暮れの到着',
        body: '濡れた石段に強風が吹きつける。雨の向こうで帆船の小さな灯りが暗礁へ流されているのに、灯台の主灯は消えたままだ。',
        choices: {
          c_jetty: { label: '嵐の桟橋を調べる', hint: '鎖で留めた箱を確認' },
          c_stairs: { label: '螺旋階段を上がる', hint: '踊り場の棚を開く' },
          c_study: { label: '灯台守の書斎に入る', hint: '日誌と海図を探す' },
        },
      },
      storm_jetty: {
        title: '嵐の桟橋',
        body: '波しぶきが板を洗う。柱に繋がれた青銅の箱から、次の大波が来る直前に真鍮の鍵を救い出した。',
        choices: {
          c_cave: { label: '崖下の海食洞へ降りる' },
          c_climb: { label: '急いで上階の灯室へ向かう' },
        },
      },
      spiral_stairs: {
        title: '螺旋の踊り場',
        body: '階段の途中でベルベット張りの戸棚が風に開き、無傷のプリズムレンズが静かに輝いていた。',
        choices: {
          c_lantern: { label: 'レンズをそのまま灯室へ運ぶ' },
          c_desk: { label: '手がかりを求めて書斎へ寄る' },
        },
      },
      keeper_study: {
        title: '灯台守の書斎',
        body: '塩で波打った日誌と気圧計が机に並ぶ。潮汐日誌は洞窟の木箱と霧笛のリズムを示していた。',
        choices: {
          c_lantern_study: { label: 'ガラス張りの灯室へ上がる' },
          c_tunnel: { label: '石の抜け道から潮の洞窟へ降りる' },
          c_oil_watch: { label: '予備のオイルランプを灯し静かに見守る' },
        },
      },
      tide_cave: {
        title: '響きの潮洞窟',
        body: '淡い発光に照らされたエメラルドの潮が満ちる奥に、鋲打ちの木箱と青銅の霧笛がある。',
        choices: {
          c_unlock_chest: { label: '真鍮の鍵で木箱を開ける' },
          c_sound_horn: { label: '反響する洞窟で青銅の霧笛を吹く' },
          c_retreat_watch: { label: '満潮で入口が閉じる前に戻る' },
        },
      },
      lantern_room: {
        title: 'ガラスの灯室',
        body: '雨粒が曲面ガラスを叩く。回転台は光学コアを欠いたまま空回りし、帆船が岩場に迫る。',
        choices: {
          c_fit_prism: { label: 'プリズムレンズを回転台に装着する' },
          c_read_chart: { label: '潮汐日誌の合図を鳴らす' },
          c_light_wick: { label: '補助の灯芯に火を灯して穏やかな光を保つ' },
        },
      },
      end_prism_beacon: {
        title: '翠玉の閃光',
        endingTitle: '灯台の光、復活',
        endingSummary: 'プリズムレンズが嵐を切り裂く閃光を放ち、帆船は岩礁をかわして感謝の鐘を三度鳴らした。',
        body: '白と海緑の光条が海面を掃き、船を安全な港へ導く。',
        choices: {},
      },
      end_submerged_chart: {
        title: '岩礁の書庫',
        endingTitle: '沈める群島の古海図',
        endingSummary: '真鍮の鍵で開いた防水筒から、安全な隠し水路を記した貴重な古海図が発見された。',
        body: '乾いた羊皮紙の海図は、これからの航海の確かな道標となる。',
        choices: {},
      },
      end_foghorn_signal: {
        title: '硝子潮の共鳴',
        endingTitle: '発光する潮の目覚め',
        endingSummary: '青銅の響きが岩礁沿いの発光プランクトンを呼び覚まし、朝まで海面が青緑に輝いた。',
        body: '危険な浅瀬の輪郭が光の帯となって自然に浮かび上がる。',
        choices: {},
      },
      end_quiet_watch: {
        title: '静かな夜番',
        endingTitle: '穏やかな夜明け',
        endingSummary: '窓辺の温かい灯りとともに嵐は静まり、朝には帆船が穏やかな入り江へ錨を下ろした。',
        body: '夜明けの空をカモメが舞い、静けさが岬に戻る。',
        choices: {},
      },
    },
  },
};
