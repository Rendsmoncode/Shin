# Personnages (brouillon)

Liste de travail des personnages du gacha. Stats et aptitudes à définir ensemble.

## Critères de choix

- On choisit les dirigeants et les militaires aux **faits d'armes les plus choquants**.
- C'est un jeu de guerre : on ne juge pas la morale des personnages (Napoléon reste). On fait du cas par cas.
- On équilibre les origines (pas trop de personnages asiatiques).
- Pas de pharaons, et peu de personnages de l'Antiquité.
- ✅ On accepte les conquérants cruels de l'histoire ancienne et médiévale (Gengis Khan, Bai Qi, Tamerlan, Vlad III…) : leur légende est d'abord militaire. On exclut du gacha les auteurs de génocides de l'époque moderne (Hitler, etc.) : ils ne sont célèbres que pour leurs crimes, leurs victimes ont encore des descendants directs vivants, et ils ne valent rien comme stratèges. Ils restent dans le jeu en tyrans à abattre (voir `LORE.md`).
- Chaque personnage aura son **lore** (son histoire et ses exploits), affiché pendant les parties pour que les joueurs comprennent à quel point c'est de la folie.

## Surnoms

- Chaque personnage a un surnom, qui peut être long (comme « le soldat le plus fort de l'humanité »). On peut inventer un surnom, à condition que le lore explique les vrais faits qui l'inspirent.

## Animations d'obtention

- ✅ Une animation d'obtention pour chacun des 7 Grands Généraux Sous les Cieux et des 2 généraux cachés.
- ✅ Une animation d'obtention aussi pour les guerriers mystiques.
- ✅ Chaque attaque spéciale aura sa propre animation (Ayoub, 22/12) : voir « Vidéos d'attaque spéciale » plus bas.
- ✅ **Carte d'attaque spéciale** (Ayoub, 28/11) : à chaque attaque spéciale, une image façon carte apparaît à l'écran (le personnage en pleine attaque), avec le nom de l'attaque dans une **bande** en travers, comme dans Dokkan Battle. **Toutes** les attaques spéciales en ont une. Chaque personnage attaque avec **un pouvoir** (lumière, feu noir, vampire…) tiré de son histoire ou de sa légende. Détail plus bas : « Cartes d'attaque spéciale ».
- 💡 Voix du narrateur (à décider après l'écriture du lore) : une voix de synthèse sous licence (ElevenLabs), dans l'esprit d'un narrateur épique. Pas d'imitation de la voix d'un vrai comédien sans son accord.

## Identité visuelle des personnages

- ✅ **Approche réinterprétée façon manga** (comme *Kingdom*, *Fate/Grand Order*, *Record of Ragnarok*) : on garde l'époque et les éléments historiques reconnaissables, mais on exagère pour donner du charisme à chacun. Les personnages historiques doivent tenir à côté d'Ouki, Guts ou Garp.
- ✅ **Un détail signature par personnage**, reconnaissable au premier coup d'œil (ex. : l'étendard à queues de cheval de Gengis Khan, le bicorne de Napoléon).
- Les fiches visuelles (époque, armure, arme, couleurs, détail signature, références) sont à faire personnage par personnage (tâche 223).

## La fiche d'un personnage (validée le 12/11)

Les fiches remplies sont dans le jeu (onglet **Fiches**), fichier de référence `prototype/fiches/fiches.json` (voir `FICHES.md`).

**Contenu d'une fiche** : nom, surnom, catégorie (général, soldat d'élite, soignant, espion, architecte, ingénieur, économiste, explorateur, guerrier mystique), rareté, stats (ATK, DEF, END, INT, VIT, Aura ; + soin pour les soignants), effets, formations et stratégies spéciales maîtrisées, liens.

