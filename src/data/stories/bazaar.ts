import type { LangCode, LocalizedStoryContent } from '../../types/story';

export const BAZAAR_CONTENT: Record<LangCode, LocalizedStoryContent> = {
  en: {
    title: 'The Midnight Spice & Map Bazaar',
    subtitle: 'Lantern-lit market arches where star-charts, saffron seals, and hidden archives await.',
    genre: 'Nocturnal Adventure',
    readingTime: '4 min',
    teaser: 'Blue paper lanterns sway above spice stalls as the midnight caravan prepares to depart.',
    items: {
      astrolabe: { name: 'Brass Astrolabe', clue: 'Engraved pocket star-wheel tuned to desert constellations.' },
      star_map: { name: 'Folded Star-Map', clue: 'Indigo vellum chart marking oasis wells and rooftop beacons.' },
      saffron_seal: { name: 'Saffron Wax Seal', clue: 'Fragrant guild medallion granting entry to the spice apothecary.' },
    },
    scenes: {
      start: {
        title: 'Gate of Blue Lanterns',
        body: 'Cinnamon smoke and warm lantern light drift beneath sandstone arches. Tonight the desert caravan needs a navigator before moonrise clears the dunes.',
        choices: {
          c_spice: { label: 'Browse Saffron Lane', hint: 'Speak with the apothecary' },
          c_cartographer: { label: 'Visit the Cartographer’s Tent', hint: 'Inspect the vellum scrolls' },
          c_lanterns: { label: 'Follow Lantern Alley', hint: 'Check the brassware tray' },
        },
      },
      saffron_lane: {
        title: 'Saffron Lane',
        body: 'Amber jars of cardamom, star anise, and dried rosebuds glow in brass scales. The merchant presses a warm Saffron Wax Seal into your palm for safekeeping.',
        choices: {
          c_terrace: { label: 'Climb the stone steps to the Rooftop Terrace' },
          c_gate: { label: 'Head toward the East Caravan Gate' },
        },
      },
      cartographer_tent: {
        title: 'The Cartographer’s Tent',
        body: 'Hanging lamps illuminate silk globes and compasses. On the cedar table lies a fresh Folded Star-Map dusted with lapis ink.',
        choices: {
          c_rooftop: { label: 'Ascend to the Rooftop Terrace to sight the stars' },
          c_alley: { label: 'Slip into quiet Lantern Alley' },
        },
      },
      lantern_alley: {
        title: 'Lantern Alley',
        body: 'Cobalt paper lanterns cast rippling patterns across tiled alcoves. On an inlaid velvet tray glints a finely calibrated Brass Astrolabe.',
        choices: {
          c_archive_door: { label: 'Continue to the carved Caravan Gate' },
          c_tea_pause: { label: 'Pause at the midnight tea courtyard until dawn' },
        },
      },
      rooftop_terrace: {
        title: 'The Rooftop Terrace',
        body: 'Cool night wind sweeps across woven rugs overlooking the whole bazaar. Distant caravan bells chime while a copper brazier glows beside the parapet.',
        choices: {
          c_align_stars: { label: 'Plot the caravan bearing using the Folded Star-Map' },
          c_seal_elixir: { label: 'Present the Saffron Seal at the terrace apothecary' },
          c_wait_dawn: { label: 'Sit by the warm brazier and watch dawn arrive' },
        },
      },
      caravan_gate: {
        title: 'The Caravan Gate',
        body: 'Carved cedar doors frame a star-wheel lock beside the apothecary’s recessed counter as riders tighten their saddlebags.',
        choices: {
          c_use_astrolabe: { label: 'Fit the Brass Astrolabe into the gate’s star-wheel' },
          c_show_seal: { label: 'Stamp the courier parchment with the Saffron Seal' },
          c_share_tea: { label: 'Share cardamom tea by the gatehouse hearth' },
        },
      },
      end_star_voyage: {
        title: 'Compass of Silver Dunes',
        endingTitle: 'The Starlit Caravan Departs',
        endingSummary: 'Your Folded Star-Map aligns with the rising zenith stars, guiding the entire midnight caravan safely across the silver dunes.',
        body: 'Lantern poles lift in unison as camel bells ring out along the newly charted oasis trail.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'The Night-Bloom Recipe',
        endingTitle: 'Keeper of the Apothecary Seal',
        endingSummary: 'Your Saffron Seal unlocks a velvet ledger preserving rare night-bloom teas and botanical tinctures from across three seas.',
        body: 'Fragrant steam rises from copper stills as the apothecary entrusts you with the guild’s prized recipe book.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Library Beneath the Tiles',
        endingTitle: 'The Underground Map Archive',
        endingSummary: 'The Brass Astrolabe rotates the stone lock, revealing a cool vaulted library lined with centuries of illuminated travel journals.',
        body: 'Blue lantern light spills down mosaic steps onto shelves of brass-bound atlases.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Cardamom at Sunrise',
        endingTitle: 'Dawn Over the Bazaar',
        endingSummary: 'As indigo night turns rose-gold, you share spiced tea on the terrace while stall awnings fold away peacefully.',
        body: 'Warm porcelain cups clink gently above the quiet rooftops as morning doves take flight.',
        choices: {},
      },
    },
  },
  es: {
    title: 'El Bazar Nocturno de Especias y Mapas',
    subtitle: 'Arcos iluminados con faroles donde mapas estelares, sellos de azafrán y archivos ocultos aguardan.',
    genre: 'Aventura Nocturna',
    readingTime: '4 min',
    teaser: 'Faroles azules se mecen sobre puestos de especias mientras la caravana se prepara para partir.',
    items: {
      astrolabe: { name: 'Astrolabio de Latón', clue: 'Rueda estelar de bolsillo calibrada al desierto.' },
      star_map: { name: 'Mapa Estelar Plegado', clue: 'Pergamino índigo con pozos y rutas nocturnas.' },
      saffron_seal: { name: 'Sello de Azafrán', clue: 'Medallón aromático del gremio de boticarios.' },
    },
    scenes: {
      start: {
        title: 'Puerta de los Faroles Azules',
        body: 'Humo de canela y luz de faroles flotan bajo arcos de piedra. Esta noche la caravana busca rumbo antes de que salga la luna.',
        choices: {
          c_spice: { label: 'Recorrer la Calle del Azafrán', hint: 'Hablar con la boticaria' },
          c_cartographer: { label: 'Visitar la Tienda del Cartógrafo', hint: 'Ver los rollos de vitela' },
          c_lanterns: { label: 'Seguir el Callejón de los Faroles', hint: 'Mirar la bandeja de latón' },
        },
      },
      saffron_lane: {
        title: 'La Calle del Azafrán',
        body: 'Frascos de cardamomo y rosas secas brillan en balanzas. La mercader deposita en tu mano un cálido Sello de Azafrán.',
        choices: {
          c_terrace: { label: 'Subir a la Terraza de la Azotea' },
          c_gate: { label: 'Ir hacia la Puerta de la Caravana' },
        },
      },
      cartographer_tent: {
        title: 'Tienda del Cartógrafo',
        body: 'Globos de seda y brújulas rodean un Mapa Estelar Plegado espolvoreado con tinta lapislázuli.',
        choices: {
          c_rooftop: { label: 'Subir a la Terraza para observar el cielo' },
          c_alley: { label: 'Deslizarse hacia el Callejón de los Faroles' },
        },
      },
      lantern_alley: {
        title: 'Callejón de los Faroles',
        body: 'Farolillos cobalto reflejan luz sobre azulejos. En una bandeja brilla un preciso Astrolabio de Latón.',
        choices: {
          c_archive_door: { label: 'Seguir hasta la Puerta de la Caravana' },
          c_tea_pause: { label: 'Descansar en el patio del té hasta el alba' },
        },
      },
      rooftop_terrace: {
        title: 'Terraza de la Azotea',
        body: 'La brisa nocturna barre alfombras tejidas sobre todo el bazar mientras suenan las campanas de la caravana.',
        choices: {
          c_align_stars: { label: 'Trazar el rumbo con el Mapa Estelar Plegado' },
          c_seal_elixir: { label: 'Mostrar el Sello de Azafrán en la botica alta' },
          c_wait_dawn: { label: 'Esperar el amanecer junto al brasero de cobre' },
        },
      },
      caravan_gate: {
        title: 'Puerta de la Caravana',
        body: 'Portones de cedro tallado muestran una cerradura astronómica junto al mostrador del boticario.',
        choices: {
          c_use_astrolabe: { label: 'Encajar el Astrolabio de Latón en la rueda estelar' },
          c_show_seal: { label: 'Sellar el pergamino con el Sello de Azafrán' },
          c_share_tea: { label: 'Compartir té de cardamomo junto al hogar' },
        },
      },
      end_star_voyage: {
        title: 'Brújula de Dunas Plateadas',
        endingTitle: 'Parte la Caravana Estelar',
        endingSummary: 'Tu Mapa Estelar coincide con las estrellas del cenit y guía la caravana por las dunas plateadas.',
        body: 'Los faroles se alzan al unísono mientras las campanillas marcan el sendero hacia el oasis.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'La Fórmula de Flor Nocturna',
        endingTitle: 'Guardián del Sello Boticario',
        endingSummary: 'El Sello de Azafrán abre un libro secreto de infusiones nocturnas y esencias botánicas.',
        body: 'El aroma cálido del alambique envuelve la entrega del recetario del gremio.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Biblioteca Bajo los Azulejos',
        endingTitle: 'El Archivo Subterráneo de Mapas',
        endingSummary: 'El Astrolabio gira la cerradura pétrea revelando una biblioteca fresca llena de atlas antiguos.',
        body: 'La luz azul desciende por escalones de mosaico iluminando siglos de viajes.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Cardamomo al Amanecer',
        endingTitle: 'Alba Sobre el Bazar',
        endingSummary: 'Mientras el cielo pasa del índigo al oro rosado, compartes té especiado viendo recoger los toldos.',
        body: 'Tazas tibias tintinean sobre las azoteas tranquilas cuando despierta la mañana.',
        choices: {},
      },
    },
  },
  fr: {
    title: 'Le Bazar de Minuit des Épices et Cartes',
    subtitle: 'Des arches éclairées de lanternes où cartes célestes, sceaux de safran et archives secrètes attendent.',
    genre: 'Aventure Nocturne',
    readingTime: '4 min',
    teaser: 'Les lanternes bleues oscillent au-dessus des étals avant le départ de la caravane.',
    items: {
      astrolabe: { name: 'Astrolabe en Laiton', clue: 'Roue stellaire calibrée pour les étoiles du désert.' },
      star_map: { name: 'Carte Stellaire Pliée', clue: 'Vélin indigo indiquant oasis et repères.' },
      saffron_seal: { name: 'Sceau de Safran', clue: 'Médaillon parfumé ouvrant l’apothicairerie.' },
    },
    scenes: {
      start: {
        title: 'Porte des Lanternes Bleues',
        body: 'L’arôme de cannelle flotte sous les arches. La caravane attend un navigateur avant le lever de la lune.',
        choices: {
          c_spice: { label: 'Parcourir l’Allée du Safran', hint: 'Parler à l’apothicaire' },
          c_cartographer: { label: 'Visiter la Tente du Cartographe', hint: 'Voir les vélins' },
          c_lanterns: { label: 'Suivre la Ruelle des Lanternes', hint: 'Regarder le plateau' },
        },
      },
      saffron_lane: {
        title: 'L’Allée du Safran',
        body: 'Des bocaux ambrés scintillent. La marchande vous confie un Sceau de Safran parfumé.',
        choices: {
          c_terrace: { label: 'Monter vers la Terrasse sur le Toit' },
          c_gate: { label: 'Rejoindre la Porte de la Caravane' },
        },
      },
      cartographer_tent: {
        title: 'Tente du Cartographe',
        body: 'Des globes de soie éclairent une Carte Stellaire Pliée poudrée d’encre lapis.',
        choices: {
          c_rooftop: { label: 'Grimper sur la Terrasse pour observer le ciel' },
          c_alley: { label: 'Glisser vers la Ruelle des Lanternes' },
        },
      },
      lantern_alley: {
        title: 'Ruelle des Lanternes',
        body: 'Des lanternes cobalt dansent sur la faïence. Sur un plateau repose un Astrolabe en Laiton.',
        choices: {
          c_archive_door: { label: 'Continuer vers la Porte de la Caravane' },
          c_tea_pause: { label: 'S’attarder dans la cour du thé jusqu’à l’aube' },
        },
      },
      rooftop_terrace: {
        title: 'Terrasse sur le Toit',
        body: 'La brise fraîche balaie les tapis au-dessus du bazar animé.',
        choices: {
          c_align_stars: { label: 'Tracer le cap avec la Carte Stellaire' },
          c_seal_elixir: { label: 'Présenter le Sceau de Safran à l’étage' },
          c_wait_dawn: { label: 'Attendre l’aube près du brasero' },
        },
      },
      caravan_gate: {
        title: 'Porte de la Caravane',
        body: 'Les portes de cèdre portent une serrure astrale près du comptoir.',
        choices: {
          c_use_astrolabe: { label: 'Insérer l’Astrolabe dans la roue étoilée' },
          c_show_seal: { label: 'Apposer le Sceau de Safran sur le parchemin' },
          c_share_tea: { label: 'Partager un thé à la cardamome près du foyer' },
        },
      },
      end_star_voyage: {
        title: 'Boussole des Dunes d’Argent',
        endingTitle: 'Départ de la Caravane Étoilée',
        endingSummary: 'Votre Carte Stellaire s’aligne avec les astres et guide la caravane à travers les dunes.',
        body: 'Les clochettes tintent joyeusement sur la piste retrouvée.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'L’Élixir Fleur-de-Nuit',
        endingTitle: 'Gardien du Sceau',
        endingSummary: 'Le Sceau de Safran ouvre un grimoire précieux d’infusions nocturnes et d’essences rares.',
        body: 'Une vapeur parfumée accompagne la remise du livre de recettes.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Bibliothèque Souterraine',
        endingTitle: 'Les Archives des Cartes',
        endingSummary: 'L’Astrolabe déverrouille une salle voûtée emplie d’atlas enluminés.',
        body: 'La lueur bleue éclaire des siècles de récits de voyage.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Cardamome à l’Aurore',
        endingTitle: 'Aube sur le Bazar',
        endingSummary: 'À l’heure rose du matin, vous savourez un thé épicé tandis que les auvents se replient.',
        body: 'Les toits s’éveillent doucement sous le vol des colombes.',
        choices: {},
      },
    },
  },
  de: {
    title: 'Der Mitternachts-Basar der Gewürze & Karten',
    subtitle: 'Laternenbögen voller Sternenkarten, Safransiegel und verborgener Archive.',
    genre: 'Nachtabenteuer',
    readingTime: '4 Min.',
    teaser: 'Blaue Papierlaternen wiegen sich über Gewürzständen vor Aufbruch der Karawane.',
    items: {
      astrolabe: { name: 'Messing-Astrolabium', clue: 'Taschen-Sternrad für die Wüstennacht.' },
      star_map: { name: 'Gefaltete Sternenkarte', clue: 'Indigo-Pergament mit Oasenwegen.' },
      saffron_seal: { name: 'Safran-Wachssiegel', clue: 'Duftendes Zunftsiegel der Apotheke.' },
    },
    scenes: {
      start: {
        title: 'Tor der Blauen Laternen',
        body: 'Zimtduft und warmes Licht ziehen durch Sandsteinbögen. Vor Mondaufgang braucht die Karawane einen Kurs.',
        choices: {
          c_spice: { label: 'Die Safrangasse entlanggehen', hint: 'Mit der Händlerin sprechen' },
          c_cartographer: { label: 'Das Zelt des Kartografen besuchen', hint: 'Rollen prüfen' },
          c_lanterns: { label: 'Der Laternengasse folgen', hint: 'Tablett ansehen' },
        },
      },
      saffron_lane: {
        title: 'Die Safrangasse',
        body: 'Bernsteingläser funkeln auf Waagen. Du erhältst ein duftendes Safran-Wachssiegel.',
        choices: {
          c_terrace: { label: 'Zur Dachterrasse hinaufsteigen' },
          c_gate: { label: 'Zum Karawanentor gehen' },
        },
      },
      cartographer_tent: {
        title: 'Zelt des Kartografen',
        body: 'Seidengloben beleuchten eine Gefaltete Sternenkarte mit Lapistinte.',
        choices: {
          c_rooftop: { label: 'Auf die Dachterrasse steigen' },
          c_alley: { label: 'In die Laternengasse abbiegen' },
        },
      },
      lantern_alley: {
        title: 'Laternengasse',
        body: 'Kobaltlaternen spiegeln sich auf Kacheln. Auf Samt glänzt ein Messing-Astrolabium.',
        choices: {
          c_archive_door: { label: 'Weiter zum Karawanentor' },
          c_tea_pause: { label: 'Im Teehof bis zum Morgen verweilen' },
        },
      },
      rooftop_terrace: {
        title: 'Die Dachterrasse',
        body: 'Kühle Nachtluft streicht über Teppiche hoch über dem Basar.',
        choices: {
          c_align_stars: { label: 'Kurs mit der Sternenkarte festlegen' },
          c_seal_elixir: { label: 'Das Safransiegel oben vorzeigen' },
          c_wait_dawn: { label: 'Am Kupferbecken auf den Morgen warten' },
        },
      },
      caravan_gate: {
        title: 'Das Karawanentor',
        body: 'Geschnitzte Zederntüren zeigen ein Sternradschloss neben dem Tresen.',
        choices: {
          c_use_astrolabe: { label: 'Das Astrolabium in das Sternschloss setzen' },
          c_show_seal: { label: 'Den Botenbrief mit dem Safransiegel stempeln' },
          c_share_tea: { label: 'Kardamomtee am Torfeuer teilen' },
        },
      },
      end_star_voyage: {
        title: 'Kompass der Silberdünen',
        endingTitle: 'Aufbruch unter Sternen',
        endingSummary: 'Deine Sternenkarte führt die gesamte Karawane sicher durch die Mondnacht.',
        body: 'Glöckchen läuten auf dem neu gezeichneten Oasenpfad.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'Rezept der Nachtblüte',
        endingTitle: 'Hüter des Apothekensiegels',
        endingSummary: 'Das Safransiegel öffnet ein wertvolles Buch seltener Nachtblüten-Essenzen.',
        body: 'Duftender Dampf steigt aus kupfernen Gefäßen empor.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Bibliothek unter den Kacheln',
        endingTitle: 'Das Unterirdische Kartenarchiv',
        endingSummary: 'Das Astrolabium öffnet eine kühle Gewölbebibliothek voller illuminierter Atlanten.',
        body: 'Blaues Laternenlicht fällt über Mosaikstufen auf alte Reisebücher.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Kardamom bei Sonnenaufgang',
        endingTitle: 'Morgenrot über dem Basar',
        endingSummary: 'Bei würzigem Tee siehst du die Markisen im ersten Goldlicht ruhig schließen.',
        body: 'Friedliche Tauben erheben sich über die stillen Dächer.',
        choices: {},
      },
    },
  },
  pt: {
    title: 'O Bazar da Meia-Noite de Especiarias e Mapas',
    subtitle: 'Arcos iluminados por lanternas onde mapas estelares, selos de açafrão e arquivos ocultos aguardam.',
    genre: 'Aventura Noturna',
    readingTime: '4 min',
    teaser: 'Lanternas azuis balançam sobre bancas de especiarias antes da partida da caravana.',
    items: {
      astrolabe: { name: 'Astrolábio de Latão', clue: 'Roda estelar calibrada para o deserto.' },
      star_map: { name: 'Mapa Estelar Dobrado', clue: 'Pergaminho índigo com oásis e rotas.' },
      saffron_seal: { name: 'Selo de Açafrão', clue: 'Medalhão aromático da botica secreta.' },
    },
    scenes: {
      start: {
        title: 'Portão das Lanternas Azuis',
        body: 'Aroma de canela paira sob arcos de arenito. A caravana precisa de um navegador antes da lua subir.',
        choices: {
          c_spice: { label: 'Caminhar pela Rua do Açafrão', hint: 'Falar com a boticária' },
          c_cartographer: { label: 'Visitar a Tenda do Cartógrafo', hint: 'Ver pergaminhos' },
          c_lanterns: { label: 'Seguir pelo Beco das Lanternas', hint: 'Olhar a bandeja' },
        },
      },
      saffron_lane: {
        title: 'Rua do Açafrão',
        body: 'Frascos âmbar brilham em balanças. A mercadora entrega um Selo de Açafrão perfumado.',
        choices: {
          c_terrace: { label: 'Subir ao Terraço do Telhado' },
          c_gate: { label: 'Ir até o Portão da Caravana' },
        },
      },
      cartographer_tent: {
        title: 'Tenda do Cartógrafo',
        body: 'Globos de seda iluminam um Mapa Estelar Dobrado com tinta lápis-lazúli.',
        choices: {
          c_rooftop: { label: 'Subir ao Terraço para observar o céu' },
          c_alley: { label: 'Entrar no Beco das Lanternas' },
        },
      },
      lantern_alley: {
        title: 'Beco das Lanternas',
        body: 'Lanternas cobalto refletem em azulejos. Na bandeja brilha um Astrolábio de Latão.',
        choices: {
          c_archive_door: { label: 'Continuar até o Portão da Caravana' },
          c_tea_pause: { label: 'Descansar no pátio do chá até a aurora' },
        },
      },
      rooftop_terrace: {
        title: 'Terraço do Telhado',
        body: 'A brisa fresca sopra sobre tapetes acima de todo o bazar.',
        choices: {
          c_align_stars: { label: 'Traçar a rota com o Mapa Estelar' },
          c_seal_elixir: { label: 'Mostrar o Selo de Açafrão na botica alta' },
          c_wait_dawn: { label: 'Aguardar o amanhecer junto ao braseiro' },
        },
      },
      caravan_gate: {
        title: 'Portão da Caravana',
        body: 'Portas de cedro exibem uma fechadura astral ao lado do balcão.',
        choices: {
          c_use_astrolabe: { label: 'Encaixar o Astrolábio na roda estelar' },
          c_show_seal: { label: 'Carimbar o pergaminho com o Selo de Açafrão' },
          c_share_tea: { label: 'Dividir chá de cardamomo junto à lareira' },
        },
      },
      end_star_voyage: {
        title: 'Bússola das Dunas Prateadas',
        endingTitle: 'Partida da Caravana Estelar',
        endingSummary: 'Seu Mapa Estelar alinha-se às estrelas e guia toda a caravana pelas dunas.',
        body: 'Sinos tilintam pela trilha segura rumo aos oásis.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'Receita da Flor Noturna',
        endingTitle: 'Guardião do Selo Boticário',
        endingSummary: 'O Selo de Açafrão abre um livro raro de chás noturnos e essências raras.',
        body: 'Vapor aromático sobe dos alambiques enquanto recebe o caderno secreto.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Biblioteca Sob os Azulejos',
        endingTitle: 'O Arquivo Subterrâneo de Mapas',
        endingSummary: 'O Astrolábio abre uma biblioteca abobadada repleta de atlas iluminados.',
        body: 'Luz azul desce pelos degraus de mosaico sobre volumes antigos.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Cardamomo ao Amanhecer',
        endingTitle: 'Aurora Sobre o Bazar',
        endingSummary: 'Com o céu dourado, você toma chá temperado enquanto as tendas se fecham em paz.',
        body: 'Pombas matinais cruzam os telhados silenciosos.',
        choices: {},
      },
    },
  },
  ar: {
    title: 'سوق منتصف الليل للتوابل والخرائط',
    subtitle: 'أقواس مضاءة بالفوانيس حيث تنتظر خرائط النجوم وأختام الزعفران والأرشيفات الخفية.',
    genre: 'مغامرة ليلية',
    readingTime: '4 دقائق',
    teaser: 'تتمايل الفوانيس الزرقاء فوق التوابل مع استعداد قافلة منتصف الليل للرحيل.',
    items: {
      astrolabe: { name: 'الأسطرلاب النحاسي', clue: 'قرص نجوم دقيق مضبوط على سماء الصحراء.' },
      star_map: { name: 'خريطة النجوم المطوية', clue: 'رق نيلي يوضح الواحات والآبار.' },
      saffron_seal: { name: 'ختم الزعفران الشمعي', clue: 'ختم عطري يفتح خزانة العطار السرية.' },
    },
    scenes: {
      start: {
        title: 'بوابة الفوانيس الزرقاء',
        body: 'تنساب رائحة القرفة وضوء الفوانيس تحت العقود الحجرية بينما تبحث القافلة عن دليل قبل طلوع القمر.',
        choices: {
          c_spice: { label: 'التجول في ممر الزعفران', hint: 'الحديث مع العطار' },
          c_cartographer: { label: 'زيارة خيمة رسام الخرائط', hint: 'فحص اللفائف' },
          c_lanterns: { label: 'سلوك زقاق الفوانيس', hint: 'تفحص الصينية النحاسية' },
        },
      },
      saffron_lane: {
        title: 'ممر الزعفران',
        body: 'تتوهج قوارير الهيل والورد المجفف، ويضع التاجر في يدك ختم الزعفران الشمعي.',
        choices: {
          c_terrace: { label: 'الصعود إلى شرفة السطح' },
          c_gate: { label: 'التوجه إلى بوابة القافلة' },
        },
      },
      cartographer_tent: {
        title: 'خيمة رسام الخرائط',
        body: 'تضيء المصابيح كرات حريرية وخريطة النجوم المطوية المرشوشة بحبر اللازورد.',
        choices: {
          c_rooftop: { label: 'الصعود إلى السطح لرصد النجوم' },
          c_alley: { label: 'الانعطاف إلى زقاق الفوانيس' },
        },
      },
      lantern_alley: {
        title: 'زقاق الفوانيس',
        body: 'تعكس الفوانيس الزرقاء نقوشًا فوق الخزف، وعلى صينية مخملية يلمع الأسطرلاب النحاسي.',
        choices: {
          c_archive_door: { label: 'المضي نحو بوابة القافلة' },
          c_tea_pause: { label: 'الاستراحة في فناء الشاي حتى الفجر' },
        },
      },
      rooftop_terrace: {
        title: 'شرفة السطح',
        body: 'تهب نسمة ليلية لطيفة فوق السجاجيد المطلة على السوق بأكمله.',
        choices: {
          c_align_stars: { label: 'تحديد المسار بخريطة النجوم المطوية' },
          c_seal_elixir: { label: 'تقديم ختم الزعفران في الصيدلية العلوية' },
          c_wait_dawn: { label: 'انتظار الفجر بجانب المجمرة النحاسية' },
        },
      },
      caravan_gate: {
        title: 'بوابة القافلة',
        body: 'تحمل أبواب الأرز المنقوشة قفلًا فلكيًا بجانب منصة العطار.',
        choices: {
          c_use_astrolabe: { label: 'وضع الأسطرلاب النحاسي في عجلة القفل' },
          c_show_seal: { label: 'ختم الرسالة بختم الزعفران' },
          c_share_tea: { label: 'مشاركة شاي الهيل عند الموقد' },
        },
      },
      end_star_voyage: {
        title: 'بوصلة الكثبان الفضية',
        endingTitle: 'انطلاق قافلة النجوم',
        endingSummary: 'تتطابق خريطتك مع النجوم وتقود القافلة بأمان عبر الكثبان الفضية.',
        body: 'ترن الأجراس على درب الواحات المكتشف حديثًا.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'وصفة زهرة الليل',
        endingTitle: 'أمين ختم العطار',
        endingSummary: 'يفتح ختم الزعفران سجلًا نادرًا لوصفات الشاي الليلي والعطور النباتية.',
        body: 'يتصاعد البخار العطري بينما تتسلم كتاب الوصفات النفيس.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'مكتبة تحت الخزف',
        endingTitle: 'أرشيف الخرائط السري',
        endingSummary: 'يدير الأسطرلاب القفل الحجري ليكشف مكتبة باردة مليئة بالأطالس المزخرفة.',
        body: 'ينساب الضوء الأزرق على درجات الفسيفساء نحو رفوف الرحلات القديمة.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'هيل عند الشروق',
        endingTitle: 'فجر فوق السوق',
        endingSummary: 'مع تحول السماء إلى الذهبي الوردي، تتشارك شايًا متبلًا بينما تُطوى الخيام بهدوء.',
        body: 'تصدح حمامات الصباح فوق الأسطح الهادئة.',
        choices: {},
      },
    },
  },
  hi: {
    title: 'अर्धरात्रि मसाला और मानचित्र बाज़ार',
    subtitle: 'लालटेन से सजे मेहराब जहाँ तारा-नक्शे, केसर की मुहर और गुप्त पुस्तकालय प्रतीक्षा करते हैं।',
    genre: 'रात्रि रोमांच',
    readingTime: '4 मिनट',
    teaser: 'आधी रात का काफिला निकलने को है और नीली कागज़ी लालटेनें मसालों के ऊपर झूल रही हैं।',
    items: {
      astrolabe: { name: 'पीतल का एस्ट्रोलेब', clue: 'रेगिस्तानी तारों के लिए बना तारा-चक्र।' },
      star_map: { name: 'मुड़ा तारा-नक्शा', clue: 'नखलिस्तानों और मार्गों वाला नीला चर्मपत्र।' },
      saffron_seal: { name: 'केसर मोम मुहर', clue: 'गुप्त औषधालय खोलने वाला सुगंधित तमगा।' },
    },
    scenes: {
      start: {
        title: 'नीली लालटेनों का द्वार',
        body: 'बलुआ पत्थर के मेहराबों के नीचे दालचीनी की सुगंध तैर रही है। चाँद निकलने से पहले काफिले को मार्गदर्शक चाहिए।',
        choices: {
          c_spice: { label: 'केसर गली में घूमें', hint: 'वैद्य से बात करें' },
          c_cartographer: { label: 'मानचित्रकार के तंबू में जाएँ', hint: 'चर्मपत्र देखें' },
          c_lanterns: { label: 'लालटेन गली का अनुसरण करें', hint: 'पीतल की थाली देखें' },
        },
      },
      saffron_lane: {
        title: 'केसर गली',
        body: 'इलायची और गुलाब की जारें चमक रही हैं। व्यापारी आपको केसर मोम मुहर सौंपता है।',
        choices: {
          c_terrace: { label: 'छत की छतरी पर ऊपर चढ़ें' },
          c_gate: { label: 'काफिला द्वार की ओर बढ़ें' },
        },
      },
      cartographer_tent: {
        title: 'मानचित्रकार का तंबू',
        body: 'रेशमी ग्लोब के बीच लाजवर्द स्याही से सजा मुड़ा तारा-नक्शा रखा है।',
        choices: {
          c_rooftop: { label: 'तारे देखने छत पर जाएँ' },
          c_alley: { label: 'शांत लालटेन गली में जाएँ' },
        },
      },
      lantern_alley: {
        title: 'लालटेन गली',
        body: 'नीली लालटेनें टाइलों पर झिलमिलाती हैं और मखमली थाली में पीतल का एस्ट्रोलेब रखा है।',
        choices: {
          c_archive_door: { label: 'काफिला द्वार की ओर आगे बढ़ें' },
          c_tea_pause: { label: 'भोर तक चाय आँगन में विश्राम करें' },
        },
      },
      rooftop_terrace: {
        title: 'छत की छतरी',
        body: 'ठंडी रात्रि हवा पूरे बाज़ार के ऊपर बिछे कालीनों से गुज़रती है।',
        choices: {
          c_align_stars: { label: 'तारा-नक्शे से काफिले की दिशा तय करें' },
          c_seal_elixir: { label: 'छत के औषधालय में केसर मुहर दिखाएँ' },
          c_wait_dawn: { label: 'तांबे की अंगीठी के पास भोर की प्रतीक्षा करें' },
        },
      },
      caravan_gate: {
        title: 'काफिला द्वार',
        body: 'नक्काशीदार देवदार दरवाज़ों पर तारों वाला ताला लगा है।',
        choices: {
          c_use_astrolabe: { label: 'द्वार के तारा-चक्र में एस्ट्रोलेब लगाएँ' },
          c_show_seal: { label: 'केसर मुहर से संदेशपत्र पर मुहर लगाएँ' },
          c_share_tea: { label: 'द्वार की अंगीठी पर इलायची चाय बाँटें' },
        },
      },
      end_star_voyage: {
        title: 'चांदी के टीलों का कंपास',
        endingTitle: 'तारों भरी काफिला यात्रा',
        endingSummary: 'आपका तारा-नक्शा आकाश से मेल खाता है और काफिले को सुरक्षित पार ले जाता है।',
        body: 'नखलिस्तान के रास्ते पर घंटियाँ मधुर बज उठती हैं।',
        choices: {},
      },
      end_spice_elixir: {
        title: 'रात्रि-पुष्प नुस्खा',
        endingTitle: 'औषधालय मुहर का रक्षक',
        endingSummary: 'केसर मुहर दुर्लभ रात्रि-चाय और वनस्पति अर्कों की प्राचीन पुस्तक खोलती है।',
        body: 'सुगंधित भाप के बीच आपको गिल्ड की अमूल्य नुस्खा पुस्तिका मिलती है।',
        choices: {},
      },
      end_lantern_archive: {
        title: 'टाइलों के नीचे पुस्तकालय',
        endingTitle: 'भूमिगत मानचित्र संग्रह',
        endingSummary: 'एस्ट्रोलेब पत्थर का ताला घुमाकर सचित्र एटलस से भरा गुप्त पुस्तकालय खोलता है।',
        body: 'नीली रोशनी मोज़ेक सीढ़ियों से प्राचीन यात्रा ग्रंथों पर पड़ती है।',
        choices: {},
      },
      end_dawn_tea: {
        title: 'सूर्योदय की इलायची चाय',
        endingTitle: 'बाज़ार पर सवेरा',
        endingSummary: 'सुनहरी सुबह में मसालेदार चाय के साथ दुकानों के शामियाने शांति से समेटे जाते हैं।',
        body: 'शांत छतों के ऊपर सुबह के कबूतर उड़ान भरते हैं।',
        choices: {},
      },
    },
  },
  ru: {
    title: 'Полуночный базар пряностей и карт',
    subtitle: 'Узорчатые арки с фонарями, где ждут звёздные карты, шафрановые печати и тайные архивы.',
    genre: 'Ночное приключение',
    readingTime: '4 мин',
    teaser: 'Синие бумажные фонари качаются над лавками перед выходом ночного каравана.',
    items: {
      astrolabe: { name: 'Латунная астролябия', clue: 'Карманный звёздный круг для пустынной ночи.' },
      star_map: { name: 'Сложенная карта звёзд', clue: 'Пергамент цвета индиго с тропами к оазисам.' },
      saffron_seal: { name: 'Шафрановая печать', clue: 'Ароматный медальон гильдии аптекарей.' },
    },
    scenes: {
      start: {
        title: 'Ворота синих фонарей',
        body: 'Под арками из песчаника плывут дым корицы и тёплый свет. До восхода луны каравану нужен проводник.',
        choices: {
          c_spice: { label: 'Пройти по Шафранному ряду', hint: 'Поговорить с аптекарем' },
          c_cartographer: { label: 'Зайти в шатёр картографа', hint: 'Осмотреть свитки' },
          c_lanterns: { label: 'Свернуть в Переулок фонарей', hint: 'Взглянуть на поднос' },
        },
      },
      saffron_lane: {
        title: 'Шафранный ряд',
        body: 'На весах сияют баночки кардамона и лепестков роз. Торговка вручает вам Шафрановую печать.',
        choices: {
          c_terrace: { label: 'Подняться на террасу на крыше' },
          c_gate: { label: 'Направиться к Караванным воротам' },
        },
      },
      cartographer_tent: {
        title: 'Шатёр картографа',
        body: 'Лампы освещают шёлковые глобусы и Сложенную карту звёзд с лазуритовыми чернилами.',
        choices: {
          c_rooftop: { label: 'Подняться на крышу к ночному небу' },
          c_alley: { label: 'Пройти в тихий Переулок фонарей' },
        },
      },
      lantern_alley: {
        title: 'Переулок фонарей',
        body: 'Кобальтовые фонарики играют на изразцах. На бархате поблёскивает Латунная астролябия.',
        choices: {
          c_archive_door: { label: 'Выйти к Караванным воротам' },
          c_tea_pause: { label: 'Отдохнуть в чайном дворике до рассвета' },
        },
      },
      rooftop_terrace: {
        title: 'Терраса на крыше',
        body: 'Прохладный ветер шелестит коврами высоко над шумом ночного базара.',
        choices: {
          c_align_stars: { label: 'Проложить курс по Карте звёзд' },
          c_seal_elixir: { label: 'Предъявить Шафрановую печать в верхней лавке' },
          c_wait_dawn: { label: 'Дождаться рассвета у медной жаровни' },
        },
      },
      caravan_gate: {
        title: 'Караванные ворота',
        body: 'На резных кедровых створках виден звёздный замок рядом со стойкой аптекаря.',
        choices: {
          c_use_astrolabe: { label: 'Вставить Астролябию в звёздное колесо ворот' },
          c_show_seal: { label: 'Скрепить грамоту Шафрановой печатью' },
          c_share_tea: { label: 'Разделить чай с кардамоном у очага' },
        },
      },
      end_star_voyage: {
        title: 'Компас серебряных дюн',
        endingTitle: 'Звёздный караван в пути',
        endingSummary: 'Ваша карта точно совпадает со звёздами зенита и ведёт караван через дюны.',
        body: 'Колокольчики звенят вдоль безопасной оазисной тропы.',
        choices: {},
      },
      end_spice_elixir: {
        title: 'Рецепт ночного цветка',
        endingTitle: 'Хранитель аптекарской печати',
        endingSummary: 'Шафрановая печать открывает заветную книгу редких ночных настоев и эссенций.',
        body: 'Душистый пар поднимается над медными перегонными кубами.',
        choices: {},
      },
      end_lantern_archive: {
        title: 'Библиотека под изразцами',
        endingTitle: 'Подземный архив карт',
        endingSummary: 'Астролябия поворачивает каменный замок, открывая прохладный зал со старинными атласами.',
        body: 'Синий свет фонарей ложится на мозаичные ступени.',
        choices: {},
      },
      end_dawn_tea: {
        title: 'Кардамон на рассвете',
        endingTitle: 'Утро над базаром',
        endingSummary: 'Когда небо розовеет, вы пьёте пряный чай, глядя как неспешно сворачивают шатры.',
        body: 'Над тихими крышами взлетают утренние голуби.',
        choices: {},
      },
    },
  },
  zh: {
    title: '午夜香料与星图集市',
    subtitle: '灯笼摇曳的砂岩拱廊，星图、藏红花蜡印与地下地图档案静候旅人。',
    genre: '夜色奇遇',
    readingTime: '4 分钟',
    teaser: '蓝色纸灯笼在香料摊上轻轻晃动，午夜商队即将起程。',
    items: {
      astrolabe: { name: '黄铜星盘', clue: '校准过沙漠星空的袖珍星象仪。' },
      star_map: { name: '折叠星图', clue: '靛蓝羊皮纸绘制的绿洲与夜间航标图。' },
      saffron_seal: { name: '藏红花蜡印', clue: '开启秘密药铺档案的芳香徽记。' },
    },
    scenes: {
      start: {
        title: '蓝灯之门',
        body: '肉桂烟缕与暖灯在拱廊下流淌。月升沙丘前，沙漠商队急需一位领航者。',
        choices: {
          c_spice: { label: '穿行藏红花小径', hint: '拜访香料药师' },
          c_cartographer: { label: '走进制图师帐篷', hint: '翻看羊皮卷' },
          c_lanterns: { label: '步入灯笼巷', hint: '查看黄铜托盘' },
        },
      },
      saffron_lane: {
        title: '藏红花小径',
        body: '琥珀瓶里的豆蔻与干玫瑰闪耀微光，店主将一枚温热的藏红花蜡印交到你手中。',
        choices: {
          c_terrace: { label: '登上石阶前往屋顶露台' },
          c_gate: { label: '前往东侧商队大门' },
        },
      },
      cartographer_tent: {
        title: '制图师帐篷',
        body: '吊灯照亮丝绸地球仪与桌上一卷洒着青金石墨粉的折叠星图。',
        choices: {
          c_rooftop: { label: '登上屋顶露台仰望星空' },
          c_alley: { label: '拐进幽静的灯笼巷' },
        },
      },
      lantern_alley: {
        title: '灯笼巷',
        body: '钴蓝纸灯笼在彩砖壁龛投下波光，天鹅绒盘里静放着精致的黄铜星盘。',
        choices: {
          c_archive_door: { label: '继续前往雕刻商队大门' },
          c_tea_pause: { label: '在午夜茶庭小憩静候黎明' },
        },
      },
      rooftop_terrace: {
        title: '屋顶露台',
        body: '清凉夜风拂过俯瞰整座集市的织毯，远处传来商队铜铃声。',
        choices: {
          c_align_stars: { label: '用折叠星图为商队校准星位航向' },
          c_seal_elixir: { label: '在露台药阁出示藏红花蜡印' },
          c_wait_dawn: { label: '守在铜火盆旁静看曙光降临' },
        },
      },
      caravan_gate: {
        title: '商队大门',
        body: '雕花雪松木门旁嵌着星轮暗锁，骑手们正忙着收紧鞍囊。',
        choices: {
          c_use_astrolabe: { label: '将黄铜星盘嵌入大门星轮锁' },
          c_show_seal: { label: '用藏红花蜡印加盖信使羊皮文书' },
          c_share_tea: { label: '在门楼炉火旁共饮豆蔻热茶' },
        },
      },
      end_star_voyage: {
        title: '银沙指南',
        endingTitle: '星光商队启程',
        endingSummary: '折叠星图与天顶星辰完美重合，指引整支商队安然穿越银色沙海。',
        body: '驼铃清脆作响，灯光沿绿洲古道次第亮起。',
        choices: {},
      },
      end_spice_elixir: {
        title: '夜花秘方',
        endingTitle: '药铺封印守护者',
        endingSummary: '藏红花蜡印开启天鹅绒秘典，保存了珍稀夜花茶与草木精粹配方。',
        body: '铜蒸馏器飘出馥郁幽香，药师将公会珍藏手稿郑重托付于你。',
        choices: {},
      },
      end_lantern_archive: {
        title: '彩砖下的图书馆',
        endingTitle: '地下古地图档案馆',
        endingSummary: '黄铜星盘旋开石锁，显露出一座藏满百年彩绘游记的清凉穹顶书库。',
        body: '蓝灯顺着马赛克台阶倾泻而下，照亮一排排铜装地图册。',
        choices: {},
      },
      end_dawn_tea: {
        title: '晨曦豆蔻茶',
        endingTitle: '集市拂晓',
        endingSummary: '夜空渐染玫瑰金色，你在露台品尝香料热茶，目送摊棚缓缓收起。',
        body: '清晨的白鸽掠过宁静屋檐，茶香伴随温柔晨光散开。',
        choices: {},
      },
    },
  },
  ja: {
    title: '真夜中のスパイスと地図のバザール',
    subtitle: '提灯が揺れる夜の市場で、星図やサフランの印章、地下の古地図書庫が待ち受ける。',
    genre: '夜の冒険',
    readingTime: '4分',
    teaser: '青い紙提灯が香辛料の屋台の上で揺れ、深夜の隊商が出発の準備をしている。',
    items: {
      astrolabe: { name: '真鍮のアストロラーベ', clue: '砂漠の星座に合わせた携帯天体儀。' },
      star_map: { name: '折り畳み星図', clue: 'オアシスと夜間の目印が描かれた藍色の羊皮紙。' },
      saffron_seal: { name: 'サフランの蝋印', clue: '秘密の薬草店を開く香り高いギルドの印章。' },
    },
    scenes: {
      start: {
        title: '青い提灯の門',
        body: 'シナモンの煙と温かい灯りがアーチの下を漂う。月が砂丘を照らす前に、隊商は案内人を求めている。',
        choices: {
          c_spice: { label: 'サフラン通りを歩く', hint: '薬草師と話す' },
          c_cartographer: { label: '地図職人の天幕を訪ねる', hint: '羊皮紙を調べる' },
          c_lanterns: { label: '提灯横丁へ進む', hint: '真鍮の盆を見る' },
        },
      },
      saffron_lane: {
        title: 'サフラン通り',
        body: 'カルダモンや干し薔薇の瓶が天秤で輝く。店主は香り高いサフランの蝋印を託してくれた。',
        choices: {
          c_terrace: { label: '石段を上って屋上テラスへ行く' },
          c_gate: { label: '東の隊商門へ向かう' },
        },
      },
      cartographer_tent: {
        title: '地図職人の天幕',
        body: '吊りランプが絹の地球儀とラピスラズリの粉を帯びた折り畳み星図を照らす。',
        choices: {
          c_rooftop: { label: '星を仰ぐため屋上テラスへ上がる' },
          c_alley: { label: '静かな提灯横丁へ抜ける' },
        },
      },
      lantern_alley: {
        title: '提灯横丁',
        body: '瑠璃色の提灯がタイル壁に波紋を映し、ビロードの盆の上で真鍮のアストロラーベが光る。',
        choices: {
          c_archive_door: { label: '彫刻のある隊商門へ進む' },
          c_tea_pause: { label: '夜明けまで茶の中庭で一息つく' },
        },
      },
      rooftop_terrace: {
        title: '屋上テラス',
        body: '涼しい夜風が市場を見下ろす絨毯を撫で、遠くから隊商の鈴が響く。',
        choices: {
          c_align_stars: { label: '折り畳み星図で隊商の方角を定める' },
          c_seal_elixir: { label: 'テラスの薬舗でサフランの蝋印を示す' },
          c_wait_dawn: { label: '銅の火鉢のそばで夜明けを待つ' },
        },
      },
      caravan_gate: {
        title: '隊商門',
        body: '杉の彫刻扉の横に星の歯車錠があり、乗り手たちが鞍袋を締め直している。',
        choices: {
          c_use_astrolabe: { label: '門の星錠にアストロラーベを合わせる' },
          c_show_seal: { label: '使者の書状にサフランの蝋印を押す' },
          c_share_tea: { label: '門番所の炉端でカルダモン茶を分かち合う' },
        },
      },
      end_star_voyage: {
        title: '銀砂の羅針盤',
        endingTitle: '星明かりの隊商、出発',
        endingSummary: '折り畳み星図が天頂の星々と一致し、隊商は銀色の砂丘を安全に渡り始める。',
        body: '鈴の音がオアシスへの道に心地よく響きわたる。',
        choices: {},
      },
      end_spice_elixir: {
        title: '夜咲きの秘法',
        endingTitle: '薬舗の印章の守り手',
        endingSummary: 'サフランの蝋印が希少な夜咲き茶と植物チンキの秘伝書を開いた。',
        body: '銅の蒸留器から芳しい湯気が立ち上り、ギルドの秘蔵書が託される。',
        choices: {},
      },
      end_lantern_archive: {
        title: 'タイルの下の書庫',
        endingTitle: '地下古地図アーカイブ',
        endingSummary: 'アストロラーベが石錠を回し、彩飾された旅行記が並ぶ涼やかな地下書庫が現れた。',
        body: '青い提灯の光がモザイク階段から真鍮装丁の地図帳を照らす。',
        choices: {},
      },
      end_dawn_tea: {
        title: '夜明けのカルダモン茶',
        endingTitle: 'バザールの朝',
        endingSummary: '夜空が薔薇色に染まる頃、屋台の天幕が畳まれるのを眺めながらスパイス茶を楽しむ。',
        body: '静かな屋根の上を朝の鳩が飛び立つ。',
        choices: {},
      },
    },
  },
};
