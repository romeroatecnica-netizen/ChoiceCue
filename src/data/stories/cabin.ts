import type { LangCode, LocalizedStoryContent } from '../../types/story';

export const CABIN_CONTENT: Record<LangCode, LocalizedStoryContent> = {
  en: {
    title: 'The Winter Pine Cabin',
    subtitle: 'A snow-blanketed cedar lodge where auroras, frozen trails, and hearth journals intertwine.',
    genre: 'Alpine Folklore',
    readingTime: '4 min',
    teaser: 'Fresh powder muffles the pine forest as emerald ribbons stir across the northern sky.',
    items: {
      iron_lantern: { name: 'Iron Storm Lantern', clue: 'Windproof brass-and-iron lamp with frosted glass.' },
      hearth_ember: { name: 'Cedar Hearth Ember', clue: 'Glowing resinous cedar cone that warms any grate.' },
      cedar_journal: { name: 'Ranger’s Cedar Journal', clue: 'Carved wooden notebook mapping ridge trails and wildlife.' },
    },
    scenes: {
      start: {
        title: 'Snowfall at First Stars',
        body: 'Heavy snow crowns the tall pines around the quiet cabin. Dusk settles cobalt-blue while faint bells echo somewhere along the upper timber ridge.',
        choices: {
          c_porch: { label: 'Check the snowy cedar porch', hint: 'Inspect the hanging hook' },
          c_creek: { label: 'Walk down to the frozen creek', hint: 'Look inside the hollow stump' },
          c_hearth_first: { label: 'Step inside to the stone hearth', hint: 'Tend the banked coals' },
        },
      },
      cedar_porch: {
        title: 'The Cedar Porch',
        body: 'Icicles chime softly along the eaves. Hanging beside the snowshoes is a sturdy Iron Storm Lantern still filled with clear lamp oil.',
        choices: {
          c_ridge: { label: 'Snowshoe up toward the pine ridge lookout' },
          c_cellar: { label: 'Lift the storm-door into the root cellar' },
        },
      },
      frozen_creek: {
        title: 'The Frozen Creek',
        body: 'Clear ice frames silver pebbles and delicate deer tracks. Tucked inside a dry cedar hollow sits the weatherproof Ranger’s Cedar Journal.',
        choices: {
          c_ridge_creek: { label: 'Follow the ridge switchback uphill' },
          c_hearth_creek: { label: 'Return indoors to warm up by the stone hearth' },
        },
      },
      stone_hearth: {
        title: 'The Stone Hearth',
        body: 'Rough river-stone holds the scent of pine smoke. Beneath warm ash glows a bright Cedar Hearth Ember ready to catch fresh kindling.',
        choices: {
          c_cellar_hearth: { label: 'Descend the wooden steps to the root cellar' },
          c_sleep_snow: { label: 'Brew pine-needle tea and rest peacefully till morning' },
        },
      },
      ridge_lookout: {
        title: 'Pine Ridge Lookout',
        body: 'Above the treeline, emerald aurora ribbons ripple across the stars. Below the pass, faint sleigh bells pause in the drifting snow while silver hoofprints cross the clearing.',
        choices: {
          c_signal_aurora: { label: 'Lift the Iron Lantern to guide the winter sleigh' },
          c_follow_tracks: { label: 'Follow the silent silver hoofprints into the glade' },
          c_head_inside: { label: 'Head back down into the warm cabin' },
        },
      },
      root_cellar: {
        title: 'The Cedar Root Cellar',
        body: 'Shelves of wildberry preserves and stacked birchwood frame a locked ranger map-drawer beside an old brass brazier.',
        choices: {
          c_open_journal: { label: 'Match the drawer dial using the Cedar Journal' },
          c_ember_lantern: { label: 'Light the emergency ridge flare with the Hearth Ember' },
          c_bank_fire: { label: 'Carry dry birch logs back up for a quiet night' },
        },
      },
      end_aurora_ridge: {
        title: 'Beacon Beneath the Aurora',
        endingTitle: 'The Winter Sleigh Guided Home',
        endingSummary: 'Your warm amber signal cuts across the snowy pass beneath the northern lights, bringing the ranger sleigh safely to the cabin porch.',
        body: 'Laughter and sleigh bells fill the clearing as hot cider is poured beside the glowing windows.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Map of the Old Pine Pass',
        endingTitle: 'The Ranger’s Hidden Chronicle',
        endingSummary: 'Your Cedar Journal unlocks the secret drawer, revealing decades of hand-painted alpine maps and spring wildflower trails.',
        body: 'Watercolor sketches of snow peaks and hidden cabins unfold cleanly across the cellar table.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Clearing of Quiet Stars',
        endingTitle: 'The Frost-Stag Herd',
        endingSummary: 'Following the silent tracks into the moonlit clearing reveals a majestic herd of white winter stags resting beneath the aurora.',
        body: 'Steam curls from their antlers in the crisp air before they melt silently back into the pines.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Embers Till Morning',
        endingTitle: 'Snowbound Sanctuary',
        endingSummary: 'With crackling birchwood, pine-needle tea, and snow hushed against the panes, the cabin becomes a haven of deep winter calm.',
        body: 'Golden dawn filters through frosted needles onto a silent blanket of fresh snow.',
        choices: {},
      },
    },
  },
  es: {
    title: 'La Cabaña de los Pinos de Invierno',
    subtitle: 'Un refugio de cedro bajo la nieve donde auroras, senderos helados y diarios del hogar se cruzan.',
    genre: 'Folclore Alpino',
    readingTime: '4 min',
    teaser: 'La nieve amortigua el bosque de pinos mientras cintas esmeralda ondulan en el cielo del norte.',
    items: {
      iron_lantern: { name: 'Farol de Hierro', clue: 'Lámpara cortaviento con cristal esmerilado.' },
      hearth_ember: { name: 'Brasa de Cedro', clue: 'Piña resinosa encendida que reaviva cualquier hogar.' },
      cedar_journal: { name: 'Diario de Cedro', clue: 'Cuaderno tallado con rutas de cumbre y huellas.' },
    },
    scenes: {
      start: {
        title: 'Nevada Bajo las Primeras Estrellas',
        body: 'La nieve corona los altos pinos alrededor de la cabaña. Cae un crepúsculo cobalto y suenan campanillas lejanas en el paso alto.',
        choices: {
          c_porch: { label: 'Revisar el porche nevado de cedro', hint: 'Mirar el gancho del muro' },
          c_creek: { label: 'Bajar hasta el arroyo helado', hint: 'Buscar en el tronco hueco' },
          c_hearth_first: { label: 'Entrar junto a la chimenea de piedra', hint: 'Avivar las brasas' },
        },
      },
      cedar_porch: {
        title: 'El Porche de Cedro',
        body: 'Carámbanos tintinean en el alero. Junto a las raquetas cuelga un robusto Farol de Hierro lleno de aceite.',
        choices: {
          c_ridge: { label: 'Subir hacia el mirador de la cresta' },
          c_cellar: { label: 'Abrir la trampilla de la bodega' },
        },
      },
      frozen_creek: {
        title: 'El Arroyo Helado',
        body: 'El hielo cristalino enmarca huellas de ciervo. En un hueco seco de cedro descansa el Diario de Cedro del guardabosques.',
        choices: {
          c_ridge_creek: { label: 'Seguir el sendero hacia la cresta' },
          c_hearth_creek: { label: 'Volver dentro junto a la chimenea' },
        },
      },
      stone_hearth: {
        title: 'La Chimenea de Piedra',
        body: 'La piedra de río guarda aroma a pino. Bajo la ceniza tibia late una Brasa de Cedro luminosa.',
        choices: {
          c_cellar_hearth: { label: 'Bajar por las escaleras a la bodega' },
          c_sleep_snow: { label: 'Preparar té de pino y descansar en calma' },
        },
      },
      ridge_lookout: {
        title: 'Mirador de la Cresta',
        body: 'Sobre los pinos baila la aurora esmeralda. Abajo en el paso se detienen unos cascabeles mientras huellas plateadas cruzan el claro.',
        choices: {
          c_signal_aurora: { label: 'Alzar el Farol de Hierro para guiar el trineo' },
          c_follow_tracks: { label: 'Seguir las huellas silenciosas hacia el claro' },
          c_head_inside: { label: 'Regresar al calor de la cabaña' },
        },
      },
      root_cellar: {
        title: 'La Bodega de Cedro',
        body: 'Tarros de bayas y leña de abedul rodean un cajón cerrado con mapas junto a un brasero.',
        choices: {
          c_open_journal: { label: 'Abrir el cajón usando el Diario de Cedro' },
          c_ember_lantern: { label: 'Encender la bengala de cumbre con la Brasa de Cedro' },
          c_bank_fire: { label: 'Subir leña seca para pasar una noche serena' },
        },
      },
      end_aurora_ridge: {
        title: 'Faro Bajo la Aurora',
        endingTitle: 'Trineo Guiado a Casa',
        endingSummary: 'Tu señal ámbar atraviesa el paso nevado bajo la aurora boreal y guía el trineo sano y salvo al porche.',
        body: 'Risas y cascabeles llenan el claro mientras se sirve sidra caliente.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Mapa del Paso Antiguo',
        endingTitle: 'La Crónica del Guardabosques',
        endingSummary: 'El Diario de Cedro abre el cajón secreto revelando acuarelas alpinas y senderos olvidados.',
        body: 'Láminas pintadas a mano muestran cumbres y refugios escondidos.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Claro de Estrellas Quietud',
        endingTitle: 'La Manada de Ciervos de Escarcha',
        endingSummary: 'Las huellas conducen a un claro lunar donde descansan majestuosos ciervos blancos bajo la aurora.',
        body: 'El vaho flota en el aire puro antes de que desaparezcan entre los pinos.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Brasas Hasta el Alba',
        endingTitle: 'Refugio Invernal',
        endingSummary: 'Con leña crepitante y nieve cayendo en silencio, la cabaña se vuelve un remanso de paz.',
        body: 'La luz dorada del amanecer ilumina el manto intacto de nieve fresca.',
        choices: {},
      },
    },
  },
  fr: {
    title: 'Le Chalet des Pins d’Hiver',
    subtitle: 'Un refuge de cèdre sous la neige où aurores, sentiers gelés et journaux du foyer s’entrelacent.',
    genre: 'Folklore Alpin',
    readingTime: '4 min',
    teaser: 'La neige feutre la forêt tandis que des rubans émeraude dansent au nord.',
    items: {
      iron_lantern: { name: 'Lanterne en Fer', clue: 'Lampe tempête résistante au vent.' },
      hearth_ember: { name: 'Braise de Cèdre', clue: 'Cône résineux rougeoyant ravivant le feu.' },
      cedar_journal: { name: 'Journal de Cèdre', clue: 'Carnet sculpté des pistes de crête.' },
    },
    scenes: {
      start: {
        title: 'Neige aux Premières Étoiles',
        body: 'La neige coiffe les grands pins. Des grelots lointains résonnent près du col dans le crépuscule bleu.',
        choices: {
          c_porch: { label: 'Inspecter le porche enneigé', hint: 'Voir le crochet' },
          c_creek: { label: 'Descendre au ruisseau gelé', hint: 'Fouiller le tronc creux' },
          c_hearth_first: { label: 'Entrer près de l’âtre en pierre', hint: 'Raviver les braises' },
        },
      },
      cedar_porch: {
        title: 'Le Porche de Cèdre',
        body: 'Des glaçons tintent. Près des raquettes pend une solide Lanterne en Fer.',
        choices: {
          c_ridge: { label: 'Monter vers le belvédère de la crête' },
          c_cellar: { label: 'Ouvrir le cellier souterrain' },
        },
      },
      frozen_creek: {
        title: 'Le Ruisseau Gelé',
        body: 'La glace révèle des traces de cerf et un Journal de Cèdre intact dans une souche sèche.',
        choices: {
          c_ridge_creek: { label: 'Suivre le sentier vers la crête' },
          c_hearth_creek: { label: 'Rentrer se réchauffer près de l’âtre' },
        },
      },
      stone_hearth: {
        title: 'L’Âtre en Pierre',
        body: 'Sous la cendre tiède rougeoie une Braise de Cèdre prête pour la flambée.',
        choices: {
          c_cellar_hearth: { label: 'Descendre au cellier de cèdre' },
          c_sleep_snow: { label: 'Infuser du thé aux aiguilles de pin jusqu’au matin' },
        },
      },
      ridge_lookout: {
        title: 'Belvédère de la Crête',
        body: 'L’aurore boréale ondule au-dessus des cimes tandis que des grelots hésitent dans la neige.',
        choices: {
          c_signal_aurora: { label: 'Lever la Lanterne en Fer pour guider le traîneau' },
          c_follow_tracks: { label: 'Suivre les empreintes argentées dans la clairière' },
          c_head_inside: { label: 'Redescendre au chaud dans le chalet' },
        },
      },
      root_cellar: {
        title: 'Le Cellier de Cèdre',
        body: 'Des conserves de baies bordent un tiroir verrouillé et un vieux brasero.',
        choices: {
          c_open_journal: { label: 'Ouvrir le tiroir grâce au Journal de Cèdre' },
          c_ember_lantern: { label: 'Allumer le signal de crête avec la Braise de Cèdre' },
          c_bank_fire: { label: 'Remonter du bouleau sec pour une nuit calme' },
        },
      },
      end_aurora_ridge: {
        title: 'Signal Sous l’Aurore',
        endingTitle: 'Traîneau Guidé à Bon Port',
        endingSummary: 'Votre lumière ambre guide le traîneau à travers le col jusqu’au porche accueillant.',
        body: 'Les rires et le cidre chaud réchauffent la veillée sous les étoiles.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Carte de l’Ancien Col',
        endingTitle: 'La Chronique du Garde',
        endingSummary: 'Le journal révèle des aquarelles alpines et d’anciens sentiers fleuris de printemps.',
        body: 'De magnifiques esquisses se déploient sur la table de bois.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Clairière Silencieuse',
        endingTitle: 'La Harde des Cerfs de Givre',
        endingSummary: 'Les traces mènent à une harde majestueuse de cerfs blancs paisibles sous l’aurore.',
        body: 'La buée danse dans l’air pur avant qu’ils ne regagnent les pins.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Braises Jusqu’à l’Aube',
        endingTitle: 'Sanctuaire d’Hiver',
        endingSummary: 'Au son du feu qui crépite, la neige enveloppe le chalet d’une paix profonde.',
        body: 'Le soleil levant dore les branches givrées au matin calme.',
        choices: {},
      },
    },
  },
  de: {
    title: 'Die Winter-Kiefernhütte',
    subtitle: 'Eine verschneite Zedernhütte zwischen Polarlichtern, Eisbach und altem Kaminbuch.',
    genre: 'Alpen-Folklore',
    readingTime: '4 Min.',
    teaser: 'Frischer Pulverschnee dämpft den Wald, während Polarlichter am Nordhimmel glühen.',
    items: {
      iron_lantern: { name: 'Eiserne Sturmlaterne', clue: 'Windfeste Lampe mit mattiertem Glas.' },
      hearth_ember: { name: 'Zedern-Glut', clue: 'Glühender Harzzapfen zum Entfachen des Feuers.' },
      cedar_journal: { name: 'Zedern-Tagebuch', clue: 'Geschnitztes Notizbuch mit Gratpfaden.' },
    },
    scenes: {
      start: {
        title: 'Schneefall unter Sternen',
        body: 'Tiefer Schnee ruht auf den Kiefern. In der blauen Dämmerung klingen ferne Schlittenglöckchen vom Pass.',
        choices: {
          c_porch: { label: 'Die verschneite Veranda prüfen', hint: 'Wandhaken ansehen' },
          c_creek: { label: 'Zum gefrorenen Bach gehen', hint: 'Baumstumpf absuchen' },
          c_hearth_first: { label: 'Zum Steinkamin hineingehen', hint: 'Glut anfachen' },
        },
      },
      cedar_porch: {
        title: 'Die Zedernveranda',
        body: 'Eiszapfen klirren leise. Neben den Schneeschuhen hängt eine gefüllte Eiserne Sturmlaterne.',
        choices: {
          c_ridge: { label: 'Zum Kiefern-Kamm hinaufsteigen' },
          c_cellar: { label: 'Die Kellerklappe öffnen' },
        },
      },
      frozen_creek: {
        title: 'Der Gefrorene Bach',
        body: 'Klares Eis zeigt Hirschspuren. In einer trockenen Höhlung liegt das Zedern-Tagebuch.',
        choices: {
          c_ridge_creek: { label: 'Dem Pfad zum Grat folgen' },
          c_hearth_creek: { label: 'Zurück zum warmen Steinkamin' },
        },
      },
      stone_hearth: {
        title: 'Der Steinkamin',
        body: 'Unter warmer Asche leuchtet eine helle Zedern-Glut bereit für frisches Holz.',
        choices: {
          c_cellar_hearth: { label: 'In den Vorratskeller hinabsteigen' },
          c_sleep_snow: { label: 'Kiefernnadeltee kochen und ruhig bis morgen ruhen' },
        },
      },
      ridge_lookout: {
        title: 'Grat-Ausblick',
        body: 'Über den Wipfeln schimmert das Polarlicht. Unten hält ein Schlitten im Schnee, während silberne Spuren locken.',
        choices: {
          c_signal_aurora: { label: 'Die Sturmlaterne hochhalten und den Schlitten leiten' },
          c_follow_tracks: { label: 'Den stillen Spuren auf die Lichtung folgen' },
          c_head_inside: { label: 'Zurück in die warme Hütte gehen' },
        },
      },
      root_cellar: {
        title: 'Der Vorratskeller',
        body: 'Beerenkonserven und Birkenholz umgeben eine verschlossene Kartenschublade.',
        choices: {
          c_open_journal: { label: 'Die Schublade mit dem Zedern-Tagebuch öffnen' },
          c_ember_lantern: { label: 'Das Bergsignal mit der Zedern-Glut entzünden' },
          c_bank_fire: { label: 'Trockenes Holz für eine ruhige Nacht hinauftragen' },
        },
      },
      end_aurora_ridge: {
        title: 'Leuchtfeuer unter Polarlicht',
        endingTitle: 'Schlitten Sicher Geführt',
        endingSummary: 'Dein warmes Licht leitet den Schlitten sicher durch den Schneepass zur Hütte.',
        body: 'Heißer Apfelpunsch und Lachen erfüllen die verschneite Veranda.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Karte des Alten Passes',
        endingTitle: 'Chronik des Waldläufers',
        endingSummary: 'Das Tagebuch öffnet die Schublade voller handgemalter Aquarellkarten.',
        body: 'Verborgene Bergpfade entfalten sich auf dem Holztisch.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Stille Sternenlichtung',
        endingTitle: 'Herde der Frosthirsche',
        endingSummary: 'Auf der mondhellen Lichtung ruht eine Herde weißer Winterhirsche unter dem Polarlicht.',
        body: 'Lautlos verschwinden sie wieder zwischen den verschneiten Stämmen.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Glut bis zum Morgen',
        endingTitle: 'Verschneite Zuflucht',
        endingSummary: 'Bei knisterndem Birkenfeuer und heißem Tee sinkt tiefer Winterfrieden über das Tal.',
        body: 'Goldenes Morgenlicht fällt auf unberührten Neuschnee.',
        choices: {},
      },
    },
  },
  pt: {
    title: 'A Cabana dos Pinheiros de Inverno',
    subtitle: 'Um refúgio de cedro sob a neve onde auroras, trilhas congeladas e diários se cruzam.',
    genre: 'Folclore Alpino',
    readingTime: '4 min',
    teaser: 'A neve abafa a floresta de pinheiros enquanto fitas esmeralda brilham no céu do norte.',
    items: {
      iron_lantern: { name: 'Lanterna de Ferro', clue: 'Lampião corta-vento com vidro fosco.' },
      hearth_ember: { name: 'Brasa de Cedro', clue: 'Pinha resinosa acesa que reaviva a lareira.' },
      cedar_journal: { name: 'Diário de Cedro', clue: 'Caderno entalhado com trilhas da crista.' },
    },
    scenes: {
      start: {
        title: 'Neve nas Primeiras Estrelas',
        body: 'Neve fofa cobre os pinheiros ao redor da cabana enquanto sinos distantes ecoam no desfiladeiro.',
        choices: {
          c_porch: { label: 'Checar a varanda nevada de cedro', hint: 'Ver o gancho' },
          c_creek: { label: 'Descer ao riacho congelado', hint: 'Olhar no tronco oco' },
          c_hearth_first: { label: 'Entrar junto à lareira de pedra', hint: 'Avivar as brasas' },
        },
      },
      cedar_porch: {
        title: 'Varanda de Cedro',
        body: 'Pingentes de gelo tilintam. Ao lado das raquetes de neve pende uma Lanterna de Ferro.',
        choices: {
          c_ridge: { label: 'Subir até o mirante da crista' },
          c_cellar: { label: 'Abrir o alçapão da adega' },
        },
      },
      frozen_creek: {
        title: 'Riacho Congelado',
        body: 'O gelo cristalino revela rastros suaves e um Diário de Cedro guardado no tronco oco.',
        choices: {
          c_ridge_creek: { label: 'Subir pela trilha da crista' },
          c_hearth_creek: { label: 'Voltar para o calor da lareira' },
        },
      },
      stone_hearth: {
        title: 'Lareira de Pedra',
        body: 'Sob as cinzas mornas brilha uma Brasa de Cedro pronta para reacender o fogo.',
        choices: {
          c_cellar_hearth: { label: 'Descer à adega de cedro' },
          c_sleep_snow: { label: 'Preparar chá de pinheiro e descansar até de manhã' },
        },
      },
      ridge_lookout: {
        title: 'Mirante da Crista',
        body: 'A aurora verde ondula sobre os pinheiros enquanto guizos param na neve lá embaixo.',
        choices: {
          c_signal_aurora: { label: 'Ergue a Lanterna de Ferro para guiar o trenó' },
          c_follow_tracks: { label: 'Seguir os rastros prateados na clareira' },
          c_head_inside: { label: 'Voltar para dentro da cabana aquecida' },
        },
      },
      root_cellar: {
        title: 'Adega de Cedro',
        body: 'Compotas silvestres e lenha de bétula cercam uma gaveta trancada com mapas.',
        choices: {
          c_open_journal: { label: 'Destrancar a gaveta com o Diário de Cedro' },
          c_ember_lantern: { label: 'Acender o sinal da crista com a Brasa de Cedro' },
          c_bank_fire: { label: 'Levar lenha seca para uma noite serena' },
        },
      },
      end_aurora_ridge: {
        title: 'Farol Sob a Aurora',
        endingTitle: 'Trenó Guiado em Segurança',
        endingSummary: 'Seu sinal âmbar atravessa a neve sob a aurora boreal e leva o trenó até a varanda.',
        body: 'Cidra quente e risos celebram a chegada junto às janelas iluminadas.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Mapa do Passo Antigo',
        endingTitle: 'Crônica Oculta do Guarda',
        endingSummary: 'O Diário de Cedro revela mapas em aquarela e trilhas secretas de primavera.',
        body: 'Esboços pintados à mão abrem-se sobre a mesa de madeira.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Clareira das Estrelas',
        endingTitle: 'Manada de Cervos da Geada',
        endingSummary: 'Os rastros levam a majestosos cervos brancos descansando sob a luz da aurora.',
        body: 'Silenciosos, eles desaparecem entre os pinheiros nevados.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Brasas Até o Amanhecer',
        endingTitle: 'Santuário de Inverno',
        endingSummary: 'Com lenha crepitante e chá morno, a cabana vira um refúgio de calma profunda.',
        body: 'A luz dourada da manhã toca o tapete intacto de neve fresca.',
        choices: {},
      },
    },
  },
  ar: {
    title: 'كوخ الصنوبر الشتوي',
    subtitle: 'ملاذ خشبي مكسو بالثلوج حيث تتلاقى الشفق القطبي والدروب المتجمدة ومذكرات الموقد.',
    genre: 'حكاية جبلية',
    readingTime: '4 دقائق',
    teaser: 'يغطي الثلج غابة الصنوبر بينما تتراقص أشرطة خضراء في سماء الشمال.',
    items: {
      iron_lantern: { name: 'فانوس العاصفة الحديدي', clue: 'مصباح مقاوم للرياح بزجاج مصنفر.' },
      hearth_ember: { name: 'جمرة أرز متقدة', clue: 'كوز صنوبر راتنجي يشتعل بدفء طويل.' },
      cedar_journal: { name: 'مفكرة الحارس الخشبية', clue: 'دفتر منقوش لخرائط القمم والآثار.' },
    },
    scenes: {
      start: {
        title: 'تساقط الثلوج عند أول النجوم',
        body: 'يكلل الثلج أشجار الصنوبر حول الكوخ بينما تتردد أجراس بعيدة في الممر الجبلي.',
        choices: {
          c_porch: { label: 'تفقد الشرفة الخشبية المثلجة', hint: 'فحص الخطاف' },
          c_creek: { label: 'النزول إلى الجدول المتجمد', hint: 'البحث في الجذع المجوف' },
          c_hearth_first: { label: 'الدخول إلى الموقد الحجري', hint: 'تفقد الجمر' },
        },
      },
      cedar_porch: {
        title: 'شرفة الأرز',
        body: 'تتدلى رقائق الجليد بهدوء وبجانب أحذية الثلج يعلق فانوس العاصفة الحديدي.',
        choices: {
          c_ridge: { label: 'الصعود نحو مرصد التل الصنوبري' },
          c_cellar: { label: 'فتح باب القبو الأرضي' },
        },
      },
      frozen_creek: {
        title: 'الجدول المتجمد',
        body: 'يعكس الجليد الصافي آثار غزلان، وداخل تجويف جاف تستقر مفكرة الحارس الخشبية.',
        choices: {
          c_ridge_creek: { label: 'متابعة المسار الصاعد إلى التل' },
          c_hearth_creek: { label: 'العودة إلى دفء الموقد الحجري' },
        },
      },
      stone_hearth: {
        title: 'الموقد الحجري',
        body: 'تحت الرماد الدافئ تتوهج جمرة أرز متقدة جاهزة لإشعال الحطب.',
        choices: {
          c_cellar_hearth: { label: 'النزول إلى قبو الأرز' },
          c_sleep_snow: { label: 'إعداد شاي الصنوبر والاستراحة بسلام حتى الصباح' },
        },
      },
      ridge_lookout: {
        title: 'مرصد التل الصنوبري',
        body: 'فوق الأشجار يتلألأ الشفق القطبي، وفي الأسفل تتوقف زلاجة وسط الثلج.',
        choices: {
          c_signal_aurora: { label: 'رفع الفانوس الحديدي لإرشاد الزلاجة' },
          c_follow_tracks: { label: 'تتبع الآثار الفضية الهادئة نحو الفسحة' },
          c_head_inside: { label: 'العودة إلى داخل الكوخ الدافئ' },
        },
      },
      root_cellar: {
        title: 'قبو الأرز',
        body: 'تحيط مرطبانات التوت وحطب البتولا بدرج خرائط مغلق بجانب مجمرة قديمة.',
        choices: {
          c_open_journal: { label: 'فتح الدرج باستخدام مفكرة الحارس' },
          c_ember_lantern: { label: 'إشعال شعلة القمة بجمرة الأرز' },
          c_bank_fire: { label: 'حمل الحطب الجاف لليلة هادئة' },
        },
      },
      end_aurora_ridge: {
        title: 'منارة تحت الشفق',
        endingTitle: 'إرشاد الزلاجة بأمان',
        endingSummary: 'يخترق ضوؤك الدافئ العاصفة الثلجية ويقود الزلاجة بسلام إلى شرفة الكوخ.',
        body: 'تتعالى الضحكات مع المشروبات الساخنة بجانب النوافذ المضيئة.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'خريطة الممر القديم',
        endingTitle: 'سجل الحارس الخفي',
        endingSummary: 'تكشف المفكرة عن رسوم مائية نادرة لمسارات الجبال ومروج الربيع.',
        body: 'تنبسط اللوحات المرسومة يدويًا فوق طاولة الخشب.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'فسحة النجوم الصامتة',
        endingTitle: 'قطيع أيائل الصقيع',
        endingSummary: 'تقود الآثار إلى قطيع مهيب من الأيائل البيضاء تحت أضواء الشفق القطبي.',
        body: 'تتوارى الأيائل بصمت بين أشجار الصنوبر المثلجة.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'جمر حتى الفجر',
        endingTitle: 'ملاذ الثلوج الهادئ',
        endingSummary: 'مع طقطقة الحطب وشاي الصنوبر يغمر الكوخ هدوء شتوي عميق حتى الصباح.',
        body: 'يتسلل ضوء الفجر الذهبي فوق بساط الثلج البكر.',
        choices: {},
      },
    },
  },
  hi: {
    title: 'सर्दियों की देवदार कुटिया',
    subtitle: 'बर्फ से ढकी देवदार की कुटिया जहाँ ध्रुवीय ज्योति, जमी पगडंडियाँ और अंगीठी की डायरियाँ मिलती हैं।',
    genre: 'पहाड़ी लोककथा',
    readingTime: '4 मिनट',
    teaser: 'ताज़ी बर्फ देवदार के जंगल को शांत करती है और उत्तर के आकाश में हरी रोशनी लहराती है।',
    items: {
      iron_lantern: { name: 'लोहे की तूफानी लालटेन', clue: 'धुंधले कांच वाला तेज़ हवा रोधी लैंप।' },
      hearth_ember: { name: 'देवदार का अंगारा', clue: 'रालदार देवदार का दहकता कोयला।' },
      cedar_journal: { name: 'वनपाल की देवदार डायरी', clue: 'पहाड़ी रास्तों और पदचिह्नों की नक्काशीदार डायरी।' },
    },
    scenes: {
      start: {
        title: 'प्रथम तारों की बर्फबारी',
        body: 'शांत कुटिया के चारों ओर देवदार पर भारी बर्फ जमी है और ऊपरी दर्रे से दूर घंटियों की आवाज़ गूंजती है।',
        choices: {
          c_porch: { label: 'बर्फीले देवदार बरामदे की जाँच करें', hint: 'हुक देखें' },
          c_creek: { label: 'जमे हुए झरने की ओर उतरें', hint: 'खोखले तने में देखें' },
          c_hearth_first: { label: 'अंदर पत्थर की अंगीठी के पास जाएँ', hint: 'अंगारे संभालें' },
        },
      },
      cedar_porch: {
        title: 'देवदार बरामदा',
        body: 'छज्जे पर बर्फ की लड़ियाँ बजती हैं और खूंटी पर तेल से भरी लोहे की लालटेन टंगी है।',
        choices: {
          c_ridge: { label: 'बर्फ के जूतों से पहाड़ी चोटी की ओर चढ़ें' },
          c_cellar: { label: 'तहखाने का दरवाज़ा खोलें' },
        },
      },
      frozen_creek: {
        title: 'जमा हुआ झरना',
        body: 'साफ बर्फ के पास हिरण के निशान हैं और सूखे खोखले में वनपाल की देवदार डायरी रखी है।',
        choices: {
          c_ridge_creek: { label: 'पहाड़ी पगडंडी से ऊपर बढ़ें' },
          c_hearth_creek: { label: 'गर्माहट के लिए पत्थर की अंगीठी पर लौटें' },
        },
      },
      stone_hearth: {
        title: 'पत्थर की अंगीठी',
        body: 'गर्म राख के नीचे देवदार का चमकीला अंगारा आग जलाने को तैयार है।',
        choices: {
          c_cellar_hearth: { label: 'लकड़ी की सीढ़ियों से तहखाने में उतरें' },
          c_sleep_snow: { label: 'चीड़ चाय बनाकर सुबह तक शांत विश्राम करें' },
        },
      },
      ridge_lookout: {
        title: 'पहाड़ी चोटी मचान',
        body: 'पेड़ों के ऊपर ध्रुवीय ज्योति चमकती है और नीचे दर्रे में बर्फीली स्लेज की घंटियाँ ठहर गई हैं।',
        choices: {
          c_signal_aurora: { label: 'स्लेज को रास्ता दिखाने के लिए लोहे की लालटेन उठाएँ' },
          c_follow_tracks: { label: 'खुले मैदान में शांत चांदी जैसे पदचिह्नों पर चलें' },
          c_head_inside: { label: 'गर्म कुटिया के भीतर लौट जाएँ' },
        },
      },
      root_cellar: {
        title: 'देवदार तहखाना',
        body: 'जंगली बेरी के मर्तबान और लकड़ियों के बीच एक बंद नक्शा दराज रखा है।',
        choices: {
          c_open_journal: { label: 'देवदार डायरी से दराज का ताला खोलें' },
          c_ember_lantern: { label: 'अंगारे से चोटी की चेतावनी मशाल जलाएँ' },
          c_bank_fire: { label: 'शांत रात के लिए सूखी लकड़ी ऊपर ले जाएँ' },
        },
      },
      end_aurora_ridge: {
        title: 'ध्रुवीय ज्योति के नीचे दीप',
        endingTitle: 'बर्फीली स्लेज सुरक्षित पहुँची',
        endingSummary: 'आपकी गर्म अंबर रोशनी दर्रे में चमकती है और स्लेज को सुरक्षित कुटिया तक ले आती है।',
        body: 'रोशन खिड़कियों के पास गर्म पेय और हंसी गूंजती है।',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'पुराने दर्रे का नक्शा',
        endingTitle: 'वनपाल की गुप्त गाथा',
        endingSummary: 'डायरी गुप्त दराज खोलकर हाथ से बने पहाड़ी जलरंग नक्शे दिखाती है।',
        body: 'मेज़ पर गुप्त पगडंडियों और झरनों के सुंदर चित्र खुलते हैं।',
        choices: {},
      },
      end_silver_wolf: {
        title: 'शांत तारों का मैदान',
        endingTitle: 'हिम-मृगों का झुंड',
        endingSummary: 'चांदनी मैदान में ध्रुवीय ज्योति के नीचे श्वेत हिम-मृगों का भव्य झुंड विश्राम कर रहा है।',
        body: 'वे ठंडी हवा में भाप छोड़ते हुए शांति से देवदार वन में लौट जाते हैं।',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'भोर तक अंगारे',
        endingTitle: 'बर्फीली शांति कुटीर',
        endingSummary: 'चटकती लकड़ियों और गर्म चाय के साथ कुटिया गहरी शीतकालीन शांति का आश्रय बनती है।',
        body: 'सुबह की सुनहरी किरण ताज़ी बर्फ पर फैल जाती है।',
        choices: {},
      },
    },
  },
  ru: {
    title: 'Зимняя хижина среди сосен',
    subtitle: 'Заснеженный кедровый дом, где переплетаются северное сияние, ледяные тропы и дневник очага.',
    genre: 'Альпийский фольклор',
    readingTime: '4 мин',
    teaser: 'Свежий снег укутывает сосновый лес, а в северном небе разгораются изумрудные ленты.',
    items: {
      iron_lantern: { name: 'Железный фонарь', clue: 'Ветрозащитный фонарь с матовым стеклом.' },
      hearth_ember: { name: 'Кедровый уголёк', clue: 'Тлеющая смолистая шишка, согревающая любой очаг.' },
      cedar_journal: { name: 'Кедровый дневник егеря', clue: 'Резная записная книжка с тропами хребта.' },
    },
    scenes: {
      start: {
        title: 'Снегопад при первых звёздах',
        body: 'Пушистый снег лежит на высоких соснах вокруг тихой хижины, а с верхнего перевала доносится звон бубенцов.',
        choices: {
          c_porch: { label: 'Осмотреть заснеженное крыльцо', hint: 'Проверить крюк у двери' },
          c_creek: { label: 'Спуститься к замёрзшему ручью', hint: 'Заглянуть в дупло' },
          c_hearth_first: { label: 'Войти к каменному очагу', hint: 'Разворошить золу' },
        },
      },
      cedar_porch: {
        title: 'Кедровое крыльцо',
        body: 'Сосульки тихо звенят под стрехой. Рядом со снегоступами висит полный Железный фонарь.',
        choices: {
          c_ridge: { label: 'Подняться на смотровую вершину хребта' },
          c_cellar: { label: 'Открыть люк в погреб' },
        },
      },
      frozen_creek: {
        title: 'Замёрзший ручей',
        body: 'Прозрачный лёд хранит следы оленей, а в сухом дупле лежит Кедровый дневник егеря.',
        choices: {
          c_ridge_creek: { label: 'Подняться серпантином на хребет' },
          c_hearth_creek: { label: 'Вернуться погреться у каменного очага' },
        },
      },
      stone_hearth: {
        title: 'Каменный очаг',
        body: 'Под тёплой золой тлеет яркий Кедровый уголёк, готовый вспыхнуть от щепок.',
        choices: {
          c_cellar_hearth: { label: 'Спуститься по лестнице в погреб' },
          c_sleep_snow: { label: 'Заварить хвойный чай и спокойно отдохнуть до утра' },
        },
      },
      ridge_lookout: {
        title: 'Смотровая на хребте',
        body: 'Над верхушками переливается северное сияние. Внизу в снегу замерли сани, а на поляну ведут серебристые следы.',
        choices: {
          c_signal_aurora: { label: 'Поднять Железный фонарь, чтобы вывести сани' },
          c_follow_tracks: { label: 'Пойти по тихим следам на лесную поляну' },
          c_head_inside: { label: 'Вернуться в тёплую хижину' },
        },
      },
      root_cellar: {
        title: 'Кедровый погреб',
        body: 'Банки с лесными ягодами и берёзовые поленья окружают запертый ящик с картами.',
        choices: {
          c_open_journal: { label: 'Открыть ящик по подсказке Кедрового дневника' },
          c_ember_lantern: { label: 'Зажечь сигнальный огонь Кедровым угольком' },
          c_bank_fire: { label: 'Взять сухих дров для спокойного вечера' },
        },
      },
      end_aurora_ridge: {
        title: 'Маяк под сиянием',
        endingTitle: 'Сани благополучно прибыли',
        endingSummary: 'Тёплый янтарный свет прорезает снежный перевал и выводит сани прямо к крыльцу.',
        body: 'У светящихся окон звучит смех и разливают горячий сидр.',
        choices: {},
      },
      end_hearth_chronicle: {
        title: 'Карта старого перевала',
        endingTitle: 'Тайная хроника егеря',
        endingSummary: 'Дневник открывает ящик с акварельными картами горных троп и весенних лугов.',
        body: 'На деревянном столе разворачиваются расписанные вручную листы.',
        choices: {},
      },
      end_silver_wolf: {
        title: 'Поляна тихих звёзд',
        endingTitle: 'Стадо морозных оленей',
        endingSummary: 'Следы выводят к величественным белым оленям, отдыхающим под полярным сиянием.',
        body: 'Бесшумно они растворяются среди заснеженных сосен.',
        choices: {},
      },
      end_snowbound_peace: {
        title: 'Угли до рассвета',
        endingTitle: 'Заснеженное убежище',
        endingSummary: 'Под треск берёзовых поленьев и хвойный чай дом наполняется глубоким зимним покоем.',
        body: 'Утреннее золото ложится на нетронутый снег.',
        choices: {},
      },
    },
  },
  zh: {
    title: '冬日松林木屋',
    subtitle: '白雪覆盖的雪松木屋，极光、冰封溪流与壁炉手记交织出冬夜奇缘。',
    genre: '雪山物语',
    readingTime: '4 分钟',
    teaser: '新雪轻掩松林，北方夜空正泛起翠绿极光丝带。',
    items: {
      iron_lantern: { name: '铁制防风提灯', clue: '磨砂玻璃罩防风油灯。' },
      hearth_ember: { name: '雪松余烬', clue: '散发松脂香气的炽热余烬。' },
      cedar_journal: { name: '护林员雪松手记', clue: '绘有山脊雪道与林间足迹的木面笔记。' },
    },
    scenes: {
      start: {
        title: '初星飘雪',
        body: '厚雪压满高耸的松枝。暮色染成深蓝，高处山脊隐约传来雪橇铃声。',
        choices: {
          c_porch: { label: '查看落雪的雪松门廊', hint: '检查墙上挂钩' },
          c_creek: { label: '走下冰封小溪', hint: '翻看空心树桩' },
          c_hearth_first: { label: '进屋照看石砌壁炉', hint: '拨开暖灰' },
        },
      },
      cedar_porch: {
        title: '雪松门廊',
        body: '屋檐冰凌轻响，雪鞋旁挂着一盏装满清油的铁制防风提灯。',
        choices: {
          c_ridge: { label: '踩着雪鞋登上松脊瞭望台' },
          c_cellar: { label: '掀开地窖木门下去看看' },
        },
      },
      frozen_creek: {
        title: '冰封小溪',
        body: '澄澈冰面映着鹿蹄印，干燥的雪松树洞里放着护林员雪松手记。',
        choices: {
          c_ridge_creek: { label: '沿着山脊之字坡向上走' },
          c_hearth_creek: { label: '回屋在石壁炉旁取暖' },
        },
      },
      stone_hearth: {
        title: '石砌壁炉',
        body: '河石壁炉留着松烟芬芳，温灰下闪动着一颗明亮的雪松余烬。',
        choices: {
          c_cellar_hearth: { label: '顺木梯下往雪松地窖' },
          c_sleep_snow: { label: '煮一壶松针茶，安心歇息至天明' },
        },
      },
      ridge_lookout: {
        title: '松脊瞭望台',
        body: '林线之上极光如绸带起舞。下方山口传来停驻的雪橇铃声，林间空地留着银色蹄印。',
        choices: {
          c_signal_aurora: { label: '高举防风提灯为冬夜雪橇引路' },
          c_follow_tracks: { label: '循着静谧银蹄印步入林间空地' },
          c_head_inside: { label: '折返温暖的木屋' },
        },
      },
      root_cellar: {
        title: '雪松地窖',
        body: '野莓果酱架与桦木柴堆旁，一只上锁的地图抽屉静立在铜盆边。',
        choices: {
          c_open_journal: { label: '对照雪松手记拨开地图抽屉锁' },
          c_ember_lantern: { label: '用雪松余烬点燃山脊紧急信号灯' },
          c_bank_fire: { label: '抱一捆干桦木回屋安度静夜' },
        },
      },
      end_aurora_ridge: {
        title: '极光下的灯标',
        endingTitle: '冬夜雪橇平安归来',
        endingSummary: '温暖的琥珀灯光穿透风雪，在北极光下将护林雪橇稳稳引回木屋门廊。',
        body: '暖灯窗畔满是笑语与热苹果酒的香气。',
        choices: {},
      },
      end_hearth_chronicle: {
        title: '古松山口图卷',
        endingTitle: '护林员秘藏手卷',
        endingSummary: '雪松手记开启暗格，露出数十年手绘水彩雪山地图与春日野花小径。',
        body: '一幅幅细腻山水画卷在木桌上缓缓展开。',
        choices: {},
      },
      end_silver_wolf: {
        title: '静星林地',
        endingTitle: '霜角白鹿群',
        endingSummary: '足迹带你来到月光林地，一群雪白冬鹿正静静栖息在极光之下。',
        body: '清冽夜气中白雾轻浮，鹿群随后悄然隐入松林。',
        choices: {},
      },
      end_snowbound_peace: {
        title: '余烬守黎明',
        endingTitle: '雪夜静谧桃源',
        endingSummary: '桦木劈啪作响，松针茶暖手，窗外落雪无声，木屋化作冬日安宁港湾。',
        body: '金亮晨光穿过霜枝洒向洁白无瑕的新雪。',
        choices: {},
      },
    },
  },
  ja: {
    title: '冬の松林の小屋',
    subtitle: '雪に包まれた杉のロッジ。オーロラ、凍った小川、暖炉の日誌が織りなす冬物語。',
    genre: '雪山の民話',
    readingTime: '4分',
    teaser: '新雪が松林の音を吸い込み、北の夜空に翠色のオーロラが揺らめき始める。',
    items: {
      iron_lantern: { name: '鉄の嵐ランタン', clue: '曇りガラス付きの防風オイルランプ。' },
      hearth_ember: { name: '杉の残り火', clue: '松脂を帯びて力強く熾る赤い種火。' },
      cedar_journal: { name: '山守の杉日誌', clue: '尾根道と足跡が彫られた木表紙の手帳。' },
    },
    scenes: {
      start: {
        title: '一番星の雪夜',
        body: '高い松に厚い雪が積もる。群青の夕暮れの中、上の峠からかすかな鈴の音が聞こえてくる。',
        choices: {
          c_porch: { label: '雪積もる杉のポーチを確かめる', hint: '壁のフックを見る' },
          c_creek: { label: '凍った小川へ降りる', hint: '木のうろを覗く' },
          c_hearth_first: { label: '中の石暖炉へ入る', hint: '灰の中の熾火を見る' },
        },
      },
      cedar_porch: {
        title: '杉のポーチ',
        body: '軒先のつららが澄んだ音を立てる。雪靴の横にオイルを満たした鉄の嵐ランタンが掛かっていた。',
        choices: {
          c_ridge: { label: 'カンジキで松尾根の見晴らし台へ上る' },
          c_cellar: { label: '地下貯蔵庫の扉を開ける' },
        },
      },
      frozen_creek: {
        title: '凍った小川',
        body: '透明な氷の縁に鹿の足跡が残り、乾いた木のうろの中に山守の杉日誌が収まっていた。',
        choices: {
          c_ridge_creek: { label: 'つづら折りの尾根道を進む' },
          c_hearth_creek: { label: '暖炉の温もりへ戻る' },
        },
      },
      stone_hearth: {
        title: '石の暖炉',
        body: '川石の炉に松の香りが残る。暖かい灰の下で杉の残り火が赤く息づいていた。',
        choices: {
          c_cellar_hearth: { label: '木階段で地下貯蔵庫へ降りる' },
          c_sleep_snow: { label: '松葉茶を淹れて朝まで静かに休む' },
        },
      },
      ridge_lookout: {
        title: '松尾根の見晴らし台',
        body: '樹林帯の上でオーロラが踊る。下の峠では雪橇の鈴が止まり、銀色の蹄跡が開けた雪原へ続いている。',
        choices: {
          c_signal_aurora: { label: '鉄のランタンを掲げて雪橇を導く' },
          c_follow_tracks: { label: '静かな銀色の足跡を追って林間へ入る' },
          c_head_inside: { label: '暖かい小屋の中へ戻る' },
        },
      },
      root_cellar: {
        title: '杉の地下貯蔵庫',
        body: '木苺の瓶詰めと白樺の薪のそばに、鍵付きの地図引き出しと古い火鉢がある。',
        choices: {
          c_open_journal: { label: '杉日誌の手がかりで引き出しを開ける' },
          c_ember_lantern: { label: '杉の残り火で尾根の合図灯を点す' },
          c_bank_fire: { label: '乾いた白樺を抱えて静かな夜を過ごす' },
        },
      },
      end_aurora_ridge: {
        title: 'オーロラの下の道標',
        endingTitle: '冬の雪橇、無事帰着',
        endingSummary: '琥珀色の灯りが雪の峠を照らし、極光の下で雪橇を安全に小屋へ導いた。',
        body: '灯りのともる窓辺で温かいサイダーと笑い声が広がる。',
        choices: {},
      },
      end_hearth_chronicle: {
        title: '古き松峠の地図',
        endingTitle: '山守の秘められた記録',
        endingSummary: '杉日誌が隠し引き出しを開き、手彩色の雪山図と春の花道が姿を現した。',
        body: '水彩のスケッチが木の机いっぱいに広がる。',
        choices: {},
      },
      end_silver_wolf: {
        title: '静かな星の空き地',
        endingTitle: '霜角の白鹿の群れ',
        endingSummary: '月明かりの雪原で、オーロラの下に佇む気高い白鹿の群れに出会った。',
        body: '白い息を残し、鹿たちは音もなく松林へと帰っていく。',
        choices: {},
      },
      end_snowbound_peace: {
        title: '朝までの熾火',
        endingTitle: '雪に閉ざされた安息',
        endingSummary: '白樺の薪がはぜ、松葉茶の湯気とともに深い冬の静寂が小屋を包む。',
        body: '朝日が凍った松葉を抜け、まっさらな雪原を金色に染める。',
        choices: {},
      },
    },
  },
};