**Présentation de la fiche** (12/11) :
- ✅ **Disposition** : celle de la première maquette (portrait en haut à gauche à côté de l'identité, puis stats, leader, passifs, attaques spéciales, formations et stratégies, liens). Le portrait doit rester **bien visible** : on soigne les visuels, il faut qu'on les voie.
- ✅ **L'histoire du personnage est longue** : elle ne tient pas sur la fiche. Un **logo** (par exemple un parchemin 📜) ouvre une page à part avec toute sa vie.

**Nombre d'effets selon la rareté** (chaque personnage a au moins un effet) :

| Rareté | Aptitudes passives | En plus pour un général | En plus |
|---|---|---|---|
| Commun | 1 | aptitude de leader (faible) | — |
| Rare | 1 | aptitude de leader (pas d'attaque spéciale, Ayoub 30/11) | — |
| Épique | 2 | aptitude de leader (pas d'attaque spéciale, Ayoub 30/11) | 1 formation ou stratégie spéciale |
| Légendaire | 2 | aptitude de leader + attaque spéciale (un type) | 2 formations ou stratégies spéciales |
| Sous les Cieux | 3 | attaque spéciale des **deux** types (coup de grâce et effet) | 2 ou plus |
| Guerrier mystique | 2 | — | attaque spéciale très puissante (capable de battre une armée seul) |

**Les types d'effets** (catalogue de départ, peu d'éléments) :
- **Bonus de stat** : +% ou +valeur à ATK, DEF, END, INT, VIT ou Aura ;
- **Bonus conditionnel** : seulement sur un terrain, dans une formation, contre un type de troupe, en infériorité numérique, quand l'armée a perdu beaucoup d'hommes… ;
- **Pertes réduites** ou **soins** (blessés remis sur pied) ;
- **Vision, vitesse, discrétion** ;
- **Jauge d'Aura plus rapide**, **stratégies renforcées** ou recharge plus courte ;
- **Règle spéciale** : sortir du quartier général (Kanki, Souvorov), ne pas pouvoir être étourdi, etc. ;
- **Hors bataille** : économie, recrutement, construction (pour les économistes, architectes…).

**Place dans les calculs** (voir REGLES.md, 6 bis) :
- l'**aptitude de leader** et les **aptitudes passives** qui renforcent les troupes vont dans la catégorie **Commandement** ;
- les **attaques spéciales**, objets, sauveurs et trésors vont dans **Effets** ;
- les bonus de terrain ou de formation vont dans **Situation**.

**Limites** :
- **pas de plafond** (12/11) : les bonnes combinaisons sont récompensées ; l'équilibre se règle par la valeur des pourcentages, ce qui permet de contrôler la méta ;
- **les effets identiques se cumulent** (12/11) : un joueur peut tout miser sur une spécialité (vitesse, défense…) en réunissant des personnages qui ont le même type d'effet ;
- l'aptitude de leader ne touche que les soldats placés en dessous dans la hiérarchie (règle déjà fixée) ;

## Raretés

- ✅ **Les rares** (Ayoub, 30/11) : ils tombent très souvent. Comme tous les personnages du gacha, ils peuvent être **homme clé** ou servir dans les **troupes**.
- ✅ **La classe** (simplifiée le 30/11) : 4 classes seulement : **Cavalier**, **Cavalier lourd**, **Archer**, **Soldat à pied** (dont les vagabonds comme Musashi). Elle correspond à ce qu'était le personnage : un cavalier parthe est forcément cavalier, un archer forcément archer.
- ✅ **Le profil des généraux** : **Guerrier** ou **Stratège**. Les grands conquérants (Gengis Khan, Subötaï, Attila, Tamerlan, Jebe…), tous les Japonais (samouraïs), Žižka, Erwin et Livaï sont guerriers ; Napoléon est stratège. Un stratège ne peut pas être une troupe.
- ✅ **Qui peut être une troupe** (Ayoub, 30/11) :
  - **Un général non guerrier** (profil Stratège) ne peut **jamais** être une troupe : il est seulement **dirigeant** (grand général, général ou chef d'unité).
  - **Les 7 Sous les Cieux, Khalid et Žižka** sont un cas spécial : ils peuvent aussi servir de **troupe**, et ils ont alors la puissance d'un **guerrier mystique**.
  - **Les généraux guerriers** (profil Guerrier) peuvent être une troupe ; pour les légendaires, leurs stats sont à peine inférieures à celles des guerriers mystiques.
  - Les **guerriers mystiques**, les **soldats d'élite** et les **rares** peuvent être une troupe.
- ✅ **Détacher une unité en pleine bataille** : on peut détacher un groupe pour en faire une unité ; **n'importe qui** peut être à sa tête. Les généraux non guerriers laissés au camp peuvent rejoindre ces unités pour les diriger.

- ✅ **30 généraux légendaires au maximum** (décision d'Ayoub, 30/11) : pour en monter un nouveau, il faut en descendre un.

Commun · Rare · Épique · Légendaire · **Sous les Cieux** (la plus haute).

## Généraux légendaires

- Garp (One Piece), « Le Héros » (aussi mentor de Koby) — Classe : Soldat à pied · Profil : Guerrier
- Kanki, « L'Obscurité de Qin » — Classe : Soldat à pied · Profil : Guerrier
- Shaka Zulu, « La Corne du Buffle » — Classe : Soldat à pied · Profil : Guerrier
- Subötaï, « Le Chien de guerre » — Classe : Cavalier · Profil : Guerrier
- Nader Shah, « Le Berger de la nation » — Classe : Cavalier · Profil : Guerrier
  - 🔒 Tyran du mode histoire (quartier 42, difficulté 8, à la place de Xerxès) : jouable seulement une fois vaincu dans l'histoire.
- Mehmed II, « Fatih, le Conquérant » — Classe : Soldat à pied · Profil : Stratège
- Toussaint Louverture, « Le Spartacus noir » — Classe : Soldat à pied · Profil : Guerrier
- Ri Boku, « Le Dernier Rempart de Zhao » — Classe : Cavalier · Profil : Stratège
- Ousen, « L'Homme le plus dangereux de Qin » — Classe : Soldat à pied · Profil : Stratège
- Richard Cœur de Lion, « Cœur de Lion » — Classe : Cavalier lourd · Profil : Guerrier
- Võ Nguyên Giáp, « Le Traumatisme » — Classe : Soldat à pied · Profil : Stratège
  - Lore : il a vaincu deux des cinq plus grandes puissances militaires de son temps (la France, puis les États-Unis). On parle encore du « syndrome du Vietnam » aux États-Unis et du « traumatisme de Diên Biên Phu » en France.
- Sun Tzu, « Le Père de la guerre » — Classe : Archer · Profil : Stratège
- Alexandre Souvorov, « Le Soldat » — Classe : Soldat à pied · Profil : Guerrier
- Attila, « Le Fléau de Dieu » — Classe : Cavalier · Profil : Guerrier
  - Lore : roi des Huns (Vᵉ siècle), il fait trembler les deux empires romains, ravage les Balkans, rançonne Constantinople, envahit la Gaule puis l'Italie ; en 452, le pape vient en personne le supplier d'épargner Rome. Arrêté aux Champs Catalauniques (451). Aussi tyran dans le lore (il ouvre le jeu) : recrutable une fois vaincu, comme Lü Bu.
- Yi Sun-sin (Corée, XVIᵉ siècle), « L'Amiral invaincu » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : face à l'invasion japonaise (1592-1598), il remporte toutes ses batailles navales, dont Myeongnyang (1597) avec 13 navires contre plus de 130. Il meurt à sa dernière bataille, en demandant qu'on cache sa mort pour ne pas briser le moral de ses hommes. Détail signature : les « bateaux-tortues » cuirassés.

- Oda Nobunaga (Japon, XVIᵉ siècle), « Le Roi démon du sixième ciel » (titre qu'il se donnait lui-même) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : à Okehazama (1560), avec 2 000 à 3 000 hommes, il attaque 25 000 ennemis sous l'orage et tue leur chef. À Nagashino (1575), ses arquebusiers tirent par rangs successifs et écrasent la cavalerie Takeda. Il unifie la moitié du Japon ; trahi par un de ses généraux, il se donne la mort dans le temple en flammes de Honnō-ji (1582).

- Le roi Arthur (légende bretonne, Vᵉ-VIᵉ siècle), « Le Roi d'hier et de demain » (*Rex quondam, rexque futurus*, l'épitaphe que lui donne Thomas Malory) — Classe : Cavalier lourd · Profil : Guerrier
  - Lore : existence incertaine (peut-être un chef de guerre breton contre les Saxons). La plus ancienne source, l'*Historia Brittonum* (vers 830), lui attribue douze victoires et affirme qu'au mont Badon il tua à lui seul 960 ennemis en une seule charge. Puis la légende : l'épée tirée du rocher, Excalibur, la Table ronde, Merlin. Détail signature : Excalibur. Liens possibles : Roland (autre héros de chanson de geste), Charlemagne.

- Bai Qi (Haku Ki, Chine, IIIᵉ siècle av. J.-C.), « Le Boucher d'hommes » (人屠, son vrai surnom) — Classe : Archer · Profil : Guerrier
  - Lore : général de Qin, jamais vaincu en plus de 70 batailles ; il aurait anéanti plus d'un million de soldats ennemis. À Changping (260 av. J.-C.), il fait enterrer vivants les prisonniers de Zhao. Aussi personnage du manga *Kingdom* (l'un des Six Grands Généraux de Qin). Lien : Ouki, Ri Boku, Ousen, Kanki.
  - 🔒 Tyran du mode histoire : jouable seulement une fois vaincu dans l'histoire (comme Attila et Lü Bu).
- Tamerlan (Asie centrale, XIVᵉ siècle), « Le Boiteux de fer » (Timur veut dire « fer », Lang « le boiteux ») — Classe : Cavalier · Profil : Guerrier
  - Lore : boiteux d'une jambe et paralysé d'un bras, il ne perd jamais une bataille en 35 ans. Il écrase la Horde d'or, prend Delhi et Bagdad, et capture le sultan ottoman Bayezid à Ankara (1402). Célèbre aussi pour ses pyramides de crânes. Meurt en marchant sur la Chine.
  - 🔒 Tyran du mode histoire : jouable seulement une fois vaincu dans l'histoire (comme Attila et Lü Bu).

- Cao Cao (Chine, IIᵉ-IIIᵉ siècle), « Celui qui trahit le monde » — Classe : Cavalier lourd · Profil : Guerrier
  - Surnom : tiré de sa phrase célèbre « Je préfère trahir le monde plutôt que le monde me trahisse ».
  - ✅ Animation d'obtention : raconter l'expression chinoise « Quand on parle de Cao Cao, Cao Cao arrive » (l'équivalent de « quand on parle du loup »), tant il était redouté.
  - Lore : seigneur de guerre des Trois Royaumes. À Guandu (200), il bat Yuan Shao, à la tête d'une armée bien plus nombreuse, en brûlant ses réserves de vivres, puis il unifie tout le nord de la Chine. Battu à la Falaise rouge (208). Aussi grand poète. Phrase célèbre (rapportée par une source tardive) : « Je préfère trahir le monde plutôt que le monde me trahisse. » Liens : Guan Yu (qu'il laisse partir), Lü Bu (qu'il fait exécuter), Xu Chu et Dian Wei (ses gardes du corps), Liu Bei (son rival).

- Cléopâtre (Égypte, Iᵉʳ siècle av. J.-C.), « La Reine des rois » (titre que lui donne Marc Antoine en 34 av. J.-C.) — Classe : Soldat à pied · Profil : Stratège
  - Exception à la règle « pas de pharaons », décidée par Ayoub.
  - Lore : dernière reine de l'Égypte des pharaons. Elle parle une dizaine de langues ; pour rencontrer César en secret, elle se fait porter dans son palais cachée dans un sac. Elle séduit les deux hommes les plus puissants de Rome, César puis Marc Antoine, pour sauver son royaume. Vaincue à Actium (31 av. J.-C.), elle se donne la mort plutôt que d'être exhibée à Rome (selon la légende, mordue par un serpent). Liens : César.

- Gwanggaeto le Grand (Damdeok, Corée, IVᵉ-Vᵉ siècle), « Celui qui a élargi le territoire » (sens de son nom de règne) — Classe : Cavalier lourd · Profil : Guerrier
  - Lore : roi de Goguryeo à 18 ans, mort à 39. En une vingtaine d'années, il fait de Goguryeo le plus grand empire de l'histoire coréenne (Mandchourie, victoires sur Baekje, les Yan et les Khitans) ; en 400, il envoie 50 000 hommes chasser les envahisseurs venus du Japon. Ses exploits sont gravés sur une stèle de plus de 6 m, toujours debout. Force signature : la cavalerie lourde cuirassée. Lien : Yi Sun-sin, Cheok Jun-gyeong (Corée).

- Cyrus le Grand (Perse, VIᵉ siècle av. J.-C.), « Le Roi des quatre coins du monde » (son vrai titre) — Classe : Archer · Profil : Stratège
  - Lore : il fonde l'empire perse, le premier grand empire du monde, de l'Asie centrale à la Méditerranée. Il prend Babylone et libère les peuples déportés, dont les Juifs.
- Soliman le Magnifique (Empire ottoman, XVIᵉ siècle), « Le Magnifique » (« Le Législateur » pour les Turcs) — Classe : Soldat à pied · Profil : Stratège
  - Lore : l'empire ottoman à son sommet : il prend Belgrade, Rhodes, écrase la Hongrie à Mohács (1526) et assiège Vienne. Lien : Barberousse (son amiral).
- Frédéric le Grand (Prusse, XVIIIᵉ siècle), « Le Vieux Fritz » — Classe : Soldat à pied · Profil : Stratège
  - Lore : pendant la guerre de Sept Ans, il tient tête seul à l'Autriche, la France et la Russie réunies. À Leuthen (1757), il bat une armée deux fois plus nombreuse. Napoléon s'est recueilli sur sa tombe.
- Arminius (Germanie, Iᵉʳ siècle), « Le Libérateur de la Germanie » (mots de l'historien romain Tacite) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : officier formé par Rome, il trahit Rome : en l'an 9, il attire trois légions dans la forêt de Teutobourg et les anéantit (environ 15 000 soldats). Auguste aurait crié : « Varus, rends-moi mes légions ! »
- Jean III Sobieski (Pologne, XVIIᵉ siècle), « Le Lion de Léchistan » (surnom donné par les Ottomans) — Classe : Cavalier lourd · Profil : Guerrier
  - Lore : en 1683, il sauve Vienne assiégée par les Ottomans en lançant la plus grande charge de cavalerie de l'histoire, celle des hussards ailés.
- Alp Arslan (Turcs seldjoukides, XIᵉ siècle), « Le Lion héroïque » (sens de son nom) — Classe : Cavalier · Profil : Guerrier
  - Lore : à Manzikert (1071), il écrase l'armée byzantine et capture l'empereur Romain IV en personne, puis le relâche. Cette victoire ouvre l'Anatolie aux Turcs.
- Tokugawa Ieyasu (Japon, XVIᵉ-XVIIᵉ siècle), « Le Vieux Tanuki » (son vrai surnom, pour sa ruse) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : otage enfant, battu par Takeda Shingen (il se fait peindre terrorisé pour ne pas oublier la leçon), il attend son heure trente ans, gagne Sekigahara (1600), devient shogun et fonde 265 ans de paix. Liens : Oda Nobunaga, Takeda Shingen, Sanada Yukimura (rival).

- Renpa (Lian Po, royaume de Zhao, IIIᵉ siècle av. J.-C.), « Le Grand Ciel de Zhao » (l'un des « Trois Grands Cieux de Zhao » dans *Kingdom*) — Classe : Cavalier lourd · Profil : Guerrier
  - Lore : l'un des quatre grands généraux de la fin des Royaumes combattants, avec Bai Qi, Wang Jian (Ousen) et Li Mu (Ri Boku). Jaloux du ministre Lin Xiangru, il se présente chez lui torse nu, des ronces sur le dos, pour demander pardon : « porter les ronces » est devenu une expression chinoise. À plus de 80 ans, il dévore un énorme repas en armure pour prouver sa vigueur, mais l'envoyé du roi, acheté, rapporte qu'il « est allé trois fois aux toilettes ». Dans *Kingdom*, grand rival d'Ouki. Liens : Ouki, Bai Qi, Ousen, Ri Boku.
  - ✅ Attaque spéciale : « **Les Ronces du remords** », sur le thème des ronces portées sur son dos (effet à définir ; 💡 piste : ses troupes renvoient une partie des dégâts reçus, comme des épines).

## Généraux épiques

- Zhang Fei (Chine, IIᵉ-IIIᵉ siècle), « Le Rempart de Changban » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : frère juré de Liu Bei et Guan Yu (le serment du Jardin des pêchers). À Changban (208), seul sur un pont avec une vingtaine de cavaliers, il fait reculer l'armée de Cao Cao par son seul cri. Liens : Guan Yu, Liu Bei, Cao Cao.
- Liu Bei (Chine, IIᵉ-IIIᵉ siècle), « Le Seigneur de la vertu » — Classe : Cavalier · Profil : Stratège
  - Lore : vendeur de sandales devenu empereur du royaume de Shu ; il va trois fois chercher Zhuge Liang dans sa chaumière pour en faire son stratège. Liens : Guan Yu, Zhang Fei, Zhuge Liang, Cao Cao (rival).
- Marc Antoine (Rome, Iᵉʳ siècle av. J.-C.), « Le Bras droit de César » — Classe : Cavalier · Profil : Guerrier
  - Lore : officier de cavalerie de César, il venge son assassinat puis partage le monde romain avant de tout perdre avec Cléopâtre à Actium (31 av. J.-C.). Liens : César, Cléopâtre, Agrippa.
- Pompée (Rome, Iᵉʳ siècle av. J.-C.), « Le Grand » (*Magnus*, son vrai surnom) — Classe : Cavalier · Profil : Stratège
  - Lore : il nettoie la Méditerranée des pirates en trois mois et conquiert l'Orient, puis affronte César dans la guerre civile ; vaincu à Pharsale, il est assassiné en Égypte. Lien : César (rival).
- Huo Qubing (Chine, IIᵉ siècle av. J.-C.), « Le Champion des armées » (son titre de « marquis Champion ») — Classe : Cavalier · Profil : Guerrier
  - Lore : général à 17 ans, il poursuit les Xiongnu jusqu'au fond de la Mongolie et remporte victoire sur victoire ; mort à 23 ans.
- Eulji Mundeok (Corée, VIIᵉ siècle), « Le Vainqueur de Salsu » — Classe : Cavalier · Profil : Stratège
  - Lore : en 612, il attire une armée chinoise des Sui annoncée à plus de 300 000 hommes jusqu'à la rivière Salsu et l'anéantit : quelques milliers seulement rentrent.
- Maharana Pratap (Inde, XVIᵉ siècle), « Le Cavalier de Chetak » — Classe : Cavalier · Profil : Guerrier
  - Lore : il résiste toute sa vie à l'empire moghol d'Akbar ; à Haldighati (1576), son cheval Chetak, blessé, le sauve en franchissant un torrent avant de mourir. Lien : Akbar.
- Koxinga (Chine, XVIIᵉ siècle), « Le Seigneur au nom impérial » (son vrai surnom) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : fils d'un pirate, il chasse les Hollandais de Taïwan (1662) et y fonde son propre royaume.
- Mou Bu (*Kingdom*, royaume de Qin), « Le Plus Fort de Chine » (comme il se présente lui-même) — Classe : Cavalier lourd · Profil : Guerrier
  - Lore : général de Qin à la force brute, père de Mou Ten. Liens : Ouki, Kanki, Ousen.
- Rollon (Vikings, Xᵉ siècle), « Le Marcheur » (Göngu-Hrólfr : trop grand pour un cheval, selon la saga) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : chef viking qui assiège Paris et obtient du roi de France la terre qui deviendra la Normandie (911). Liens : Ragnar, Björn, Ivar.
- Ivar le Désossé (Vikings, IXᵉ siècle), « Le Désossé » (son vrai surnom) — Classe : Soldat à pied · Profil : Stratège
  - Lore : fils de Ragnar ; à la tête de la Grande Armée viking, il conquiert l'York et une grande partie de l'Angleterre pour venger son père. Liens : Ragnar, Björn, Rollon.
- Tipu Sultan (Inde, XVIIIᵉ siècle), « Le Tigre de Mysore » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : il bat plusieurs fois les Britanniques avec des roquettes à tube de fer, ancêtres des roquettes modernes. Il meurt l'épée à la main en défendant sa capitale (1799).
- Zhou Yu (Chine, IIᵉ-IIIᵉ siècle), « Le Maître de la Falaise rouge » — Classe : Archer · Profil : Stratège
  - Lore : il écrase la flotte de Cao Cao par le feu à la Falaise rouge (208). Frère d'armes de Sun Ce. Liens : Sun Ce, Cao Cao, Zhuge Liang.
- Sima Yi (Chine, IIIᵉ siècle), « Le Loup aux aguets » (la légende dit qu'il pouvait tourner la tête comme un loup) — Classe : Soldat à pied · Profil : Stratège
  - Lore : le grand rival de Zhuge Liang, qu'il use par la patience ; ses descendants fondent la dynastie Jin. Lien : Zhuge Liang.
- Sun Ce (Chine, IIᵉ siècle), « Le Petit Conquérant » (son vrai surnom) — Classe : Cavalier · Profil : Guerrier
  - Lore : fils de Sun Jian, il conquiert tout le sud-est de la Chine en quelques années, se bat au corps à corps avec Taishi Ci et meurt à 25 ans d'une flèche au visage. Liens : Zhou Yu, le sceau impérial.
- Date Masamune (Japon, XVIᵉ-XVIIᵉ siècle), « Le Dragon borgne » (son vrai surnom) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : borgne depuis l'enfance (la variole), il se taille un fief immense dans le nord du Japon. Détail signature : le casque au croissant de lune. Lien : Mogami Yoshiaki (son oncle).
- Shimazu Yoshihiro (Japon, XVIᵉ siècle), « Le Démon Shimazu » (son vrai surnom) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : à Sekigahara (1600), encerclé avec 1 500 hommes par 80 000 ennemis, il charge à travers l'armée ennemie plutôt que de fuir ; environ 80 survivent.
- William Wallace (Écosse, XIIIᵉ siècle), « Le Gardien de l'Écosse » (son vrai titre) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : il écrase les Anglais à Stirling Bridge (1297), est battu à Falkirk, trahi et exécuté à Londres (1305), sans avoir jamais juré fidélité au roi d'Angleterre. Inspire le film *Braveheart*.
- Boudicca (Bretagne romaine, Iᵉʳ siècle), « La Reine qui brûla Londres » — Classe : Cavalier · Profil : Guerrier
  - Lore : reine des Icènes, elle soulève les Bretons contre Rome et rase Londinium (Londres), Camulodunum et Verulamium avant d'être vaincue.
- Charles XII (Suède, XVIIIᵉ siècle), « Le Météore du Nord » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : roi à 15 ans, il bat le Danemark, la Pologne et la Russie (Narva, 1700, à un contre quatre) ; réfugié chez les Ottomans, il se barricade avec une quarantaine d'hommes contre des milliers de soldats.
- Étienne le Grand (Moldavie, XVᵉ siècle), « Le Rempart de Moldavie » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : à Vaslui (1475), avec environ 40 000 hommes, il écrase 120 000 Ottomans.
- Matthias Corvin (Hongrie, XVᵉ siècle), « Le Roi Corbeau » (le corbeau de son blason) — Classe : Cavalier · Profil : Guerrier
  - Lore : fils de Jean Hunyadi, il crée l'« Armée noire », l'une des premières armées professionnelles d'Europe, et prend Vienne (1485). Lien : Jean Hunyadi (son père).
- Youssef ibn Tachfine (Maroc, XIᵉ siècle), « Le Fondateur de Marrakech » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : fondateur de l'empire almoravide ; il écrase le roi de Castille à Zallaqa (1086).
- Cetshwayo (royaume zoulou, XIXᵉ siècle), « Le Vainqueur d'Isandlwana » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : son armée anéantit une colonne britannique à Isandlwana (1879), la pire défaite de l'armée britannique face à un peuple colonisé. Lien : Shaka Zulu.
- Qutuz (sultanat mamelouk, XIIIᵉ siècle), « Celui qui a arrêté les Mongols » — Classe : Cavalier · Profil : Guerrier
  - Lore : à Aïn Djalout (1260), avec Baybars, il bat pour la première fois une armée mongole en bataille rangée. Liens : Baybars, Hulagu.
- Ranjit Singh (Pendjab, XIXᵉ siècle), « Le Lion du Pendjab » (son vrai surnom) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : borgne, il unifie les Sikhs et fonde un empire que les Britanniques n'osent pas attaquer de son vivant.
- Sitting Bull (Lakotas, XIXᵉ siècle), « Le Taureau assis » (sens de son nom) — Classe : Cavalier · Profil : Guerrier
  - Lore : chef spirituel et guerrier, il rassemble les tribus qui écrasent Custer à Little Bighorn (1876). Lien : Crazy Horse.
- Hulagu (Mongols, XIIIᵉ siècle), « Le Destructeur de Bagdad » (✅ surnom provisoire) — Classe : Cavalier · Profil : Guerrier
  - Tyran du lore (difficulté 7). D'abord Légendaire selon sa difficulté (26/11), descendu en Épique par Ayoub (30/11) pour garder 30 légendaires au maximum.
- Ching Shih (Chine, XIXᵉ siècle), « La Reine des pirates » — Classe : Soldat à pied · Profil : Stratège
  - Lore : ancienne prostituée de Canton, elle prend la tête de la flotte de son mari pirate à sa mort et commande jusqu'à 70 000 pirates. Elle bat la marine chinoise, les Portugais et les Britanniques ; l'empire finit par lui offrir l'amnistie. Elle meurt libre et riche, à 69 ans.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré (pas de lien clair connu : à trouver).
- Barberousse (Hayreddin, Empire ottoman, XVIᵉ siècle), « Le Roi d'Alger » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : corsaire devenu amiral de toute la flotte de Soliman le Magnifique. Il terrorise la Méditerranée et écrase la flotte de la Sainte Ligue à Préveza (1538), malgré l'infériorité numérique.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré (pas d'équivalent direct ; clin d'œil possible à Ace et Sabo : comme Sabo reprend le fruit d'Ace, Hayreddin reprend le surnom et Alger de son grand frère Oruç, mort au combat).
- Henry Morgan (Pays de Galles et Caraïbes, XVIIᵉ siècle), « Le Pirate gouverneur » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : il pille Portobelo, Maracaibo puis Panama (1671) à la tête d'une véritable armée de pirates, avant d'être anobli et nommé gouverneur adjoint de la Jamaïque.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : le capitaine Morgan « Main de hache » (arc de Koby, lien avec Mathieu).
- Francis Drake (Angleterre, XVIᵉ siècle), « Le Dragon » (*El Draque*, son surnom chez les Espagnols) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : pirate pour les Espagnols, chevalier pour les Anglais. Il fait le tour du monde (1577-1580), pille les colonies espagnoles et participe à la défaite de l'Invincible Armada (1588).
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : X Drake.
- Che Guevara (Argentine et Cuba, XXᵉ siècle), « Guerrillero Heroico » (titre de sa photo la plus célèbre) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : médecin argentin devenu guérillero. Il débarque à Cuba avec Fidel Castro en 1956 (82 hommes, une vingtaine de survivants). À Santa Clara (1958), avec environ 300 guérilleros, il fait dérailler un train blindé au bulldozer et prend la ville face à des milliers de soldats : le dictateur Batista s'enfuit. Côté sombre : il fait exécuter des dizaines d'opposants à la prison de La Cabaña. Capturé et exécuté en Bolivie en 1967 ; son visage est devenu l'une des images les plus reproduites au monde.
- Jebe (Mongolie, XIIIᵉ siècle), « La Flèche » — Classe : Cavalier · Profil : Guerrier
  - Lore : archer ennemi qui blesse Gengis Khan d'une flèche (1201). Capturé, il avoue : « Si tu me tues, je ne serai qu'une tache de sang ; si tu m'épargnes, je te servirai. » Gengis l'épargne et le rebaptise Jebe, « la pointe de flèche ». L'un des « Quatre Chiens » : il conquiert les Kara-Khitaï et fait avec Subötaï le grand raid autour de la Caspienne (victoire de la Kalka, 1223). Liens : Gengis Khan, Subötaï, Jelme.
- Jelme (Mongolie, XIIᵉ-XIIIᵉ siècle), « Celui qui a sauvé le Khan » — Classe : Cavalier · Profil : Guerrier
  - Lore : grand frère de Subötaï, l'un des « Quatre Chiens ». Quand Gengis est blessé au cou, il aspire le sang de la plaie toute la nuit, puis se glisse nu dans le camp ennemi pour lui voler du lait caillé. La flèche venait sans doute de Jebe. Liens : Gengis Khan, Subötaï, Jebe.
- Kubilai Khan (Mongolie et Chine, XIIIᵉ siècle), « Le Khan des khans » — Classe : Cavalier · Profil : Stratège
  - Lore : petit-fils de Gengis Khan, il conquiert toute la Chine et fonde la dynastie Yuan ; c'est l'empereur que rencontre Marco Polo. Ses deux invasions du Japon (1274, 1281) sont détruites par des typhons, les « kamikaze » ; au Vietnam, il est battu par Trần Hưng Đạo. Liens : Gengis Khan, Trần Hưng Đạo.
- Abd el-Kader, « L'Émir » — Classe : Cavalier · Profil : Guerrier
- Simón Bolívar, « El Libertador » — Classe : Cavalier · Profil : Guerrier
- Shivaji, « Le Seigneur de l'ombre » (son vrai titre, *Chhatrapati*, veut dire « Seigneur de l'ombrelle ») — Classe : Cavalier · Profil : Guerrier
- Ménélik II, « Le Lion de Juda » — Classe : Soldat à pied · Profil : Stratège
- Minamoto no Yoshitsune (Japon, XIIᵉ siècle), « Le Cavalier de la falaise » — Classe : Cavalier · Profil : Guerrier
  - Lore : à Ichi-no-Tani (1184), il descend à cheval une falaise jugée infranchissable et prend l'ennemi à revers ; à Dan-no-ura (1185), il anéantit le clan Taira. Pourchassé par son propre frère, il se donne la mort pendant que Benkei meurt debout pour le protéger. Légende : il aurait survécu et serait devenu Gengis Khan. Lien : Benkei (son fidèle), Gengis Khan (la légende).
- Abd el-Krim (Maroc, XXᵉ siècle), « L'Émir du Rif » — Classe : Soldat à pied · Profil : Guerrier
  - Lore : en 1921, à la tête des tribus du Rif, il écrase l'armée espagnole à Anoual (plus de 8 000 soldats espagnols tués), l'un des pires désastres coloniaux de l'histoire. Ses méthodes de guérilla inspireront Mao et Hô Chi Minh. Il faut la France (maréchal Pétain) et l'Espagne réunies pour le vaincre en 1926.
- Tariq ibn Ziyad (VIIIᵉ siècle), « La Montagne de Tariq » (Gibraltar vient de *Djebel Tariq*) — Classe : Soldat à pied · Profil : Guerrier
  - Lore : en 711, avec environ 7 000 hommes, il traverse la mer et conquiert l'Espagne wisigothique. Légende : il aurait brûlé ses bateaux en disant « La mer est derrière vous, l'ennemi devant vous ».
- Vlad III, « L'Empaleur » (Țepeș, son vrai surnom) — Classe : Cavalier · Profil : Guerrier
  - Lore : prince de Valachie (XVᵉ siècle). En 1462, il attaque de nuit le camp de Mehmed II pour tenter de le tuer dans sa tente ; quand l'armée ottomane avance, elle découvre une « forêt d'empalés » de milliers de prisonniers, et Mehmed fait demi-tour. Il a inspiré Dracula. Lien : Mehmed II (rival).
  - 🔒 Tyran du mode histoire : jouable seulement une fois vaincu dans l'histoire (comme Attila et Lü Bu).

- Baudouin IV, « Le Roi lépreux » (vainqueur de Saladin à Montgisard) — Classe : Cavalier lourd · Profil : Guerrier
- Harald Hardrada, « Hardrada, l'Impitoyable » — Classe : Soldat à pied · Profil : Guerrier
- Rani Lakshmibai, « La Jeanne d'Arc indienne » — Classe : Cavalier · Profil : Guerrier
- Tecumseh, « L'Étoile filante » — Classe : Soldat à pied · Profil : Guerrier
- Crazy Horse, « Son cheval est fou » — Classe : Cavalier · Profil : Guerrier
- Takeda Shingen, « Le Tigre de Kai » — Classe : Cavalier lourd · Profil : Guerrier
- Clovis, « Le Premier Roi des Francs » — Classe : Soldat à pied · Profil : Guerrier
- Charles Martel, « Le Marteau » — Classe : Soldat à pied · Profil : Guerrier
- Charlemagne, « L'Empereur à la barbe fleurie » — Classe : Cavalier lourd · Profil : Guerrier
- Foch, « Le Généralissime » — Classe : Soldat à pied · Profil : Stratège
- Leclerc, « Le Libérateur de Paris » — Classe : Soldat à pied · Profil : Guerrier
- Spartacus, « Le Gladiateur » — Classe : Soldat à pied · Profil : Guerrier
- Scipion l'Africain, « L'Africain » — Classe : Soldat à pied · Profil : Guerrier
- Uesugi Kenshin, « Le Dragon d'Echigo » — Classe : Cavalier lourd · Profil : Guerrier
- La reine Nzinga, « Le Trône vivant » — Classe : Soldat à pied · Profil : Guerrier
- Koutouzov, « Le Vieux Renard du Nord » — Classe : Soldat à pied · Profil : Stratège
- José Mourinho, « The Special One » — Classe : Soldat à pied · Profil : Stratège
- Pep Guardiola, « Le Philosophe » — Classe : Soldat à pied · Profil : Stratège
- Luis Enrique, « Lucho » — Classe : Soldat à pied · Profil : Stratège
- Jean Hunyadi, « Le Chevalier blanc » — Classe : Cavalier lourd · Profil : Guerrier
- Baybars, « Le Père des conquêtes » — Classe : Cavalier · Profil : Guerrier
- Trần Hưng Đạo, « Le Saint Trần » — Classe : Soldat à pied · Profil : Guerrier
- Soundiata Keïta, « Le Lion du Mali » — Classe : Cavalier · Profil : Guerrier
- Erwin Smith (L'Attaque des Titans), « Le 13ᵉ Major du Bataillon d'exploration » — Classe : Soldat à pied · Profil : Guerrier
- Maximus (Gladiator), « L'Espagnol » — Classe : Soldat à pied · Profil : Guerrier
- Aragorn (Le Seigneur des Anneaux), « Grands-Pas » — Classe : Soldat à pied · Profil : Guerrier
- Mavis Vermillion (Fairy Tail), « La Stratège des Fées » — Classe : Soldat à pied · Profil : Stratège
- Lelouch (Code Geass), « Zero » — Classe : Soldat à pied · Profil : Stratège
- Knut le Grand, « Le Grand » — Classe : Soldat à pied · Profil : Guerrier
- Samori Touré, « L'Almamy » — Classe : Soldat à pied · Profil : Guerrier
- Skanderbeg, « L'Athlète du Christ » — Classe : Cavalier · Profil : Guerrier
- Zhuge Liang, « Le Dragon couché » — Classe : Archer · Profil : Stratège
- Shikamaru (Naruto), « Le 8ᵉ Hokage » — Classe : Soldat à pied · Profil : Stratège
- Dong Zhuo (Chine, IIᵉ siècle), « Le Tyran de Luoyang » (✅ surnom provisoire) — Classe : Cavalier · Profil : Guerrier
  - Tyran du lore (difficulté 4) : rareté Épique selon sa difficulté (26/11).
- Sylla (Rome, Iᵉʳ siècle av. J.-C.), « Felix, l'Heureux » (son vrai surnom) — Classe : Soldat à pied · Profil : Guerrier
  - Tyran du lore (difficulté 6) : rareté Épique selon sa difficulté (26/11).
- Basile II (Byzance, Xᵉ-XIᵉ siècle), « Le Tueur de Bulgares » (Bulgaroctone, son vrai surnom) — Classe : Cavalier lourd · Profil : Guerrier
  - Tyran du lore (difficulté 6) : rareté Épique selon sa difficulté (26/11).

## Généraux de départ (un par joueur)

- Le créateur du jeu : **Shin** (général lambda)
- Nicolas : **Guts** (Berserk), le mercenaire à l'épée géante qui se bat seul contre tout (remplace Gustave). Ici en général de départ, pas en guerrier mystique : il part d'en bas, sans pouvoirs.
- Mathieu : **Koby** (One Piece), l'élève formé par Garp qui part de tout en bas et devient un héros

### Évolution des généraux de départ

- ✅ Les trois généraux de départ **évoluent en rareté** au fil de la partie (exception à la règle « la rareté s'obtient, elle ne se gagne pas ») :
  - **Shin** : de paysan (commun) jusqu'à **Grand Général Sous les Cieux** ;
  - **Koby** : pareil, de commun jusqu'à **Sous les Cieux** ;
  - **Guts** : d'enfant (commun) jusqu'à **guerrier mystique**.
- ✅ **Guts et Kyoukai** (Kingdom) sont les seuls guerriers mystiques avec le trait Général (Ayoub, 26/11).
- ✅ **Monter de rareté** : deux conditions à remplir en même temps, chacune avec son seuil : le **niveau (XP)** du général et le **nombre de soldats de son armée**. Les deux montent en général ensemble, mais il faut atteindre les deux seuils pour passer à la rareté suivante. Valeurs des seuils à fixer à l'équilibrage.
- ✅ **Guts** : sa rareté finale est **guerrier mystique**, mais il a le **trait Général** : il peut commander une armée comme un général. (Remplace l'idée d'un choix en début de partie.)

### Mentors du tutoriel (un par joueur)

- Le créateur du jeu : **Ouki** (Kingdom), le mentor de Shin
- Mathieu : **Garp** (One Piece), le mentor de Koby. Il est aussi tirable au gacha (général légendaire).
- Nicolas : **le Chevalier squelette** (Berserk), qui sauve Guts pendant l'Éclipse et le guide ensuite par ses conseils. Mentor mystérieux. Il est aussi tirable au gacha (guerrier mystique). Griffith n'est pas son mentor (c'est son rival et frère d'armes) : il est retiré du gacha et devient l'un des grands méchants (voir `LORE.md`).
- ✅ Le mentor meurt à l'étape 6 du lore, tué en sauvant son élève face à la triade, et lui laisse son objet unique (voir `CHRONOLOGIE.md`).

- Non retenu : Adolphe Sax (personnage rare, bonus de musique militaire).

## Légendaires dédiés (gacha arrangé, à garder secret)

Certains joueurs doivent obtenir les légendaires qui leur correspondent. Le Game Master pourra forcer ces tirages.

- Nicolas : **Napoléon**
- Le créateur du jeu : **Khalid ibn al-Walid**, **Saladin**, **Ouki**
- ❓ Mathieu

## Exclus

- Thors (Vinland Saga) : légendaire ou rien, et il n'est pas retenu en guerrier mystique.


## Grands Généraux Sous les Cieux : les 7 de la légende

- Alexandre le Grand, « Le Grand » — Classe : Cavalier lourd · Profil : Guerrier
- Gengis Khan, « Le Souverain universel » — Classe : Cavalier · Profil : Guerrier
- Hannibal Barca, « L'Enfer aux portes de Rome » — Classe : Cavalier · Profil : Guerrier
  - Animation : la dernière phrase de sa présentation est « Les Romains hurlaient : Hannibal est aux portes !! », puis son surnom s'écrase sur l'écran.
- Napoléon, « Le Petit Caporal » — Classe : Soldat à pied · Profil : Stratège
  - ✅ Scène de Laffrey (7 mars 1815) à reprendre dans son animation d'obtention et/ou son attaque spéciale : un bataillon royaliste (700 à 800 hommes) l'attend avec l'ordre de tirer ; il avance seul, ouvre sa redingote : « S'il est parmi vous un soldat qui veuille tuer son Empereur, me voici ! ». Personne ne tire, le bataillon se rallie à lui ; 19 jours plus tard, il entre à Paris sans un coup de feu. Sources : Mémoires du maréchal Randon (officier du camp royaliste, présent), Henry Houssaye, *1815*.
  - ✅ Attaque spéciale (le nom sera choisi par Ayoub, comme pour toutes les attaques spéciales) : des unités ennemies refusent de tirer, voire passent de son côté (surtout troupes au moral bas). Sur la carte : prise d'un quartier sans combat si son prestige est assez haut. À équilibrer.
- Saladin, « Le Roi victorieux » — Classe : Cavalier · Profil : Guerrier
- Ouki, « L'Oiseau millénaire de Qin » — Classe : Cavalier lourd · Profil : Guerrier
- César, « Le Divin Jules » (provisoire, à remplacer si on trouve mieux) — Classe : Soldat à pied · Profil : Guerrier

## Les généraux cachés (hors catégorie)

Deux généraux invaincus, absents de la légende des 7. ✅ **Pas uniques, mais hyper rares** (Ayoub, 26/11) : on les obtient par leur chaîne de quêtes secrète ou, très rarement, dans un coffre (taux dans `REGLES.md`, section 8).

- **Khalid ibn al-Walid**, « L'Épée de Dieu » : l'invincible face aux deux plus grands empires de son époque. — Classe : Cavalier · Profil : Guerrier
- **Jan Žižka**, « Le Feu sans lumière » : l'aveugle à la tête de paysans, jamais vaincu. — Classe : Soldat à pied · Profil : Guerrier
- ✅ Mise en scène : **deux légendes parallèles**. On sait dès le début qu'il existe deux généraux cachés, chacun avec son surnom et sa propre chaîne de quêtes.
- ✅ Une animation spéciale se déclenche quand un joueur obtient l'un des deux.
- ✅ Phrase de l'animation de Žižka : « Celui qui vainc dans les ténèbres ».

## Guerriers mystiques

- Le Chevalier squelette (Berserk), « Le Roi sans tête » (aussi mentor de Guts) — Classe : Cavalier lourd
- Miyamoto Musashi, « Le Saint du sabre » — Classe : Soldat à pied
- Sasaki Kojirō, « L'Hirondelle » — Classe : Soldat à pied
- Vercingétorix, « Le Rempart de la Gaule » — Classe : Cavalier
- Kyoukai, « L'Ombre dansante du champ de bataille » — Classe : Soldat à pied
- Ragnar, « Lodbrok » — Classe : Soldat à pied
- Lü Bu, « Le Général volant » — Classe : Cavalier lourd
- Guan Yu, « Le Deuxième Démon » — Classe : Cavalier lourd
  - Surnom : clin d'œil à son surnom chinois « Second Seigneur Guan » (关二爷, deuxième des trois frères jurés avec Liu Bei et Zhang Fei), et à sa rivalité avec Lü Bu (dans le roman, les trois frères affrontent Lü Bu ensemble à la passe de Hulao ; il hérite ensuite de son cheval, Lièvre Rouge). Lien possible : bonus avec Liu Bei et Zhang Fei, rivalité avec Lü Bu.
  - Lore : général des Trois Royaumes (IIIᵉ siècle). À Baima, il fonce seul au milieu de l'armée ennemie, tue le général Yan Liang devant ses troupes et rapporte sa tête. Il aurait joué aux échecs sans broncher pendant qu'on lui grattait l'os du bras empoisonné. Divinisé après sa mort : il est encore aujourd'hui le dieu de la guerre et de la loyauté en Chine. Détail signature : longue barbe, visage rouge, hallebarde en lame de lune.
- Xiang Yu (Chine, IIIᵉ siècle av. J.-C.), « Le Roi-Hégémon » (西楚霸王, son vrai titre) — Classe : Cavalier lourd
  - Lore : il renverse la dynastie de Qin. À Julu (207 av. J.-C.), il fait couler ses bateaux et briser les marmites (« vaincre ou mourir », devenu une expression chinoise) et gagne neuf combats d'affilée à un contre dix. À Pengcheng (205 av. J.-C.), avec 30 000 cavaliers, il écrase une armée annoncée à 560 000 hommes. Encerclé à Gaixia (202 av. J.-C.), il entend « les chants du Chu des quatre côtés », fait ses adieux à sa compagne Yu (*Adieu ma concubine*), tue plusieurs centaines d'hommes à lui seul et se tranche la gorge au bord du fleuve, à 30 ans. Côté sombre : 200 000 prisonniers de Qin enterrés vivants. Liens : Lü Bu (rival pour le titre de plus fort guerrier de Chine), Qin Shi Huang (dont il détruit l'empire).
- Jeanne d'Arc, « La Pucelle d'Orléans » — Classe : Cavalier lourd
- Thorfinn, « Le Guerrier de la paix » — Classe : Soldat à pied
- Hou Ken, « Le Bushin » — Classe : Soldat à pied
- Livaï (L'Attaque des Titans), « Le soldat le plus fort de l'humanité » — Classe : Soldat à pied
- Benkei, « La Mort debout » — Classe : Soldat à pied
- Achille, « Achille aux pieds légers » — Classe : Soldat à pied
- Hercule (Héraclès, mythologie grecque), « Fils de la foudre » — Classe : Soldat à pied
  - Lore : le héros le plus fort de la mythologie grecque. Il étrangle des serpents au berceau, puis accomplit douze travaux impossibles : il tue le lion de Némée à mains nues (et porte sa peau en armure), l'hydre de Lerne aux têtes qui repoussent, nettoie les écuries d'Augias en détournant deux fleuves, ramène Cerbère des Enfers. Personnage de mythe (comme Achille), pas de dimension religieuse mise en avant. Détail signature : la peau de lion et la massue.
- Gilgamesh (roi d'Uruk, Mésopotamie, vers 2700 av. J.-C.), « Le Père de la fiction » (héros du plus vieux grand récit de l'humanité) — Classe : Soldat à pied
  - Lore : héros du plus vieux grand récit de l'humanité. Roi tyrannique et surpuissant, il se lie d'amitié avec l'homme sauvage Enkidu ; ensemble, ils tuent le géant Humbaba et le Taureau céleste. À la mort d'Enkidu, il part chercher l'immortalité au bout du monde, rencontre Utnapishtim, survivant du Déluge, obtient la plante de jeunesse… qu'un serpent lui vole. 💡 Piste de lore : sa tombe aurait été repérée à Uruk en 2003, et des rumeurs parlent d'une tentative de le ressusciter. Lien : Hercule, Achille (héros antiques).
- Sanada Yukimura (Japon, XVIᵉ-XVIIᵉ siècle), « Le Meilleur Guerrier du Japon » (日本一の兵, surnom donné par ses ennemis) — Classe : Cavalier lourd
  - Lore : au siège d'Osaka (1615), il charge le quartier général de Tokugawa Ieyasu et le force à fuir, puis meurt épuisé le jour même. Détail signature : l'armure rouge. Lien : Tokugawa Ieyasu (rival).
- Yamato Takeru (Japon, légende), « Le Brave du Yamato » (son vrai nom, donné par l'ennemi qu'il tue) — Classe : Soldat à pied
  - Lore : prince légendaire ; déguisé en femme, il tue les frères Kumaso ; encerclé dans une plaine en feu, il fauche l'herbe avec l'épée Kusanagi, l'un des trois trésors sacrés du Japon. Son âme s'envole en oiseau blanc. Lien : Yamato (*One Piece*, clin d'œil).
- Cristiano Ronaldo, « El Bicho » — Classe : Soldat à pied
- Lionel Messi, « La Pulga » — Classe : Soldat à pied
- Muhammad Ali, « The Greatest » — Classe : Soldat à pied
- Bruce Lee, « Le Petit Dragon » — Classe : Soldat à pied

## Soldats d'élite

Raretés : rare et épique (environ 30 épiques). Les guerriers mystiques sont au-dessus, au niveau légendaire.

### Épiques

- Thorkell, « Le Grand » — Classe : Soldat à pied
- Ulysse, « Le Rusé » — Classe : Archer
- Bayard, « Le Chevalier sans peur et sans reproche » — Classe : Cavalier lourd
- D'Artagnan — Classe : Soldat à pied
- Cyrano de Bergerac — Classe : Soldat à pied
- Cambronne, « Le Mot de Cambronne » — Classe : Soldat à pied
- Surcouf, « Le Roi des corsaires » — Classe : Soldat à pied
- Georges Guynemer, « L'As des as » — Classe : Soldat à pied
- Guillaume le Maréchal, « Le Meilleur Chevalier du monde » — Classe : Cavalier lourd
- Cheok Jun-gyeong (척준경, Corée, dynastie Goryeo, XIIᵉ siècle), « L'Armée d'un seul homme » — Classe : Soldat à pied
  - Lore : pendant les guerres contre les Jurchens (vers 1107-1108), il charge presque seul dans les lignes ennemies, tue leurs chefs et dégage avec une poignée d'hommes des généraux coréens encerclés (faits rapportés par la chronique officielle de Goryeo). En Corée, il est devenu une légende de l'homme invincible.
- Léonidas — Classe : Soldat à pied
- Hector, « Le Dompteur de chevaux » — Classe : Soldat à pied
- Le Cid, « El Campeador » — Classe : Cavalier lourd
- Robin des Bois, « Le Prince des voleurs » — Classe : Archer
- Guillaume Tell — Classe : Archer
- Hua Mulan (Chine, légende, IVᵉ-VIᵉ siècle), « Ni vue ni connue » — Classe : Soldat à pied
  - Lore : personnage de légende (la *Ballade de Mulan*). Elle se fait passer pour un homme pour partir à la guerre à la place de son vieux père, se bat douze ans sans qu'aucun camarade ne découvre qu'elle est une femme, refuse tous les honneurs de l'empereur et rentre chez elle sur un chameau. 💡 Capacité possible : déguisement / infiltration (invisible dans le brouillard de guerre).
- Lagertha, « La Skjaldmö » — Classe : Soldat à pied
- Roland (France, VIIIᵉ siècle, légende), « Le Porteur de Durandal » — Classe : Cavalier lourd
  - Lore : neveu de Charlemagne ; à Roncevaux (778), il tient l'arrière-garde jusqu'à la mort et refuse de sonner du cor pour appeler à l'aide. Liens : Charlemagne, le roi Arthur.
- Zhao Yun (Chine, IIᵉ-IIIᵉ siècle), « Le Dragon de Changban » — Classe : Cavalier
  - Lore : à Changban (208), il traverse seul l'armée de Cao Cao, le fils de son seigneur dans les bras (récit embelli par le roman). Liens : Guan Yu, Zhang Fei, Cao Cao.
- Dian Wei (Chine, IIᵉ siècle), « Celui qui tint la porte » — Classe : Soldat à pied
  - Lore : garde du corps de Cao Cao ; à Wancheng (197), il tient seul une porte pour couvrir sa fuite et meurt debout. Liens : Cao Cao, Xu Chu, Benkei.
- Xu Chu (Chine, IIᵉ-IIIᵉ siècle), « Le Tigre fou » (son vrai surnom) — Classe : Soldat à pied
  - Lore : garde du corps de Cao Cao ; il le sauve en le protégeant des flèches avec une selle d'une main tout en ramant de l'autre. Liens : Cao Cao, Dian Wei.
- Saitō Hajime (Japon, XIXᵉ siècle), « Le Loup de Mibu » (surnom des Shinsengumi) — Classe : Soldat à pied
  - Lore : capitaine de la 3ᵉ unité des Shinsengumi, espion infiltré chez les traîtres, puis policier qui combat les derniers samouraïs. Lien : Okita Sōji.
- Leo Major (Canada, XXᵉ siècle), « Le Borgne de Zwolle » — Classe : Soldat à pied
  - Lore : borgne, il libère presque seul la ville de Zwolle (1945) en une nuit, en faisant croire aux Allemands à une attaque massive.
- Jack Churchill (Royaume-Uni, XXᵉ siècle), « Mad Jack » (son vrai surnom) — Classe : Archer
  - Lore : il part à la Seconde Guerre mondiale avec une épée écossaise, un arc et une cornemuse ; dernier tué connu à l'arc, il capture 42 Allemands à l'épée.
- Adrian Carton de Wiart (Royaume-Uni, XXᵉ siècle), « Le Soldat immortel » — Classe : Soldat à pied
  - Lore : il perd un œil et une main (il s'arrache lui-même les doigts), est blessé au moins huit fois, survit à deux accidents d'avion et tente de s'évader d'un camp à plus de 60 ans.
- William Kidd (Écosse, XVIIᵉ siècle), « Le Capitaine Kidd » — Classe : Soldat à pied
  - Lore : chasseur de pirates devenu pirate, pendu à Londres en 1701 ; son trésor caché n'a jamais été retrouvé.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : Eustass Kid.
- Olivier Levasseur, « La Buse » (France, XVIIIᵉ siècle) — Classe : Soldat à pied
  - Lore : pirate de l'océan Indien. Sur l'échafaud (1730), il aurait jeté un cryptogramme dans la foule en criant « Mon trésor à qui saura le comprendre ! ». On cherche encore ce trésor. 💡 Lien avec les trésors et l'archéologue.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré (pas de lien clair connu : à trouver).
- Anne Bonny (Irlande et Caraïbes, XVIIIᵉ siècle) — Classe : Soldat à pied
  - Lore : femme pirate de l'équipage de Calico Jack, réputée plus féroce que les hommes. Quand l'équipage, ivre, se rend sans combattre, elle et Mary Read se battent seules contre les soldats.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : Jewelry Bonney.
- Mary Read (Angleterre et Caraïbes, XVIIIᵉ siècle) — Classe : Soldat à pied
  - Lore : déguisée en homme dès l'enfance, soldat puis pirate ; compagne d'armes d'Anne Bonny. Lien : Anne Bonny, Hua Mulan (le déguisement).
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré (pas de lien clair connu : à trouver).
- Bartholomew Roberts, « Black Bart » (Pays de Galles, XVIIIᵉ siècle) — Classe : Soldat à pied
  - Lore : le pirate qui a capturé le plus de navires de l'âge d'or, plus de 400 en trois ans. Il ne buvait que du thé.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : Bartholomew Kuma.
- Jean Bart (France, XVIIᵉ siècle), « Le Corsaire de Louis XIV » — Classe : Soldat à pied
  - Lore : corsaire de Dunkerque, il prend des centaines de navires ennemis. Capturé par les Anglais, il s'évade à la rame jusqu'en France. Anobli par Louis XIV.
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : Jean Bart (équipage de Trafalgar Law).
- Björn Côtes-de-Fer, « Côtes-de-Fer » — Classe : Soldat à pied
- Manfred von Richthofen, « Le Baron rouge » — Classe : Soldat à pied
- Barbe Noire — Classe : Soldat à pied
  - 🎨 Illustration : glisser une référence au personnage de *One Piece* qu'il a inspiré : Marshall D. Teach (Barbe Noire).
- Simo Häyhä, « La Mort blanche » — Classe : Soldat à pied
- Vassili Zaïtsev — Classe : Soldat à pied
- Audie Murphy — Classe : Soldat à pied
- Yasuke, « Le Samouraï noir » — Classe : Soldat à pied
- Lapu-Lapu — Classe : Soldat à pied
- Antar ibn Shaddad, « Le Chevalier noir d'Arabie » — Classe : Cavalier
- Tomoe Gozen — Classe : Cavalier
- Hiroo Onoda — Classe : Soldat à pied
- Mikasa Ackerman (L'Attaque des Titans) — Classe : Soldat à pied
- Jin Sakai (Ghost of Tsushima), « Le Fantôme » — Classe : Soldat à pied
- Sandor Clegane (Game of Thrones), « Le Limier » — Classe : Soldat à pied
- Zinédine Zidane, « Zizou » — Classe : Soldat à pied
- Mike Tyson, « Iron Mike » — Classe : Soldat à pied
- Khabib Nurmagomedov, « L'Aigle » — Classe : Soldat à pied
- Teddy Riner, « Big Ted » — Classe : Soldat à pied

### Rares

- Alvin York, « Le Sergent York » — Classe : Soldat à pied
- Roy Benavidez, « Le Béret vert aux 37 blessures » — Classe : Soldat à pied
- Lachhiman Gurung, « Le Gurkha à une main » — Classe : Soldat à pied
- Dipprasad Pun, « Le Gurkha du toit » — Classe : Soldat à pied
- Ishar Singh, « Les 21 de Saragarhi » — Classe : Soldat à pied
- Witold Pilecki, « Le Volontaire d'Auschwitz » — Classe : Soldat à pied
- Missak Manouchian, « L'Affiche rouge » — Classe : Soldat à pied
- Honda Tadakatsu, « Le Guerrier jamais blessé » — Classe : Cavalier lourd
- Tachibana Ginchiyo, « La Femme seigneur » — Classe : Soldat à pied
- Nakano Takeko, « La Naginata d'Aizu » — Classe : Soldat à pied
- Fūma Kotarō, « Le Démon du clan Fūma » — Classe : Soldat à pied
- Ishikawa Goemon, « L'Homme du chaudron » — Classe : Soldat à pied
- Taishi Ci, « Le Duelliste de Sun Ce » — Classe : Cavalier
- Gan Ning, « Le Pirate aux grelots » — Classe : Soldat à pied
- Pancho Villa, « Le Centaure du Nord » — Classe : Cavalier
- Emiliano Zapata, « Terre et liberté » — Classe : Cavalier
- François l'Olonnais, « Le Fléau des Espagnols » — Classe : Soldat à pied
- Grace O'Malley, « La Reine pirate d'Irlande » — Classe : Soldat à pied
- Calico Jack, « Le Drapeau aux sabres » — Classe : Soldat à pied
- Louis Mandrin, « Le Robin des Bois du Dauphiné » — Classe : Soldat à pied
- Cartouche, « Le Roi des voleurs de Paris » — Classe : Soldat à pied
- Billy the Kid, « Le Kid » — Classe : Soldat à pied
- Wyatt Earp, « Le Marshal d'OK Corral » — Classe : Soldat à pied
- Davy Crockett, « Le Roi de la frontière » — Classe : Soldat à pied
- Annie Oakley, « Petite Tireuse d'élite » — Classe : Soldat à pied
- Cochise, « Le Chef jamais pris » — Classe : Cavalier
- Milon de Crotone, « Le Lutteur au taureau » — Classe : Soldat à pied
- Le Chevalier de Saint-Georges, « Le Mozart noir » — Classe : Soldat à pied
- Théagène de Thasos, « L'Invaincu d'Olympie » — Classe : Soldat à pied
- Flamma, « Le Gladiateur qui refusa la liberté » — Classe : Soldat à pied
- Hussard ailé — Classe : Cavalier lourd
- Samouraï — Classe : Soldat à pied
- Mamelouk — Classe : Cavalier
- Cosaque — Classe : Cavalier
- Highlander écossais — Classe : Soldat à pied
- Zouave — Classe : Soldat à pied
- Tirailleur sénégalais — Classe : Soldat à pied
- Chasseur alpin — Classe : Soldat à pied
- Garde suisse — Classe : Soldat à pied
- Lansquenet — Classe : Soldat à pied
- Arbalétrier génois — Classe : Archer
- Archer mongol — Classe : Cavalier
- Chevalier teutonique — Classe : Cavalier lourd
- Immortel perse — Classe : Soldat à pied
- Moine-guerrier (sōhei) — Classe : Soldat à pied
- Phalangiste macédonien — Classe : Soldat à pied
- Cavalier parthe — Classe : Cavalier
- Archer anglais — Classe : Archer
- Conquistador — Classe : Soldat à pied
- Hoplite athénien — Classe : Soldat à pied
- Guerrier aztèque jaguar — Classe : Soldat à pied
- Varègue — Classe : Soldat à pied
- Chevalier hospitalier — Classe : Cavalier lourd
- Dragon (cavalier) — Classe : Cavalier
- Sapeur du génie — Classe : Soldat à pied
- Jean Lafitte (Louisiane, XIXᵉ siècle), « Le Gentilhomme pirate » ; 🎨 référence *One Piece* : Laffitte. — Classe : Soldat à pied
- Hoplite spartiate — Classe : Soldat à pied
- Légionnaire romain — Classe : Soldat à pied
- Berserker viking — Classe : Soldat à pied
- Chevalier templier — Classe : Cavalier lourd
- Archer gallois — Classe : Archer
- Ninja — Classe : Soldat à pied
- Janissaire — Classe : Soldat à pied
- Mousquetaire — Classe : Soldat à pied
- Grognard de la Garde — Classe : Soldat à pied
- Poilu — Classe : Soldat à pied
- Légionnaire d'Aubagne — Classe : Soldat à pied
- Marin-pompier de Marseille — Classe : Soldat à pied
- Videur de boîte de nuit — Classe : Soldat à pied
- Manager de McDo — Classe : Soldat à pied
- Livreur Uber Eats, « Ce vélo est motorisé diesel » — Classe : Cavalier
- Contrôleur de la RTM, « Titre de transport, s'il vous plaît » — Classe : Soldat à pied
- Supporter de l'OM, « On est encore guez cette année » — Classe : Soldat à pied
- Joueur de pétanque, « Moi je pointe » — Classe : Archer
- Mamie du marché, « Mets-moi 3 tomates, le sang » — Classe : Soldat à pied
- Prof de sport, « Bonjour, je m'appelle Yoan » — Classe : Soldat à pied
- Boulanger, « C'est toi le pain » — Classe : Soldat à pied
- Vigile de Carrefour, « Ne suit que les noirs » (critique du contrôle au faciès : c'est le vigile qui est ridicule) — Classe : Soldat à pied

## Les deux voies (✅ validé par Ayoub le 26/11)

✅ **Chaque général et chaque guerrier mystique appartient à l'une des deux voies** (voir `LORE.md`). Attribution selon leur histoire : « prêt à tout » pour ceux qui ont gagné par la terreur, les massacres, la trahison ou l'obsession de vaincre à n'importe quel prix ; « la vie des hommes » pour ceux qui ont protégé leur peuple ou leurs hommes, épargné l'ennemi ou refusé l'injustice. Shin, Koby et Guts suivent la voie choisie par leur joueur.

| | « Prêt à tout » (Kojirō, Muramasa) | « La vie des hommes » (Musashi, Masamune) |
|---|---|---|
| Sous les Cieux (5 / 2) | Alexandre le Grand, César, Gengis Khan, Hannibal Barca, Napoléon | Ouki, Saladin |
| Généraux cachés (0 / 2) |  | Khalid ibn al-Walid, Jan Žižka |
| Guerriers mystiques (7 / 11) | Achille, Cristiano Ronaldo, Hou Ken, Le Chevalier squelette, Lü Bu, Ragnar, Sasaki Kojirō | Benkei, Bruce Lee, Guan Yu, Jeanne d'Arc, Kyoukai, Lionel Messi, Livaï, Miyamoto Musashi, Muhammad Ali, Thorfinn, Vercingétorix |
| Généraux légendaires (14 / 7) | Attila, Bai Qi, Cao Cao, Hulagu, Kanki, Mehmed II, Nader Shah, Oda Nobunaga, Ousen, Richard Cœur de Lion, Shaka Zulu, Subötaï, Tamerlan, Võ Nguyên Giáp | Alexandre Souvorov, Garp, Le roi Arthur, Ri Boku, Sun Tzu, Toussaint Louverture, Yi Sun-sin |
| Généraux épiques (20 / 24) | Basile II, Baybars, Charlemagne, Clovis, Dong Zhuo, Erwin Smith, Foch, Harald Hardrada, José Mourinho, Knut le Grand, La reine Nzinga, Lelouch, Minamoto no Yoshitsune, Samori Touré, Scipion l'Africain, Simón Bolívar, Sylla, Takeda Shingen, Tariq ibn Ziyad, Vlad III | Abd el-Kader, Abd el-Krim, Aragorn, Baudouin IV, Charles Martel, Crazy Horse, Jean Hunyadi, Koutouzov, Leclerc, Luis Enrique, Mavis Vermillion, Maximus, Ménélik II, Pep Guardiola, Rani Lakshmibai, Shikamaru, Shivaji, Skanderbeg, Soundiata Keïta, Spartacus, Tecumseh, Trần Hưng Đạo, Uesugi Kenshin, Zhuge Liang |
| **Total** | **46** | **46** |

Quelques choix à expliquer : ✅ Khalid est dans « la vie des hommes » (choix d'Ayoub, pour équilibrer) ; Simón Bolívar (son décret de « guerre à mort ») ; Giáp (des pertes énormes acceptées pour vaincre) ; Erwin Smith (il sacrifie ses soldats pour l'objectif) ; Cristiano Ronaldo (l'obsession d'être le meilleur, comme Kojirō) ; Vercingétorix (il se rend pour sauver ses hommes à Alésia) ; Uesugi Kenshin (il envoie du sel à son ennemi Takeda Shingen) ; Ouki (« le général porte la vie de ses hommes »).

**Équilibre** : 47 contre 46, donc équilibré au total. Mais en haut de l'échelle, « prêt à tout » a plus de généraux (5 Sous les Cieux sur 7, 17 légendaires contre 10) et « la vie des hommes » plus de guerriers mystiques (11 contre 7). Pour équilibrer, les prochains généraux légendaires ajoutés devraient plutôt être de la voie « la vie des hommes ».

## Personnages de soutien : règles (Ayoub, 26/11)

- ✅ **Pas de fiction** dans les catégories de soutien, sauf exceptions choisies par Ayoub : **Leif Erikson** (personnage historique, pour son visuel de Vinland Saga), **Nico Robin** (explorateurs), **Tony Tony Chopper** (soignants), **Lloyd Frontera** (architectes).
- ✅ **Légendaires seulement pour ceux qui le méritent** (Ayoub, 26/11), sans quota par catégorie : Marie Curie, Léonard de Vinci, Nikola Tesla et Adam Smith. Tous les autres sont épiques (ou rares pour ceux du quotidien).

## Explorateurs

- Épiques : Zheng He, Ibn Battuta, Leif Erikson, Pythéas (le Marseillais), Marco Polo, Magellan, Amerigo Vespucci, Amundsen, Shackleton, Aboubakri II, Cousteau
- Avec la capacité Archéologue (épiques) : Champollion, Howard Carter, Nico Robin (One Piece)
- Non retenus : Christophe Colomb, Cortés, Pizarro (massacres et esclavage), Armin ; Indiana Jones, Lara Croft (fiction).
- ✅ Cortés et Pizarro restent des **tyrans du lore**, mais exclus du gacha pour la même raison (comme Staline et Hitler) : battus, ils donnent leur coffre de récompense sans chance d'avoir le tyran.
- ✅ Explorateur et Archéologue sont fusionnés : « Archéologue » est une capacité rare de certains explorateurs, qui permet de déterrer des trésors pendant les parties (soin, bonus temporaire, monstre allié).

## Soignants

- ✅ Légendaire : Marie Curie
- Épiques : Avicenne, Hua Tuo, Dominique-Jean Larrey, Ambroise Paré, Florence Nightingale, Mary Seacole, Rufaida al-Aslamia, Al-Zahrawi, Henri Dunant, Tony Tony Chopper (One Piece), Claude et Régis (les parents de Mathieu, podologues)
- Rares : Médecin de MSF, Pharmacien du coin (« Prenez un Doliprane »), Infirmière de l'hôpital d'Aubagne
- Non retenues : Mère Teresa ; Tsunade (fiction).

## Espions

- Épiques : Hattori Hanzō, Juan Pujol (« Garbo »), Fūma Kotarō, Joséphine Baker, Noor Inayat Khan, Virginia Hall, Harriet Tubman, Richard Sorge, Edward Snowden
- Rares : la concierge de l'immeuble, le papi à la fenêtre, le commère du PMU
- Non retenus (fiction) : Varys, Loid Forger, Itachi Uchiha, OSS 117, Solid Snake.

## Architectes

- Épiques : Imhotep, Vauban, Apollodore de Damas, Mimar Sinan, Vitruve, Brunelleschi, le baron Haussmann, Le Corbusier, Gaudí, Lloyd Frontera (The Greatest Estate Developer)
- Rares : le chef de chantier de la mairie, le client de Leroy Merlin
- Non retenus : Steve (Minecraft), Franky (One Piece), Bob le bricoleur (fiction) ; l'artisan qui dit « je passe lundi ».
- Léonard de Vinci, Archimède et Eiffel : gardés pour les ingénieurs.

## Ingénieurs

- ✅ Légendaires : Léonard de Vinci, Nikola Tesla
- Épiques : Archimède, Gustave Eiffel, Lu Ban, Al-Jazari, Héron d'Alexandrie, Su Song, Taqi al-Din, Hedy Lamarr
- Non retenus : Senku, MacGyver, Doc Brown, Géo Trouvetou (fiction) ; le tonton au scotch, le mécano, le vendeur de Darty (blagues pas drôles). Lloyd Frontera est passé architecte.

## Économistes

- ✅ Légendaire : Adam Smith (le père de l'économie moderne, comme Sun Tzu pour la guerre)
- Épiques : Mansa Moussa, Jacques Cœur, Colbert, Sully, Jakob Fugger, Ibn Khaldoun, John Maynard Keynes, Kautilya, Wang Anshi, Laurent de Médicis, Khadija, Muhammad Yunus, Warren Buffett
- Rares : le patron d'Ayoub

## Généraux rares

- ❌ Pas de généraux rares (décision du 12/11).


✅ Ajoutés le 30/11 (surnoms à revoir, lore à écrire) :

- Michel Ney, « Le Brave des braves » — Classe : Cavalier · Profil : Guerrier
- Joachim Murat, « Le Premier Cavalier d'Europe » — Classe : Cavalier · Profil : Guerrier
- Louis-Nicolas Davout, « Le Maréchal de fer » — Classe : Soldat à pied · Profil : Guerrier
- Jean Lannes, « Le Roland de l'armée » — Classe : Soldat à pied · Profil : Guerrier
- André Masséna, « L'Enfant chéri de la victoire » — Classe : Soldat à pied · Profil : Guerrier
- Jean-Baptiste Kléber, « Le Géant d'Égypte » — Classe : Soldat à pied · Profil : Guerrier
- Bertrand du Guesclin, « Le Dogue noir de Brocéliande » — Classe : Cavalier lourd · Profil : Guerrier
- Le Grand Condé, « Le Vainqueur de Rocroi » — Classe : Cavalier · Profil : Guerrier
- Turenne, « Le Maître de Napoléon » — Classe : Cavalier · Profil : Guerrier
- La Fayette, « Le Héros des deux mondes » — Classe : Soldat à pied · Profil : Guerrier
- Godefroy de Bouillon, « L'Avoué du Saint-Sépulcre » — Classe : Cavalier lourd · Profil : Guerrier
- Guillaume le Conquérant, « Le Bâtard » — Classe : Cavalier lourd · Profil : Guerrier
- Wellington, « Le Duc de fer » — Classe : Soldat à pied · Profil : Guerrier
- Jean-Jacques Dessalines, « L'Empereur d'Haïti » — Classe : Soldat à pied · Profil : Guerrier
- Geronimo, « Celui qui bâille » — Classe : Cavalier · Profil : Guerrier
- Gustave II Adolphe, « Le Lion du Nord » — Classe : Cavalier · Profil : Guerrier
- Pierre le Grand, « Le Tsar charpentier » — Classe : Soldat à pied · Profil : Guerrier
- George Washington, « Le Père de la nation » — Classe : Soldat à pied · Profil : Stratège
- Horatio Nelson, « Le Héros de Trafalgar » — Classe : Soldat à pied · Profil : Guerrier
- Giuseppe Garibaldi, « La Chemise rouge » — Classe : Soldat à pied · Profil : Guerrier
- Gueorgui Joukov, « Le Maréchal de la victoire » — Classe : Soldat à pied · Profil : Stratège
- Mustafa Kemal Atatürk, « Le Père des Turcs » — Classe : Soldat à pied · Profil : Guerrier
- José de San Martín, « Le Passeur des Andes » — Classe : Cavalier · Profil : Guerrier
- Pachacutec, « Celui qui renverse le monde » — Classe : Soldat à pied · Profil : Guerrier
- Bélisaire, « Le Dernier des Romains » — Classe : Cavalier lourd · Profil : Guerrier
- Han Xin, « Dos à la rivière » — Classe : Soldat à pied · Profil : Stratège
- Yue Fei, « Le Dos tatoué » — Classe : Soldat à pied · Profil : Guerrier
- Toyotomi Hideyoshi, « Le Singe » — Classe : Soldat à pied · Profil : Guerrier
- Akbar, « Le Grand » — Classe : Cavalier lourd · Profil : Guerrier
- Babur, « Le Tigre » — Classe : Soldat à pied · Profil : Guerrier
- George S. Patton, « Vieux Sang et Tripes » — Classe : Soldat à pied · Profil : Guerrier
- Ulysses S. Grant, « Reddition sans conditions » — Classe : Soldat à pied · Profil : Stratège
- Pyrrhus, « La Victoire à la Pyrrhus » — Classe : Soldat à pied · Profil : Guerrier
- Épaminondas, « Le Tombeur de Sparte » — Classe : Soldat à pied · Profil : Guerrier
- Brennus, « Malheur aux vaincus » — Classe : Soldat à pied · Profil : Guerrier
- Ambiorix, « Le Roi des Éburons » — Classe : Soldat à pied · Profil : Guerrier
- Tomyris, « La Reine qui a tué Cyrus » — Classe : Cavalier · Profil : Guerrier
- Zénobie, « La Reine de Palmyre » — Classe : Cavalier lourd · Profil : Guerrier
- Quang Trung, « L'Éclair du Têt » — Classe : Soldat à pied · Profil : Guerrier
- Tōgō Heihachirō, « Le Nelson de l'Orient » — Classe : Soldat à pied · Profil : Guerrier
- Kusunoki Masashige, « Le Samouraï loyal » — Classe : Soldat à pied · Profil : Guerrier
- Zhang Liao, « Celui qui fait taire les enfants » — Classe : Cavalier · Profil : Guerrier
- Ma Chao, « Le Splendide » — Classe : Cavalier · Profil : Guerrier
- Huang Zhong, « Le Vieux Général » — Classe : Archer · Profil : Guerrier
- Lê Lợi, « Le Roi à l'épée du lac » — Classe : Soldat à pied · Profil : Guerrier
- Tou (*Kingdom*), « Le Bras droit d'Ouki » — Classe : Cavalier lourd · Profil : Guerrier
- Yeon Gaesomun, « Le Seigneur aux cinq épées » — Classe : Soldat à pied · Profil : Guerrier
- Gang Gam-chan, « Le Vainqueur de Gwiju » — Classe : Cavalier · Profil : Stratège
- Miltiade, « Le Vainqueur de Marathon » — Classe : Soldat à pied · Profil : Stratège
- Massinissa, « Le Roi des Numides » — Classe : Cavalier · Profil : Guerrier
- Yaa Asantewaa, « La Reine-mère de guerre » — Classe : Soldat à pied · Profil : Stratège
- Cuauhtémoc, « L'Aigle qui tombe » — Classe : Soldat à pied · Profil : Guerrier
- Tupac Amaru II, « Le Dernier Inca rebelle » — Classe : Soldat à pied · Profil : Stratège
- Osman Iᵉʳ, « Le Fondateur » — Classe : Cavalier · Profil : Guerrier
- Agrippa, « Le Vainqueur d'Actium » — Classe : Soldat à pied · Profil : Stratège
- Marius, « Le Troisième Fondateur de Rome » — Classe : Soldat à pied · Profil : Guerrier
- Hamilcar Barca, « La Foudre » (sens de *Barca*) — Classe : Cavalier · Profil : Stratège
- Thémistocle, « Le Vainqueur de Salamine » — Classe : Soldat à pied · Profil : Stratège
- Lü Meng, « Celui qui a piégé Guan Yu » — Classe : Soldat à pied · Profil : Stratège
- Mou Ten (*Kingdom*), « Le Rival en génie de Shin » — Classe : Cavalier · Profil : Stratège
- Ou Hon (*Kingdom*), « Le Rival à la lance de Shin » — Classe : Cavalier lourd · Profil : Guerrier
## De côté (à ressortir si besoin)

- ✅ Les anciens « de côté » (Godefroy de Bouillon, Du Guesclin, le Grand Condé, Turenne, La Fayette, Davout, Guillaume le Conquérant, Wellington, Dessalines, Geronimo) sont entrés en généraux rares le 30/11.

## Vidéos d'attaque spéciale

✅ Décidé (Ayoub, 22/12). Remplace, pour les attaques spéciales, les règles du 28/11 « toutes les cartes restent en manga » et « pas de style d'art par époque ».

- **Style anime par défaut** (Ayoub, 23/12, après l'essai Kling de Lü Bu) : le rendu réaliste est écarté, même si la mise en scène était excellente.
- **Style libre selon le personnage** : l'objectif est que ce soit beau. Musashi est 100 % manga. D'autres peuvent s'ouvrir sur une référence à leur culture, puis basculer vers un autre style (réaliste, par exemple).
- **Durée** : 20 à 30 s, car ces attaques sont rares. 💡 (Claude) 8 à 10 s pour les légendaires, et un bouton pour passer l'animation.
- **Outil** : Kling 4.5. Écartés après essai : Happy Wan (lent, rendu trop « IA »), LTX-2 (image figée), Canva (rendu raté) et la 3D construite par Claude dans Blender (qualité insuffisante, trop long ; Ayoub, 22/12), Seedance 2.6 (belles images, mais animation ridicule ; Ayoub, 23/12), Muse Video 2.0 (mauvais sur le duel Musashi contre Kojirō ; Ayoub, 23/12).
- **Planches de personnages** (références pour les vidéos, faites avec Nano Banana 3 sur Higgsfield, 0,5 crédit l'image) : `docs/style/planches/musashi.png` et `kojiro.png`.
- 💡 **Méthode (Claude)** : un texte précis avec une seule action par plan, plus une image du personnage ; image de départ ou de fin seulement si besoin. Isekai (Higgsfield) à tester quand une scène existante convient.
- 💡 **Élément commun à toutes (Claude)** : la bande avec le nom de l'attaque.
- ✅ Shin reste privé, entre amis : il ne sortira jamais publiquement.

## Cartes d'attaque spéciale

✅ Décidé (Ayoub, 28/11) : une carte par attaque spéciale, nom de l'attaque dans une bande façon Dokkan Battle, styles variés. Les noms ci-dessous sont des **propositions de Claude** : c'est Ayoub qui choisit les noms. Chaque image est une génération payante (accord d'Ayoub pour chacune).

✅ **Principe (Ayoub, 28/11)** : pas de détail historique ni de style d'art par époque. Chaque personnage a **un pouvoir** (un élément ou un thème), comme s'il attaquait avec ce pouvoir. ✅ **Pose (Ayoub, 28/11)** : le personnage est **statique**, ou saisi sur un **coup net et défini** (l'épée déjà abattue ou sur le point de s'abattre), jamais en plein mouvement flou, et jamais simplement planté de face : il prend une vraie posture (assis, debout, de trois quarts, vu d’en bas) qui lui donne de la prestance. Pour une attaque qui n'est pas un coup (Bai Qi et la fosse), il est immobile et on doit **lire sa décision et son caractère** : prestance, supériorité, côté sombre. ✅ **Animation (Ayoub, 30/11)** : la carte devient une courte animation d'attaque spéciale. Le personnage est en couleur, et pendant l'attaque un effet fait tout passer en noir et blanc (encre manga). Pose de référence pour Hannibal : celle d'Escanor (Seven Deadly Sins) qui lève son soleil, vu d'en bas, l'adversaire minuscule au premier plan : il doit montrer sa supériorité absolue. Images générées en local avec ComfyUI (modèle Illustrious + LoRA). ✅ **Style (Ayoub, 28/11)** : le jeu est dans un style **anime/manga** : toutes les cartes restent en manga (seinen pour les personnages sombres), jamais en peinture ou autre style. Format **paysage 16:9** (plein écran PC). ✅ **Ambiance (Ayoub, 28/11)** : l'image doit respirer le personnage. Pour les personnages sombres : image sombre, beaucoup d'ombres, couleurs ternes, jamais claire ni « joyeuse ». Le personnage n'a pas besoin de remplir l'image : il peut être petit pour qu'on voie l'ampleur de ce qu'il a fait, le visage en partie dans l'ombre. Pas besoin de ciel. ✅ **Le personnage au centre est un vrai personnage, en couleur, dessiné en style manga seinen** (ressemblant à la vraie figure historique, pas une silhouette), en pleine action, entouré d'un grand effet coloré qui représente le pouvoir (inspiration : les dessins aux feutres « Blox Fruits » de JessV25Art envoyés par Ayoub : feu, foudre, gravité, glace…). On s'inspire de l'esprit, on ne copie pas ses dessins. La variété vient des pouvoirs et des couleurs.

| Personnage | Pouvoir | Couleurs |
|---|---|---|
| Vlad III | ✅ Le sang (pas Dracula : c'est Vlad III, l'homme). Des gens empalés autour de lui, obligatoire. On doit voir sa folie (seulement comme tyran adversaire du mode histoire : les épiques n'ont pas d'attaque spéciale) | rouge sang, noir |
| Jeanne d'Arc | ✅ Lumière, dans un style vitrail | blanc, or, couleurs de vitrail |
| Jan Žižka | ✅ Feu noir | noir, braises rouges |
| Bai Qi | ✅ La mort : immobile au bord de la fosse, on le voit décider d'enterrer 400 000 hommes vivants. Prestance, il se pense très au-dessus des autres, côté presque blasphématoire | noir, gris os, rouge sombre |
| Saladin | ✅ Le désert (Ayoub, 15/12) : un visuel impressionnant **en fond** (tempête de sable, dunes qui se soulèvent, soleil doré), ce n'est pas l'attaque elle-même : il se bat à l'épée | sable, or, ocre (proposition de Claude) |
| Musashi | 💡 Le Vide (le dernier de ses « cinq anneaux ») | noir, blanc |
| Sasaki Kojirō | 💡 Vent tranchant, hirondelles | bleu ciel, blanc |
| Alexandre le Grand | 💡 Foudre (fils de Zeus selon sa légende) | or, bleu électrique |
| Gengis Khan | ✅ (mise en scène, Ayoub, 22/12 : seul à cheval face à une armée, il frappe le sol une fois avec une énorme arme d'hast et le ciel se déchire) Le Ciel éternel se déchire : derrière lui, un Gengis Khan géant fait de nuages d'orage, grand comme le ciel, lève son sabre, et une cascade de cavaliers géants tombe du ciel sur la terre qui se fissure | or, bleu du Ciel éternel, éclairs |
| Hannibal | ✅ L'enfer : flammes infernales, Rome en feu au loin (les éléphants : à voir) | rouge, orange, noir |
| Napoléon | 💡 Le tonnerre des canons | orange, fumée |
| César | 💡 L'aigle d'or | or, pourpre |
| Ouki | 💡 L'oiseau millénaire (oiseau de lumière) | bleu, blanc |
| Khalid ibn al-Walid | 💡 L'épée de Dieu : lame de lumière | or |
| Achille | 💡 La rage | rouge |
| Guan Yu | 💡 Dragon vert | vert jade |
| Lü Bu | ✅ Exception : juste une aura autour de lui, rien ne peut le représenter tant il était puissant | noir et rouge lugubre (ou autre couleur) |
| Attila | 💡 Le fléau : cendres, nuée | gris, vert maladif |
| Tamerlan | 💡 Le fer (Timur veut dire « fer ») : métal en fusion | orange, acier |
| Oda Nobunaga | 💡 Flammes du Roi démon | violet, rouge |
| Yi Sun-sin | ✅ La mer, vagues | bleu profond |
| Hulagu | 💡 L'encre noire (le Tigre noirci par les livres de Bagdad) (seulement comme tyran adversaire du mode histoire : les épiques n'ont pas d'attaque spéciale) | noir |
| Sun Tzu | 💡 Brouillard, illusions | gris, vert pâle |
| Bruce Lee | ✅ Une vraie image de lui | — |
| Muhammad Ali | ✅ Une vraie image de lui (jeu privé, entre amis : pas de souci de droits) | — |
| Richard Cœur de Lion | ✅ Les croisés | blanc, rouge (croix) |
| Ragnar | ✅ La glace et l'univers viking | bleu glacier, gris |
| Vercingétorix | 💡 La terre, le rocher | brun, vert |

Les autres personnages : même méthode, à proposer au fur et à mesure.
