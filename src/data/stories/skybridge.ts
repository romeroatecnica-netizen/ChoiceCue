import type { LangCode, LocalizedStoryContent } from '../../types/story';

export const SKYBRIDGE_CONTENT: Record<LangCode, LocalizedStoryContent> = {
  en: {
    title: 'The Sky-Bridge Clockwork City',
    subtitle: 'Suspended brass walkways above the clouds where a stalled chime halts the sky-trams.',
    genre: 'Clockwork Fantasy',
    readingTime: '4 min',
    teaser: 'Wind-up bridges creak at twilight as the central observatory clock stops.',
    items: {
      gear_key: { name: 'Gear-Heart Key', clue: 'Octagonal brass winding key etched with cloud rings.' },
      tram_pass: { name: 'Sky-Tram Token', clue: 'Copper pass granting access to the upper wind express.' },
      blueprint: { name: 'Automaton Blueprint', clue: 'Folded parchment showing the hidden guild chimes.' },
    },
    scenes: {
      start: {
        title: 'The Stalled Horizon',
        body: 'High above the cloud sea, bronze suspension spans shudder as the city’s Great Chime falls silent. Commuter trams pause mid-cable while twilight deepens.',
        choices: {
          c_span: { label: 'Cross the swaying Gear Span', hint: 'Check the maintenance winch' },
          c_loft: { label: 'Duck into the Courier Loft', hint: 'Search the dispatch cubbies' },
          c_arch: { label: 'Inspect the Wind Archway', hint: 'Examine the engineer’s satchel' },
        },
      },
      gear_span: {
        title: 'The Swaying Gear Span',
        body: 'Brass teeth lock gently beneath your boots. Tucked beside the tension winch lies a heavy Gear-Heart Key still warm from the main drive shaft.',
        choices: {
          c_observatory: { label: 'Climb up to the Wind Observatory' },
          c_vault: { label: 'Descend into the Foundry Vault' },
        },
      },
      courier_loft: {
        title: 'The Courier Loft',
        body: 'Brass pneumatic tubes hum softly around pigeonholes of sky-mail. On the dispatcher’s hook hangs an embossed Sky-Tram Token.',
        choices: {
          c_arch_from_loft: { label: 'Take the catwalk toward the Wind Archway' },
          c_vault_from_loft: { label: 'Slide down the service pole to the Foundry Vault' },
        },
      },
      wind_arch: {
        title: 'The Wind Archway',
        body: 'Cloud mist curls through stone ribs and spinning anemometers. Inside a weatherproof leather tube rests an Automaton Blueprint.',
        choices: {
          c_obs_from_arch: { label: 'Ascend the spiral ramp to the Observatory' },
          c_dock_early: { label: 'Secure the western dock ropes for sunset' },
        },
      },
      observatory: {
        title: 'The Wind Observatory',
        body: 'Beneath a glass astrolabe dome stands the motionless heart-escapement. Beside the balcony, an express cable car waits on auxiliary spring power.',
        choices: {
          c_turn_key: { label: 'Insert the Gear-Heart Key into the main escapement' },
          c_board_tram: { label: 'Present the Sky-Tram Token on the upper express' },
          c_anchor_span: { label: 'Lock the safety brakes and signal sunset dock' },
        },
      },
      foundry_vault: {
        title: 'The Foundry Vault',
        body: 'Amber lanterns illuminate rows of sleeping brass automatons and silent harmonic pipes beneath the central bridge.',
        choices: {
          c_decode_guild: { label: 'Align the pipes using the Automaton Blueprint' },
          c_ride_express: { label: 'Board the courier lift with your Sky-Tram Token' },
          c_rest_dock: { label: 'Step out onto the sunset mooring dock' },
        },
      },
      end_great_chime: {
        title: 'Harmony in Brass',
        endingTitle: 'The Great Chime Restored',
        endingSummary: 'With a resonant golden note, the Gear-Heart Key restarts every sky-bridge across the clouds while lanterns bloom along the cables.',
        body: 'Gears turn smoothly in unison, and cheering passengers wave as the suspended trams glide into motion.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Above the Cloudline',
        endingTitle: 'Voyage of the Cloud Express',
        endingSummary: 'Your Sky-Tram Token unlocks the upper ridge line, carrying you above the sunset clouds to the floating observatory islands.',
        body: 'Sails catch the warm altitude wind as your brass cabin skims a sea of rose-lit cloud.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'The Secret Sky-Garden',
        endingTitle: 'Awakening the Automaton Guild',
        endingSummary: 'Following the Blueprint opens a concealed glass conservatory tended by gentle clockwork gardeners beneath the bridge.',
        body: 'Clockwork birds chime softly among suspended olive trees and glowing terrariums.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Harbor of Twilight',
        endingTitle: 'Safe Sunset Mooring',
        endingSummary: 'Every span is anchored neatly before dark, turning the quiet pause into an evening festival of floating paper lanterns.',
        body: 'Townsfolk hang warm amber lights along the railings and share music across the calm wind.',
        choices: {},
      },
    },
  },
  es: {
    title: 'La Ciudad Relojera de los Puentes del Cielo',
    subtitle: 'Pasarelas de latón sobre las nubes donde un carillón detenido paraliza los tranvías aéreos.',
    genre: 'Fantasía Mecánica',
    readingTime: '4 min',
    teaser: 'Los puentes colgantes crujen al atardecer cuando el reloj del observatorio se detiene.',
    items: {
      gear_key: { name: 'Llave Corazón de Engranaje', clue: 'Llave octogonal de latón grabada con anillos.' },
      tram_pass: { name: 'Ficha del Tranvía Aéreo', clue: 'Pase de cobre para la línea expresa superior.' },
      blueprint: { name: 'Plano de Autómata', clue: 'Pergamino plegado con el código del gremio.' },
    },
    scenes: {
      start: {
        title: 'El Horizonte Detenido',
        body: 'Sobre un mar de nubes, las pasarelas de bronce vibran al enmudecer el Gran Carillón. Los tranvías quedan suspendidos mientras cae el crepúsculo.',
        choices: {
          c_span: { label: 'Cruzar el Puente de Engranajes', hint: 'Revisar el cabrestante' },
          c_loft: { label: 'Entrar al Desván de Mensajeros', hint: 'Mirar los casilleros' },
          c_arch: { label: 'Explorar el Arco del Viento', hint: 'Abrir la cartera del ingeniero' },
        },
      },
      gear_span: {
        title: 'El Puente de Engranajes',
        body: 'Los dientes de latón encajan bajo tus botas. Junto al cabrestante hallas una Llave Corazón de Engranaje aún tibia.',
        choices: {
          c_observatory: { label: 'Subir hacia el Observatorio del Viento' },
          c_vault: { label: 'Bajar hacia la Bóveda de Fundición' },
        },
      },
      courier_loft: {
        title: 'El Desván de Mensajeros',
        body: 'Tubos neumáticos zumban junto a cartas aéreas. En el gancho del jefe cuelga una Ficha del Tranvía Aéreo.',
        choices: {
          c_arch_from_loft: { label: 'Seguir la pasarela hasta el Arco del Viento' },
          c_vault_from_loft: { label: 'Bajar a la Bóveda de Fundición' },
        },
      },
      wind_arch: {
        title: 'El Arco del Viento',
        body: 'La bruma envuelve arcos de piedra y veletas giratorias. Dentro de un estuche de cuero descansa un Plano de Autómata.',
        choices: {
          c_obs_from_arch: { label: 'Subir por la rampa al Observatorio' },
          c_dock_early: { label: 'Asegurar el muelle oeste antes del anochecer' },
        },
      },
      observatory: {
        title: 'El Observatorio del Viento',
        body: 'Bajo una cúpula de cristal reposa el escape principal inmóvil. En el balcón aguarda una cabina expresa.',
        choices: {
          c_turn_key: { label: 'Girar la Llave Corazón en el mecanismo central' },
          c_board_tram: { label: 'Mostrar la Ficha en el expreso superior' },
          c_anchor_span: { label: 'Fijar los frenos y asegurar el muelle' },
        },
      },
      foundry_vault: {
        title: 'La Bóveda de Fundición',
        body: 'Faroles ámbar iluminan filas de autómatas dormidos y tubos armónicos bajo el puente mayor.',
        choices: {
          c_decode_guild: { label: 'Alinear los tubos según el Plano de Autómata' },
          c_ride_express: { label: 'Subir al ascensor con tu Ficha del Tranvía' },
          c_rest_dock: { label: 'Salir al muelle del atardecer' },
        },
      },
      end_great_chime: {
        title: 'Armonía en Latón',
        endingTitle: 'El Gran Carillón Reactivado',
        endingSummary: 'Una nota dorada recorre los cables y reactiva todos los puentes colgantes entre aplausos.',
        body: 'Los engranajes giran al unísono mientras los tranvías retoman su vuelo entre faroles encendidos.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Sobre el Mar de Nubes',
        endingTitle: 'Viaje en el Expreso Celeste',
        endingSummary: 'Tu ficha abre la ruta más alta, llevándote sobre nubes rosadas hacia las islas observatorio.',
        body: 'La cabina aprovecha la brisa de altura sobre un océano de nubes iluminadas.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'El Jardín Secreto del Cielo',
        endingTitle: 'El Gremio de Autómatas Despierta',
        endingSummary: 'El plano abre un invernadero oculto cuidado por jardineros mecánicos bajo la gran pasarela.',
        body: 'Pájaros de latón cantan entre olivos suspendidos y terrarios luminosos.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Puerto del Crepúsculo',
        endingTitle: 'Amarre Seguro al Ocaso',
        endingSummary: 'Cada puente queda asegurado antes de la noche y la ciudad celebra con farolillos flotantes.',
        body: 'Los vecinos cuelgan luces cálidas en las barandas y comparten música bajo el cielo sereno.',
        choices: {},
      },
    },
  },
  fr: {
    title: 'La Cité Horlogère des Ponts Célestes',
    subtitle: 'Des passerelles de laiton au-dessus des nuages où un carillon arrêté bloque les tramways.',
    genre: 'Fantaisie Horlogère',
    readingTime: '4 min',
    teaser: 'Les ponts suspendus grincent au crépuscule lorsque l’horloge centrale s’arrête.',
    items: {
      gear_key: { name: 'Clé Cœur-d’Engrenage', clue: 'Clé en laiton gravée d’anneaux célestes.' },
      tram_pass: { name: 'Jeton du Tram Céleste', clue: 'Passe en cuivre pour la ligne express.' },
      blueprint: { name: 'Plan d’Automate', clue: 'Parchemin dépliable de la guilde secrète.' },
    },
    scenes: {
      start: {
        title: 'L’Horizon Figé',
        body: 'Au-dessus de la mer de nuages, les ponts vibrent quand le Grand Carillon se tait et immobilise les nacelles.',
        choices: {
          c_span: { label: 'Traverser la Passerelle des Rouages', hint: 'Vérifier le treuil' },
          c_loft: { label: 'Entrer au Grenier des Courriers', hint: 'Fouiller les casiers' },
          c_arch: { label: 'Inspecter l’Arche des Vents', hint: 'Ouvrir la sacoche' },
        },
      },
      gear_span: {
        title: 'La Passerelle des Rouages',
        body: 'Les roues dentées cliquettent sous vos pas. Près du treuil repose la Clé Cœur-d’Engrenage encore tiède.',
        choices: {
          c_observatory: { label: 'Monter vers l’Observatoire des Vents' },
          c_vault: { label: 'Descendre à la Voûte de la Fonderie' },
        },
      },
      courier_loft: {
        title: 'Le Grenier des Courriers',
        body: 'Des tubes pneumatiques bourdonnent. Un Jeton du Tram Céleste pend au crochet du répartiteur.',
        choices: {
          c_arch_from_loft: { label: 'Rejoindre l’Arche des Vents' },
          c_vault_from_loft: { label: 'Descendre vers la Fonderie' },
        },
      },
      wind_arch: {
        title: 'L’Arche des Vents',
        body: 'La brume caresse les anémomètres. Un étui en cuir renferme le Plan d’Automate.',
        choices: {
          c_obs_from_arch: { label: 'Grimper vers l’Observatoire' },
          c_dock_early: { label: 'Amarrer le quai ouest pour le soir' },
        },
      },
      observatory: {
        title: 'L’Observatoire des Vents',
        body: 'Sous la coupole vitrée se dresse l’échappement figé. Une nacelle express attend au balcon.',
        choices: {
          c_turn_key: { label: 'Actionner la Clé Cœur-d’Engrenage' },
          c_board_tram: { label: 'Utiliser le Jeton sur l’express supérieur' },
          c_anchor_span: { label: 'Verrouiller les freins du quai' },
        },
      },
      foundry_vault: {
        title: 'La Voûte de la Fonderie',
        body: 'Des lanternes ambre éclairent des automates endormis et des orgues harmoniques.',
        choices: {
          c_decode_guild: { label: 'Régler les tuyaux selon le Plan d’Automate' },
          c_ride_express: { label: 'Prendre l’ascenseur avec le Jeton' },
          c_rest_dock: { label: 'Rejoindre le quai du crépuscule' },
        },
      },
      end_great_chime: {
        title: 'Harmonie de Laiton',
        endingTitle: 'Le Grand Carillon Relancé',
        endingSummary: 'Une note dorée réveille tous les ponts suspendus tandis que les tramways reprennent leur course.',
        body: 'Les engrenages tournent à l’unisson sous les acclamations des voyageurs.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Au-Dessus des Nuages',
        endingTitle: 'Voyage du Nuage-Express',
        endingSummary: 'Votre jeton ouvre la ligne sommitale vers les îles flottantes de l’observatoire.',
        body: 'La cabine glisse sur les vents d’altitude au-dessus d’un océan rose.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'Le Jardin Céleste Caché',
        endingTitle: 'L’Éveil de la Guilde',
        endingSummary: 'Le plan dévoile une serre secrète entretenue par d’aimables automates jardiniers.',
        body: 'Des oiseaux mécaniques chantent parmi les oliviers suspendus.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Havre du Crépuscule',
        endingTitle: 'Mouillage Paisible',
        endingSummary: 'Tous les ponts sont sécurisés pour la nuit et des lanternes de papier s’élèvent dans le soir.',
        body: 'La cité célèbre le soir dans la douceur des vents calmes.',
        choices: {},
      },
    },
  },
  de: {
    title: 'Die Uhrwerkstadt der Himmelsbrücken',
    subtitle: 'Schwebende Messingstege über den Wolken, wo ein stehendes Glockenspiel die Bahnen stoppt.',
    genre: 'Uhrwerk-Fantasie',
    readingTime: '4 Min.',
    teaser: 'In der Dämmerung knarren die Wolkenbrücken, als die große Uhr stillsteht.',
    items: {
      gear_key: { name: 'Zahnrad-Herzschlüssel', clue: 'Achteckiger Messingschlüssel mit Wolkengravur.' },
      tram_pass: { name: 'Himmelsbahn-Marke', clue: 'Kupfermarke für die obere Expresslinie.' },
      blueprint: { name: 'Automaten-Bauplan', clue: 'Gefaltete Zeichnung der verborgenen Gilde.' },
    },
    scenes: {
      start: {
        title: 'Der Stille Horizont',
        body: 'Hoch über dem Wolkenmeer verstummt das Große Glockenspiel. Die Seilbahnen halten in der Abendröte.',
        choices: {
          c_span: { label: 'Den schwingenden Zahnradsteg betreten', hint: 'Winde prüfen' },
          c_loft: { label: 'In den Botenspeicher schlüpfen', hint: 'Fächer durchsuchen' },
          c_arch: { label: 'Den Windbogen untersuchen', hint: 'Tasche öffnen' },
        },
      },
      gear_span: {
        title: 'Der Zahnradsteg',
        body: 'Neben der Spannwinde liegt der noch warme Zahnrad-Herzschlüssel.',
        choices: {
          c_observatory: { label: 'Zum Windobservatorium hinaufsteigen' },
          c_vault: { label: 'In das Gießereigewölbe hinabsteigen' },
        },
      },
      courier_loft: {
        title: 'Der Botenspeicher',
        body: 'Rohrpostleitungen summen leise. Am Haken hängt eine geprägte Himmelsbahn-Marke.',
        choices: {
          c_arch_from_loft: { label: 'Zum Windbogen hinübergehen' },
          c_vault_from_loft: { label: 'In das Gießereigewölbe gleiten' },
        },
      },
      wind_arch: {
        title: 'Der Windbogen',
        body: 'Wolkennebel streicht durch Windräder. Eine Lederrolle birgt den Automaten-Bauplan.',
        choices: {
          c_obs_from_arch: { label: 'Zur Kuppel des Observatoriums steigen' },
          c_dock_early: { label: 'Den Westanleger vor Einbruch der Nacht sichern' },
        },
      },
      observatory: {
        title: 'Das Windobservatorium',
        body: 'Unter der Glaskuppel steht die Haupthemmung still. Draußen wartet eine Expressgondel.',
        choices: {
          c_turn_key: { label: 'Den Herzschlüssel im Hauptwerk drehen' },
          c_board_tram: { label: 'Die Himmelsbahn-Marke am Express einlösen' },
          c_anchor_span: { label: 'Sicherheitsbremsen setzen und zum Dock gehen' },
        },
      },
      foundry_vault: {
        title: 'Das Gießereigewölbe',
        body: 'Bernsteinlaternen beleuchten schlafende Messingautomaten und Klangpfeifen.',
        choices: {
          c_decode_guild: { label: 'Die Pfeifen nach dem Bauplan ausrichten' },
          c_ride_express: { label: 'Mit der Bahnmarke den Lift nehmen' },
          c_rest_dock: { label: 'Auf das Abenddock hinaustreten' },
        },
      },
      end_great_chime: {
        title: 'Messing-Harmonie',
        endingTitle: 'Das Große Glockenspiel Läuft',
        endingSummary: 'Ein goldener Klang weckt alle Brücken und Bahnen zu neuem Leben.',
        body: 'Zahnräder greifen wieder ineinander, während Laternen entlang der Seile aufleuchten.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Über den Wolken',
        endingTitle: 'Fahrt im Wolken-Express',
        endingSummary: 'Die Marke öffnet die höchste Route über dem Abendrot zu den schwebenden Inseln.',
        body: 'Deine Gondel gleitet sanft über ein Meer aus rosa Wolken.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'Der Verborgene Himmelsgarten',
        endingTitle: 'Erwachen der Gilde',
        endingSummary: 'Der Bauplan öffnet ein geheimes Glashaus voller mechanischer Gärtner.',
        body: 'Uhrwerkvögel zwitschern zwischen hängenden Olivenbäumen.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Abendhafen',
        endingTitle: 'Sichere Abendruhe',
        endingSummary: 'Alle Brücken sind sicher vertäut, und Papierlaternen schweben in die Dämmerung.',
        body: 'Die Stadt feiert einen friedlichen Abend über ruhigen Wolken.',
        choices: {},
      },
    },
  },
  pt: {
    title: 'A Cidade Relojoaria das Pontes do Céu',
    subtitle: 'Passarelas de latão acima das nuvens onde um carrilhão parado detém os bondes.',
    genre: 'Fantasia Mecânica',
    readingTime: '4 min',
    teaser: 'As pontes suspensas rangem ao entardecer quando o relógio central para.',
    items: {
      gear_key: { name: 'Chave Coração de Engrenagem', clue: 'Chave de latão gravada com anéis de nuvens.' },
      tram_pass: { name: 'Ficha do Bonde Aéreo', clue: 'Passe de cobre para o expresso superior.' },
      blueprint: { name: 'Planta de Autômato', clue: 'Pergaminho dobrado da guilda oculta.' },
    },
    scenes: {
      start: {
        title: 'O Horizonte Parado',
        body: 'Sobre o mar de nuvens, as pontes estremecem quando o Grande Carrilhão emudece.',
        choices: {
          c_span: { label: 'Cruzar a Ponte de Engrenagens', hint: 'Checar o guincho' },
          c_loft: { label: 'Entrar no Sótão dos Mensageiros', hint: 'Ver os escaninhos' },
          c_arch: { label: 'Inspecionar o Arco dos Ventos', hint: 'Abrir a bolsa' },
        },
      },
      gear_span: {
        title: 'Ponte de Engrenagens',
        body: 'Junto ao guincho repousa a Chave Coração de Engrenagem ainda morna.',
        choices: {
          c_observatory: { label: 'Subir ao Observatório dos Ventos' },
          c_vault: { label: 'Descer à Abóbada da Fundição' },
        },
      },
      courier_loft: {
        title: 'Sótão dos Mensageiros',
        body: 'Tubos pneumáticos zumbem suave. No gancho brilha uma Ficha do Bonde Aéreo.',
        choices: {
          c_arch_from_loft: { label: 'Seguir para o Arco dos Ventos' },
          c_vault_from_loft: { label: 'Descer para a Fundição' },
        },
      },
      wind_arch: {
        title: 'Arco dos Ventos',
        body: 'A névoa envolve cata-ventos giratórios. Um tubo de couro guarda a Planta de Autômato.',
        choices: {
          c_obs_from_arch: { label: 'Subir até o Observatório' },
          c_dock_early: { label: 'Amarrar o cais oeste para o pôr do sol' },
        },
      },
      observatory: {
        title: 'Observatório dos Ventos',
        body: 'Sob a cúpula de vidro o mecanismo central aguarda imóvel ao lado de um bonde expresso.',
        choices: {
          c_turn_key: { label: 'Girar a Chave Coração no mecanismo' },
          c_board_tram: { label: 'Usar a Ficha no expresso superior' },
          c_anchor_span: { label: 'Travar os freios e descer ao cais' },
        },
      },
      foundry_vault: {
        title: 'Abóbada da Fundição',
        body: 'Lanternas âmbar iluminam autômatos adormecidos e tubos harmônicos.',
        choices: {
          c_decode_guild: { label: 'Alinhar os tubos pela Planta de Autômato' },
          c_ride_express: { label: 'Subir no elevador com a Ficha do Bonde' },
          c_rest_dock: { label: 'Sair para o cais do entardecer' },
        },
      },
      end_great_chime: {
        title: 'Harmonia em Latão',
        endingTitle: 'Grande Carrilhão Restaurado',
        endingSummary: 'Um acorde dourado reinicia todas as pontes e ilumina os cabos sob aplausos.',
        body: 'Os bondes voltam a deslizar suavemente acima das nuvens.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Acima das Nuvens',
        endingTitle: 'Viagem do Expresso Celeste',
        endingSummary: 'Sua ficha libera a linha mais alta rumo às ilhas flutuantes do observatório.',
        body: 'A cabine navega sobre um oceano rosado de nuvens ao pôr do sol.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'Jardim Secreto do Céu',
        endingTitle: 'Despertar da Guilda',
        endingSummary: 'A planta abre uma estufa escondida cuidada por jardineiros mecânicos.',
        body: 'Pássaros de latão cantam entre oliveiras suspensas.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Porto do Crepúsculo',
        endingTitle: 'Atracação Serena',
        endingSummary: 'As pontes são presas com segurança antes da noite e lanternas flutuam no céu calmo.',
        body: 'Moradores celebram o fim da tarde com música e luzes suaves.',
        choices: {},
      },
    },
  },
  ar: {
    title: 'مدينة الجسور السماوية الميكانيكية',
    subtitle: 'ممرات نحاسية معلقة فوق الغيوم حيث يتوقف الرنين الأعظم وتهدأ العربات الهوائية.',
    genre: 'خيال ميكانيكي',
    readingTime: '4 دقائق',
    teaser: 'تئن الجسور المعلقة عند الغروب عندما تتوقف ساعة المرصد المركزي.',
    items: {
      gear_key: { name: 'مفتاح قلب الترس', clue: 'مفتاح نحاسي مثمن منقوش بحلقات الغيوم.' },
      tram_pass: { name: 'بطاقة القطار السماوي', clue: 'بطاقة نحاسية للخط السريع العلوي.' },
      blueprint: { name: 'مخطط الآليين', clue: 'لفافة ورقية تكشف رموز النقابة المخفية.' },
    },
    scenes: {
      start: {
        title: 'الأفق المتوقف',
        body: 'فوق بحر الغيوم تهتز الجسور البرونزية عندما يصمت الجرس الكبير وتتوقف العربات المعلقة عند الغسق.',
        choices: {
          c_span: { label: 'عبور جسر التروس المتأرجح', hint: 'فحص الرافعة' },
          c_loft: { label: 'دخول علية المراسلين', hint: 'تفقد الصناديق' },
          c_arch: { label: 'فحص قوس الرياح', hint: 'فتح الحقيبة' },
        },
      },
      gear_span: {
        title: 'جسر التروس',
        body: 'تحت أقدامك تتشابك المسننات، وبجوار الرافعة يستقر مفتاح قلب الترس دافئًا.',
        choices: {
          c_observatory: { label: 'الصعود إلى مرصد الرياح' },
          c_vault: { label: 'النزول إلى قبو المسبك' },
        },
      },
      courier_loft: {
        title: 'علية المراسلين',
        body: 'تطن الأنابيب الهوائية حول رسائل السماء، وعلى الخطاف تتدلى بطاقة القطار السماوي.',
        choices: {
          c_arch_from_loft: { label: 'المضي نحو قوس الرياح' },
          c_vault_from_loft: { label: 'النزول إلى قبو المسبك' },
        },
      },
      wind_arch: {
        title: 'قوس الرياح',
        body: 'يلتف الضباب حول الدوارات الحجرية، وداخل أنبوب جلدي يوجد مخطط الآليين.',
        choices: {
          c_obs_from_arch: { label: 'الصعود نحو قبة المرصد' },
          c_dock_early: { label: 'تثبيت رصيف الغروب قبل الظلام' },
        },
      },
      observatory: {
        title: 'مرصد الرياح',
        body: 'تحت القبة الزجاجية تقف الساعة الكبرى ساكنة بينما تنتظر عربة سريعة على الشرفة.',
        choices: {
          c_turn_key: { label: 'إدارة مفتاح قلب الترس في القلب الميكانيكي' },
          c_board_tram: { label: 'تقديم بطاقة القطار السماوي للخط العلوي' },
          c_anchor_span: { label: 'تثبيت المكابح وتأمين الرصيف' },
        },
      },
      foundry_vault: {
        title: 'قبو المسبك',
        body: 'تضيء الفوانيس الكهرمانية صفوف الآليين النائمين وأنابيب الرنين.',
        choices: {
          c_decode_guild: { label: 'ضبط الأنابيب وفق مخطط الآليين' },
          c_ride_express: { label: 'استخدام المصعد ببطاقة القطار السماوي' },
          c_rest_dock: { label: 'الخروج إلى رصيف الغسق' },
        },
      },
      end_great_chime: {
        title: 'تناغم النحاس',
        endingTitle: 'عودة الرنين الأعظم',
        endingSummary: 'يعيد مفتاح الترس تشغيل الجسور كلها مع نغمة ذهبية وتبدأ العربات بالحركة وسط الهتاف.',
        body: 'تدور التروس بانسجام وتتوهج الفوانيس على طول الكابلات.',
        choices: {},
      },
      end_cloud_express: {
        title: 'فوق خط الغيوم',
        endingTitle: 'رحلة القطار السحابي السريع',
        endingSummary: 'تفتح البطاقة المسار الأعلى فوق الغيوم الوردية نحو جزر المرصد العائمة.',
        body: 'تنزلق العربة مع نسيم الارتفاعات العالية بهدوء.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'الحديقة السماوية الخفية',
        endingTitle: 'استيقاظ نقابة الآليين',
        endingSummary: 'يكشف المخطط دفيئة زجاجية مخفية يرعاها بستانيون ميكانيكيون لطفاء.',
        body: 'تغرد طيور نحاسية بين أشجار الزيتون المعلقة.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'ميناء الشفق',
        endingTitle: 'رسو مسائي آمن',
        endingSummary: 'تُثبّت الجسور قبل الليل وتتحول الوقفة الهادئة إلى أمسية فوانيس طائرة.',
        body: 'يعلق الأهالي الأضواء الدافئة على السياج وسط موسيقى هادئة.',
        choices: {},
      },
    },
  },
  hi: {
    title: 'आकाश-पुल घड़ीसाज़ नगर',
    subtitle: 'बादलों के ऊपर लटके पीतल के पुल जहाँ मुख्य झंकार रुकने से हवाई ट्राम थम गई हैं।',
    genre: 'यांत्रिक कल्पना',
    readingTime: '4 मिनट',
    teaser: 'संध्या के समय केंद्रीय वेधशाला की घड़ी रुकते ही आकाश-पुल चरमराते हैं।',
    items: {
      gear_key: { name: 'गियर-हार्ट चाबी', clue: 'बादलों के छल्लों से खुदी अष्टकोणीय पीतल की चाबी।' },
      tram_pass: { name: 'आकाश-ट्राम टोकन', clue: 'ऊपरी एक्सप्रेस लाइन का तांबे का पास।' },
      blueprint: { name: 'स्वचालित नक्शा', clue: 'गुप्त गिल्ड के स्वरों वाला मुड़ा हुआ चर्मपत्र।' },
    },
    scenes: {
      start: {
        title: 'थमा हुआ क्षितिज',
        body: 'बादलों के समुद्र के ऊपर मुख्य घंटा शांत होते ही कांस्य पुल कांप उठते हैं और हवाई ट्राम बीच में रुक जाती हैं।',
        choices: {
          c_span: { label: 'झूलता गियर पुल पार करें', hint: 'विंच की जाँच करें' },
          c_loft: { label: 'दूत कक्ष में प्रवेश करें', hint: 'डाक खाने देखें' },
          c_arch: { label: 'पवन मेहराब देखें', hint: 'इंजीनियर का थैला खोलें' },
        },
      },
      gear_span: {
        title: 'झूलता गियर पुल',
        body: 'पीतल के दांत आपके जूतों के नीचे बजते हैं। विंच के पास गर्म गियर-हार्ट चाबी रखी मिलती है।',
        choices: {
          c_observatory: { label: 'पवन वेधशाला की ओर ऊपर चढ़ें' },
          c_vault: { label: 'ढलाई तहखाने में नीचे उतरें' },
        },
      },
      courier_loft: {
        title: 'दूत कक्ष',
        body: 'डाक नलिकाएँ हल्की आवाज़ कर रही हैं। हुक पर आकाश-ट्राम टोकन टंगा है।',
        choices: {
          c_arch_from_loft: { label: 'पवन मेहराब की ओर जाएँ' },
          c_vault_from_loft: { label: 'ढलाई तहखाने में उतरें' },
        },
      },
      wind_arch: {
        title: 'पवन मेहराब',
        body: 'पत्थर के मेहराबों से धुंध बहती है। चमड़े की नली में स्वचालित नक्शा मिलता है।',
        choices: {
          c_obs_from_arch: { label: 'वेधशाला के गुंबद की ओर बढ़ें' },
          c_dock_early: { label: 'सूर्यास्त से पहले पश्चिमी घाट बाँधें' },
        },
      },
      observatory: {
        title: 'पवन वेधशाला',
        body: 'कांच के गुंबद के नीचे मुख्य तंत्र स्थिर खड़ा है और बाहर एक एक्सप्रेस ट्राम प्रतीक्षा कर रही है।',
        choices: {
          c_turn_key: { label: 'मुख्य तंत्र में गियर-हार्ट चाबी घुमाएँ' },
          c_board_tram: { label: 'ऊपरी एक्सप्रेस के लिए टोकन दिखाएँ' },
          c_anchor_span: { label: 'सुरक्षा ब्रेक लगाकर घाट की ओर जाएँ' },
        },
      },
      foundry_vault: {
        title: 'ढलाई तहखाना',
        body: 'अंबर लालटेन सोते हुए पीतल के स्वचालित यंत्रों और स्वर पाइपों को रोशन करती हैं।',
        choices: {
          c_decode_guild: { label: 'नक्शे से स्वर पाइपों को मिलाएँ' },
          c_ride_express: { label: 'टोकन से लिफ्ट लेकर एक्सप्रेस पकड़ें' },
          c_rest_dock: { label: 'सूर्यास्त घाट पर बाहर निकलें' },
        },
      },
      end_great_chime: {
        title: 'पीतल की लय',
        endingTitle: 'महाझंकार पुनः जीवित',
        endingSummary: 'सुनहरी ध्वनि के साथ सारे आकाश-पुल और ट्राम फिर से चलने लगते हैं।',
        body: 'तारों पर लालटेन जगमगाती हैं और यात्री खुशी से हाथ हिलाते हैं।',
        choices: {},
      },
      end_cloud_express: {
        title: 'बादलों के पार',
        endingTitle: 'मेघ-एक्सप्रेस की यात्रा',
        endingSummary: 'आपका टोकन सुनहरे बादलों के ऊपर तैरते द्वीपों की ऊँची यात्रा खोलता है।',
        body: 'पीतल की केबिन गुलाबी बादलों के सागर पर तैरती आगे बढ़ती है।',
        choices: {},
      },
      end_automaton_guild: {
        title: 'गुप्त आकाश-उद्यान',
        endingTitle: 'स्वचालित गिल्ड का जागरण',
        endingSummary: 'नक्शा पुल के नीचे छिपे कांच के बगीचे को खोलता है जहाँ यांत्रिक माली काम करते हैं।',
        body: 'लटके जैतून के पेड़ों के बीच घड़ीसाज़ पक्षी मधुर गीत गाते हैं।',
        choices: {},
      },
      end_sunset_dock: {
        title: 'संध्या बंदरगाह',
        endingTitle: 'सुरक्षित संध्या विश्राम',
        endingSummary: 'अँधेरे से पहले सभी पुल सुरक्षित बाँध दिए जाते हैं और कागज़ी लालटेन आसमान में तैरती हैं।',
        body: 'शांत हवा में नगरवासी संगीत और रोशनी साझा करते हैं।',
        choices: {},
      },
    },
  },
  ru: {
    title: 'Небесный город часовых мостов',
    subtitle: 'Подвесные латунные переходы над облаками, где замерший перезвон остановил трамваи.',
    genre: 'Механическое фэнтези',
    readingTime: '4 мин',
    teaser: 'На закате скрипят воздушные мосты, а главные часы обсерватории остановились.',
    items: {
      gear_key: { name: 'Ключ-сердце шестерни', clue: 'Восьмигранный латунный ключ с узором облаков.' },
      tram_pass: { name: 'Жетон небесного трамвая', clue: 'Медный пропуск на верхний экспресс.' },
      blueprint: { name: 'Чертёж автоматона', clue: 'Сложенный пергамент со схемой скрытой гильдии.' },
    },
    scenes: {
      start: {
        title: 'Замерший горизонт',
        body: 'Над морем облаков бронзовые мосты вздрагивают, когда умолкает Большой Перезвон и воздушные вагоны замирают на тросах.',
        choices: {
          c_span: { label: 'Перейти качающийся Мост шестерён', hint: 'Осмотреть лебёдку' },
          c_loft: { label: 'Заглянуть в чердак курьеров', hint: 'Проверить ячейки' },
          c_arch: { label: 'Осмотреть Арку ветров', hint: 'Открыть сумку инженера' },
        },
      },
      gear_span: {
        title: 'Мост шестерён',
        body: 'Латунные зубья щёлкают под ногами. У натяжной лебёдки лежит ещё тёплый Ключ-сердце шестерни.',
        choices: {
          c_observatory: { label: 'Подняться в Обсерваторию ветров' },
          c_vault: { label: 'Спуститься в Литейный свод' },
        },
      },
      courier_loft: {
        title: 'Чердак курьеров',
        body: 'Пневмопочта тихо гудит. На крюке диспетчера висит медный Жетон небесного трамвая.',
        choices: {
          c_arch_from_loft: { label: 'Пройти к Арке ветров' },
          c_vault_from_loft: { label: 'Спуститься в Литейный свод' },
        },
      },
      wind_arch: {
        title: 'Арка ветров',
        body: 'Туман вьётся сквозь каменные ребра. В кожаном тубусе спрятан Чертёж автоматона.',
        choices: {
          c_obs_from_arch: { label: 'Подняться по пандусу в Обсерваторию' },
          c_dock_early: { label: 'Закрепить западный причал на ночь' },
        },
      },
      observatory: {
        title: 'Обсерватория ветров',
        body: 'Под стеклянным куполом замер главный ход часов, а у балкона ждёт вагон экспресса.',
        choices: {
          c_turn_key: { label: 'Вставить Ключ-сердце в главный механизм' },
          c_board_tram: { label: 'Предъявить Жетон на верхнем экспрессе' },
          c_anchor_span: { label: 'Зафиксировать тормоза и уйти к причалу' },
        },
      },
      foundry_vault: {
        title: 'Литейный свод',
        body: 'Янтарные фонари освещают спящих латунных автоматонов и органные трубы.',
        choices: {
          c_decode_guild: { label: 'Настроить трубы по Чертежу автоматона' },
          c_ride_express: { label: 'Подняться на лифте с Жетоном трамвая' },
          c_rest_dock: { label: 'Выйти на закатный причал' },
        },
      },
      end_great_chime: {
        title: 'Гармония латуни',
        endingTitle: 'Большой Перезвон запущен',
        endingSummary: 'Золотой аккорд оживляет все подвесные мосты, и небесные трамваи снова скользят среди огней.',
        body: 'Шестерни вращаются слаженно, а пассажиры машут с проплывающих кабин.',
        choices: {},
      },
      end_cloud_express: {
        title: 'Над облаками',
        endingTitle: 'Рейс Облачного Экспресса',
        endingSummary: 'Жетон открывает верхнюю линию над розовыми тучами к парящим островам.',
        body: 'Латунная кабина легко скользит по тёплому высотному ветру.',
        choices: {},
      },
      end_automaton_guild: {
        title: 'Тайный небесный сад',
        endingTitle: 'Пробуждение гильдии',
        endingSummary: 'Чертёж открывает скрытую оранжерею под мостом, где трудятся механические садовники.',
        body: 'Заводные птицы звенят среди подвесных оливковых деревьев.',
        choices: {},
      },
      end_sunset_dock: {
        title: 'Закатная пристань',
        endingTitle: 'Спокойная стоянка',
        endingSummary: 'Все пролёты надёжно закреплены до темноты, и город зажигает бумажные фонарики.',
        body: 'На спокойном ветру звучит вечерняя музыка и мерцают тёплые огни.',
        choices: {},
      },
    },
  },
  zh: {
    title: '云桥齿轮之城',
    subtitle: '悬浮于云海之上的黄铜天桥，中央钟鸣停歇令空中电车悬停暮色中。',
    genre: '齿轮奇幻',
    readingTime: '4 分钟',
    teaser: '黄昏降临，中央风象天文台的大钟忽然停摆，天桥微微震颤。',
    items: {
      gear_key: { name: '齿轮之心钥匙', clue: '刻有云环纹路的八角黄铜发条钥匙。' },
      tram_pass: { name: '云轨通行牌', clue: '可乘坐高层云端快线的铜质令牌。' },
      blueprint: { name: '机关人偶蓝图', clue: '记录隐藏公会音管排列的折叠图纸。' },
    },
    scenes: {
      start: {
        title: '静止的天际线',
        body: '云海之上，宏伟钟声骤然止息，青铜吊桥轻颤，空中电车停在半空，暮色渐浓。',
        choices: {
          c_span: { label: '走过摇晃的齿轮悬桥', hint: '查看张紧绞盘' },
          c_loft: { label: '潜入信使阁楼', hint: '翻看调度格' },
          c_arch: { label: '探查风之拱门', hint: '检查工程师皮囊' },
        },
      },
      gear_span: {
        title: '齿轮悬桥',
        body: '脚下铜齿咬合作响。绞盘旁放着尚带余温的齿轮之心钥匙。',
        choices: {
          c_observatory: { label: '向上攀登至风象天文台' },
          c_vault: { label: '向下走入铸造地窖' },
        },
      },
      courier_loft: {
        title: '信使阁楼',
        body: '气动传信管嗡嗡轻响，调度挂钩上悬着一枚浮雕云轨通行牌。',
        choices: {
          c_arch_from_loft: { label: '沿着栈道前往风之拱门' },
          c_vault_from_loft: { label: '顺滑杆进入铸造地窖' },
        },
      },
      wind_arch: {
        title: '风之拱门',
        body: '云雾绕着石拱与风速仪流动，防水皮筒里卷着机关人偶蓝图。',
        choices: {
          c_obs_from_arch: { label: '沿螺旋坡道登上天文台' },
          c_dock_early: { label: '在入夜前系稳西侧泊位缆绳' },
        },
      },
      observatory: {
        title: '风象天文台',
        body: '玻璃星盘穹顶下，主擒纵轮静静停驻，阳台外停着一节高空快线车厢。',
        choices: {
          c_turn_key: { label: '将齿轮之心钥匙插入主轴上弦' },
          c_board_tram: { label: '凭云轨通行牌登上高层快线' },
          c_anchor_span: { label: '锁定安全闸并前往落日泊位' },
        },
      },
      foundry_vault: {
        title: '铸造地窖',
        body: '琥珀色提灯照亮沉睡的黄铜人偶阵列与静默的共鸣音管。',
        choices: {
          c_decode_guild: { label: '依机关人偶蓝图校准音管' },
          c_ride_express: { label: '持云轨通行牌乘专用升降梯' },
          c_rest_dock: { label: '走出地窖前往落日码头' },
        },
      },
      end_great_chime: {
        title: '黄铜交响',
        endingTitle: '大钟鸣重响全城',
        endingSummary: '金亮钟声传遍云桥，所有天桥与空中电车在欢呼与灯火中恢复运转。',
        body: '大小齿轮顺滑咬合，车厢顺着缆线平稳滑向万家灯火。',
        choices: {},
      },
      end_cloud_express: {
        title: '云端之上',
        endingTitle: '云轨快线远航',
        endingSummary: '通行牌开启最高航线，载你掠过晚霞云海驶向浮空天文群岛。',
        body: '高空暖风鼓动风帆，黄铜车厢划过玫瑰色的云浪。',
        choices: {},
      },
      end_automaton_guild: {
        title: '秘境空中花园',
        endingTitle: '机关公会苏醒',
        endingSummary: '蓝图开启天桥下的秘密玻璃温室，由温和的发条园丁悉心照料。',
        body: '黄铜小鸟在悬空橄榄树与微光生态箱间清脆鸣唱。',
        choices: {},
      },
      end_sunset_dock: {
        title: '暮色泊港',
        endingTitle: '安稳落日之夜',
        endingSummary: '天黑前所有悬桥妥善系泊，城中挂起纸灯笼，化停摆为温柔夜宴。',
        body: '居民在微风与乐声中点亮暖灯，共享静谧云夜。',
        choices: {},
      },
    },
  },
  ja: {
    title: '雲橋と歯車の空中都市',
    subtitle: '雲海に浮かぶ真鍮の吊り橋。中央の鐘が止まり、空のトラムが夕暮れに立ち往生する。',
    genre: '歯車ファンタジー',
    readingTime: '4分',
    teaser: '夕暮れ時、中央観測所の時計が止まると同時に空中橋がきしみ始める。',
    items: {
      gear_key: { name: '歯車心の鍵', clue: '雲の輪が刻まれた八角形の真鍮ぜんまい鍵。' },
      tram_pass: { name: '空中トラム通行札', clue: '上層急行線に乗れる銅のパス。' },
      blueprint: { name: '自動人形の設計図', clue: '隠しギルドの音階を記した羊皮紙。' },
    },
    scenes: {
      start: {
        title: '静止した地平',
        body: '雲海の上で巨大な鐘が鳴りやみ、青銅の吊り橋が揺れて空中トラムが宙に止まった。',
        choices: {
          c_span: { label: '揺れる歯車橋を渡る', hint: '巻き上げ機を調べる' },
          c_loft: { label: '飛脚の屋根裏へ入る', hint: '仕分け棚を探す' },
          c_arch: { label: '風のアーチを調べる', hint: '技師の鞄を開ける' },
        },
      },
      gear_span: {
        title: '歯車橋',
        body: '足元で歯車が噛み合う。巻き上げ機のそばにまだ温かな歯車心の鍵が落ちていた。',
        choices: {
          c_observatory: { label: '風の観測所へ上る' },
          c_vault: { label: '鋳造の地下室へ降りる' },
        },
      },
      courier_loft: {
        title: '飛脚の屋根裏',
        body: '気送管が低く唸り、係員のフックに空中トラム通行札が掛かっている。',
        choices: {
          c_arch_from_loft: { label: '渡り廊下で風のアーチへ向かう' },
          c_vault_from_loft: { label: '鋳造の地下室へ降りる' },
        },
      },
      wind_arch: {
        title: '風のアーチ',
        body: '霧が風向計を抜けて流れる。革筒の中に自動人形の設計図が収まっていた。',
        choices: {
          c_obs_from_arch: { label: '螺旋スロープで観測所へ上る' },
          c_dock_early: { label: '日没前に西桟橋のロープを固定する' },
        },
      },
      observatory: {
        title: '風の観測所',
        body: 'ガラスの天球ドームの下で主歯車が止まり、バルコニーには急行ゴンドラが待機している。',
        choices: {
          c_turn_key: { label: '主機構に歯車心の鍵を差し込む' },
          c_board_tram: { label: '上層急行で通行札を提示する' },
          c_anchor_span: { label: '安全ブレーキを掛けて桟橋へ向かう' },
        },
      },
      foundry_vault: {
        title: '鋳造の地下室',
        body: '琥珀色のランタンが眠る真鍮オートマトンと共鳴管を照らし出す。',
        choices: {
          c_decode_guild: { label: '設計図どおりに共鳴管を合わせる' },
          c_ride_express: { label: '通行札で連絡リフトに乗る' },
          c_rest_dock: { label: '夕暮れの桟橋へ出る' },
        },
      },
      end_great_chime: {
        title: '真鍮の調和',
        endingTitle: '大鐘の音、再び',
        endingSummary: '黄金の響きとともに全都市の吊り橋が動き出し、トラムが灯りの中を滑り始めた。',
        body: '歯車が一斉に回り、乗客たちの歓声が雲の上に広がる。',
        choices: {},
      },
      end_cloud_express: {
        title: '雲の上へ',
        endingTitle: 'クラウド・エクスプレスの旅',
        endingSummary: '通行札で開いた最上路線が、茜色の雲海を越えて浮かぶ観測諸島へと運んでくれる。',
        body: '高高度の風を受けて真鍮の客車が滑らかに進む。',
        choices: {},
      },
      end_automaton_guild: {
        title: '秘密の空中庭園',
        endingTitle: '自動人形ギルドの目覚め',
        endingSummary: '設計図によって橋の下の隠された温室が開き、優しい時計仕掛けの庭師たちが目を覚ます。',
        body: '宙に浮かぶオリーブの枝で真鍮の小鳥がさえずる。',
        choices: {},
      },
      end_sunset_dock: {
        title: '黄昏の係留港',
        endingTitle: '穏やかな夕暮れの係留',
        endingSummary: 'すべての橋が安全に固定され、静かな夜は紙灯籠が舞う穏やかな祭りへと変わった。',
        body: '手すりに温かい灯りが並び、澄んだ夜風に音楽が流れる。',
        choices: {},
      },
    },
  },
};
