# Règles du jeu (version 0)

« Shin » est seulement le nom de code du projet.

Document de référence des règles et des mécaniques. On le complète thème par thème.
Les réponses d'origine au questionnaire sont dans le dossier [`questionnaire/`](questionnaire/).

Légende : ✅ décidé · 💡 proposé, à valider · ❓ à décider plus tard

## ✅ Le nouveau cadre : un jeu d'histoire (Ayoub, 26/11)

Ce cadre passe avant tout le reste du document. Les anciennes règles qui le contredisent sont marquées ❌.

- ✅ **Un jeu d'histoire** (le lore), et plus un jeu de conquête entre joueurs. **Les joueurs sont alliés** : personne ne peut prendre le quartier d'un autre joueur.
- ✅ **La carte d'Aubagne** sert à prendre des quartiers, à gérer ses quartiers et à entretenir ses armées (nourrir, armer, soigner…).
- ✅ **Chaque quartier à prendre a un adversaire.** Le premier est **Ray Dark**, le même pour tout le monde. Les suivants sont des personnages du gacha : **faibles près des quartiers de départ, de plus en plus forts quand on s'éloigne** (et qu'on avance dans le jeu).
- ✅ **Entre joueurs : seulement des combats amicaux.**
  - On peut **miser** des pièces, des ressources ou des personnages.
  - On peut jouer **à plusieurs contre plusieurs**.
- ✅ **Trahison, seulement dans une bataille amicale** : un joueur peut envoyer un messager à un joueur du camp adverse pour lui proposer de trahir en échange de quelque chose. Celui qui reçoit peut appuyer sur le bouton **« Trahison »** : elle prend effet à sa **première attaque contre son ancien allié**.
- ✅ **Le découpage (Ayoub, 26/11 ; calcul de Claude dans `prototype/carte/decoupage.js`)** :
  - Aubagne (et La Valentine) est coupée en **3 secteurs, un par joueur**, autour de son quartier de départ : personne ne se marche dessus. Les secteurs ont autant de bâtiments chacun.
  - ✅ **Nico choisit où il habite** (Ayoub, 30/11), au tout début : **chez son père**, voisin de Mathieu, ou **chez lui à La Valentine**. Dans les deux cas, tout se passe pareil : son secteur part de chez son père, dos à dos avec Mathieu (Mathieu vers le sud-est, Nico vers l'ouest, Ayoub vers le nord-est). S'il reste chez lui, sa maison de La Valentine est son hôtel de ville (elle ne donne pas de soldats en plus, pour rester à égalité) et il a une **petite quête très rapide** : prendre **l'autoroute** (l'A50). Elle lui permet d'envoyer ses armées directement de La Valentine à Aubagne. Le reste de **La Valentine est une zone de haut niveau** : c'est la fin de son secteur (quartiers n° 40 à 55 environ), qu'il prend avant la 4ᵉ guerre. Chaque secteur est d'un seul tenant (sauf le saut vers La Valentine, par-dessus La Penne-sur-Huveaune).
  - Chaque secteur a **55 petits quartiers**, numérotés de 1 (le départ) à 55 en s'éloignant. Chaque quartier touche un quartier de numéro plus petit : on avance de proche en proche.
  - ✅ **Chaque quartier donne 100 soldats** (le même nombre partout, pour que tout le monde soit à égalité). À la fin : 55 quartiers, **5 500 soldats** (au moins 5 000).
  - 💡 Les adversaires : n° 2 **Ray Dark** ; n° 5 **son propre ennemi** (Kyou, Henry Morgan, le Comte, ~500 hommes : perdu la première fois avec 400 soldats, puis battu après le tutoriel) ; les **tyrans** sur des numéros fixes (12 Dong Zhuo, 14 Cortés, 15 Pizarro, 17 Sylla, 19 Cao Cao, 20 Basile II, 25 Bai Qi, 30 Hulagu, 35 Oda Nobunaga, 38 Tamerlan, 42 Nader Shah, 46 Charlemagne, 50 César, 51 à 55 Alexandre, Gengis Khan, Napoléon, Staline, Hitler) ; ailleurs un **personnage du gacha**, de plus en plus fort (commun jusqu'au n° 10, rare jusqu'au 20, épique jusqu'au 35, légendaire après). Son armée : environ 70 % des soldats du joueur (un tyran : 110 %).
- ✅ **Les lieux de l'histoire sur la carte** (Claude, 28/11, avec la confiance d'Ayoub) :
  - le **centre-ville** (autour de l'hôtel de ville, 350 m) est un **quartier commun**, hors des trois secteurs : c'est le quartier ravagé par **Attila** le jour de la faille. Les trois joueurs l'attaquent ensemble à 5 quartiers (500 soldats chacun contre 2 000). Il ne compte pas dans les 55 : il devient ensuite le **point de rencontre** des trois ;
  - le **Garlaban** (les collines au nord, sans habitants) reste hors des secteurs et s'ouvre après la 1ʳᵉ guerre (lieu majeur, tâche 13) ;
  - les guerres et la triade viennent à soi (« aux portes de la ville ») : elles ne prennent pas de quartier, elles débloquent la suite ;
  - la bataille finale contre Nostradamus a lieu aux **Passons**, le quartier de Mathieu (la pierre est son manteau).
- ✅ **Le grand redécoupage (Ayoub, 30/11 ; à faire, tâche 247)** :
  - **toute la carte se prend** : d'abord tout Aubagne (Garlaban et campagne compris), puis toute la périphérie présente sur la carte. Les quartiers de campagne sont plus grands que ceux de la ville. À la fin du jeu, toute la carte est à vous trois ;
  - **les bases** : chaque joueur part d'une **base** (son hôtel de ville), placée exactement chez lui ; dans le jeu, on n'écrit que « Base » ou « Hôtel de ville », jamais d'adresse ni de nom de rue ;
  - **une mission par joueur avant Attila** : au moment où on apprend à prendre des quartiers, chacun reçoit une zone stratégique à atteindre. **Ayoub** : vers le Garlaban et La Penne (bois et ressources) et la Légion étrangère. **Mathieu** : vers le sud, l'Huveaune (l'eau) et l'autoroute (déplacements). **Nico** : vers l'est, le centre commercial (nourriture et industrie) ;
  - **Attila arrive vite, sans prendre tout Aubagne** : les premiers quartiers (vers sa mission et autour d'Attila) sont **plus grands**, pour que missions et encerclement se fassent en peu de quartiers ; il doit rester beaucoup de carte à prendre après Attila. Le nombre exact de quartiers avant Attila sera fixé par le calcul (moins de 12 à 15).
  - **Attila tient une grande partie de la ville** : la mairie, les stades de foot, le lycée, l'hôpital et le commissariat. Il contrôle tout. **Pour l'attaquer, il faut l'encercler** (tous les quartiers autour de son territoire pris par les trois joueurs) ;
  - un petit lore autour de la boutique de Théo, un ami où les joueurs vont souvent (à écrire avec Ayoub).
- ✅ **Tout le monde avance au même rythme pour l'histoire (Ayoub, 26/11)** :
  - les grands moments demandent un nombre de soldats, donc de quartiers : **Attila 500 (5 quartiers), la triade 1 000 (10), 1ʳᵉ guerre 1 500 (15), 2ᵉ guerre 2 000 (20), 3ᵉ guerre 3 500 (35), 4ᵉ guerre 5 000 (50), vengeance 5 500 (55)** ;
  - celui qui a atteint le nombre ne peut plus attaquer de quartier : un message lui dit qu'**« une tempête approche, mieux vaut ne pas attaquer pour le moment »**, jusqu'à ce que le dernier le rattrape ;
  - quand les trois ont le nombre, le message **« Il est temps d'écrire l'histoire »** apparaît. Chacun accepte ou non ; le grand moment commence quand **les trois ont accepté**.
- ✅ **Retirés** : les guerres entre joueurs (section 10), les alliances et les contrats (section 11), la trahison comme quête secrète, les quêtes de `QUETES.md`.
- ✅ **Gardés** : le journal (avec une image PNG ou JPG et un titre pour la une), le chat et les messagers.

**Liberté d'équilibrage (accord d'Ayoub, 12/11)** : les éléments proposés par Claude (formations, stratégies, troupes, constructions, attaques spéciales, chiffres…) peuvent être modifiés ou supprimés par Claude s'ils bloquent un élément important ou déséquilibrent le jeu, pour améliorer l'expérience de jeu. Claude doit toujours en informer l'utilisateur (ce qui a changé et pourquoi).

---

## Le concept

Un mélange de **Crusader Kings III** (carte, guerres longues, diplomatie) et de **Rise of Kingdoms / Clash of Clans** (ville à développer), sur la **vraie carte d'Aubagne et de La Valentine**.
Chaque joueur part de son quartier et cherche à s'agrandir en prenant les quartiers neutres, puis ceux des autres joueurs.
Les armées s'inspirent du manga **Kingdom** : un général commence avec 5 hommes et finit à la tête d'armées immenses.

---

## 1. Le cadre général

- ✅ **Joueurs** : uniquement nous 3 pour l'instant. Les nouveaux joueurs arrivent sur invitation.
- ✅ **Liberté totale entre joueurs** (10/11) : chacun fait ce qu'il veut. On peut s'allier, se faire la guerre, se trahir. Les tyrans (PNJ) tiennent la plupart des quartiers, les joueurs peuvent aussi s'attaquer entre eux.
  - ✅ **Trêve forcée** : pendant les moments de l'histoire qui réunissent les 3 joueurs (déblocage du 500 contre 500 et tutoriel, première guerre en 3 contre 3), toutes les guerres entre joueurs sont suspendues. Après l'événement, chacun reprend sa liberté.
  - ✅ **Protection au début** : pas d'attaque entre joueurs pendant le début du jeu, on commence contre les tyrans. La protection s'arrête **au déblocage du 500 contre 500**.
- ✅ **Monde persistant** : la partie ne s'arrête jamais. Des événements par saison pourront être ajoutés plus tard.
- ✅ **Rythme** : en temps réel, comme Rise of Kingdoms.
- ✅ **Plateforme** : navigateur (pas d'application mobile pour l'instant).
- ✅ **PC uniquement pour l'instant** : tout le jeu se joue sur PC. Le téléphone (gestion du quartier) sera vu plus tard.
- ✅ **Absence** : il ne se passe rien de spécial pour un joueur absent.
- ✅ **Récompenses de connexion** : une récompense quotidienne, plus des récompenses de jours de connexion d'affilée.
- ✅ **Ton** : un mélange de sérieux (c'est un jeu de gestion) et d'humour.

## 2. La carte

- ✅ **La vraie carte d'Aubagne**, plus La Valentine. D'autres villes pourront être ajoutées (Cassis, La Penne-sur-Huveaune…).
- ✅ **Découpage** : les quartiers officiels. S'il n'y en a pas assez, on les découpe en sous-quartiers.
- ✅ Si la carte pose problème, on agrandit les zones vides (par exemple entre Aubagne et La Penne, et entre La Penne et La Valentine).
- ✅ **Quartiers de départ** :
  | Joueur | Quartier |
  |---|---|
  | Mathieu | Les Passons |
  | Nico | La Valentine |
  | Le créateur du jeu | Pin Vert |
- ✅ **Tous les terrains réels** sont présents : Garlaban, Huveaune, autoroute, centre-ville, zones commerciales…
- ✅ **Le terrain compte** : le Garlaban est une colline ou montagne avec des quêtes, et les véhicules ne peuvent pas y aller.
- ✅ **Déplacements uniquement par les routes.**
- ✅ **Brouillard de guerre** : la carte et les frontières sont visibles par tous. Les armées, les défenses et les stocks des autres sont cachés, sauf pour les alliés et via les espions.
- ✅ **Zoom progressif comme dans CK3** : vue des villes → vue des quartiers → détails.

## 3. Le quartier du joueur

- ✅ **La vraie maison du joueur sert d'hôtel de ville** (comme dans Clash of Clans), avec tout ce qu'il y a autour. Des commerces réels à proximité sont un avantage, leur absence un handicap.
- ✅ **Construction et amélioration** : on s'inspire de Rise of Kingdoms.
- ✅ **La capitale** (quartier de départ) gère les finances et sert de centre des opérations militaires.
- ✅ **Défense** : soldats, tours, garnisons.
- ✅ **Pas de murs** : c'est une vraie ville. De simples contours délimitent les quartiers, comme les frontières dans CK3. La défense repose sur les tours, les garnisons et les soldats.
- ✅ **Vue d'un quartier** : on zoome dessus comme dans CK3. Si c'est trop difficile à réaliser, on « entre » dedans comme dans Clash of Clans.
- ✅ **Bâtiments (option C, le mélange)** :
  - on garde la structure réelle de la ville et on **améliore ce qui existe déjà** (les vrais lieux produisent les ressources et donnent des bonus uniques) ;
  - s'il y a du **vide** (un grand parking, un champ…), on peut **construire dedans** ;
  - la maison du joueur sert d'hôtel de ville.
- ✅ **Rôle des lieux réels** :
  | Lieu réel | Rôle dans le jeu |
  |---|---|
  | Maison du joueur | Hôtel de ville. Son niveau débloque tout le reste. |
  | Maisons et immeubles | Population (soldats recrutables). |
  | Commerces, restaurants, bars | Argent. |
  | Champs, jardins, espaces verts | Nourriture. |
  | Supermarchés, marchés | Nourriture et argent. |
  | Bricolage, BTP, carrières | Matériaux. |
  | Banques | Stockage d'argent protégé du pillage. |
  | Entrepôts, zones industrielles (Les Paluds) | Stockage de nourriture et de matériaux. |
  | Stades, gymnases | Caserne et entraînement des troupes. |
  | Hôpitaux, cliniques, pharmacies | Infirmerie (soins plus rapides). |
  | Écoles, collèges, lycées | Académie (XP des généraux, recherches). |
  | Gendarmerie, police, pompiers | Garnison (défense du quartier). |
  | Gare, entrées d'autoroute | Déplacements plus rapides et commerce avec les autres villes. |
  | Mairie, monuments, églises, musées | Lieux uniques, avec un bonus spécial ou une quête (par exemple, la Légion étrangère donne un bonus aux troupes d'élite). |
- ✅ **Sur un espace vide, on peut tout construire, sauf les lieux majeurs.** À la place, on construit une version modeste : par exemple, on ne construit pas d'hôpital mais une **infirmerie**.
- ✅ **Lieux majeurs** : les bâtiments uniques ou quasi uniques de la ville (le vrai hôpital, la Légion étrangère…). Ils sont très durs à obtenir et demandent des **quêtes difficiles**.
- ✅ **Guerre pour un lieu majeur** : le Game Master peut retirer les quêtes, pour que le gagnant de la guerre obtienne directement le lieu.
- ✅ **Fonctionnement** : quand une guerre pour un lieu majeur est gagnée, le jeu prépare automatiquement le transfert du lieu au gagnant, sans quête. Le Game Master reçoit une demande et prend la décision finale (valider ou refuser).
- ✅ **Chaque lieu majeur a sa version modeste constructible** :
  | Lieu majeur | Version constructible |
  |---|---|
  | Hôpital | Infirmerie |
  | Légion étrangère | Caserne |
  | Gare | Relais (déplacements un peu plus rapides) |
  | Mairie | Aucune (bonus réservé à son propriétaire) |
- ✅ Le vrai hôpital (lieu majeur) est bien plus puissant qu'une infirmerie : il soigne beaucoup plus vite et donne un bonus à toutes les armées.
- ✅ **Quasi unique** : un lieu qui n'existe qu'en 2 ou 3 exemplaires sur la carte (les lycées, par exemple). Il suit les mêmes règles que les lieux uniques.
- ❓ La liste exacte des lieux majeurs, à établir avec les données réelles de la carte (y a-t-il un autre hôpital à La Valentine ?).

## 4. L'économie

- ✅ **Ressources de départ** : Argent, Nourriture, Matériaux, Population, et la monnaie du gacha.
- ✅ **Objets spéciaux** : accélérateurs, livres d'XP… (Mana, Munitions et Carburant sont gardés pour un éventuel DLC.)
- ✅ **Pas de prestige ni d'influence.**
- ✅ **Production** :
  - les commerces produisent de l'argent ;
  - les zones vides produisent de la nourriture ;
  - les magasins de bricolage (Leroy Merlin, Gedimat…) produisent des matériaux ;
  - les matériaux sont aussi disponibles dans la boutique.
- ✅ **Cours variables selon les villes** : un sac de nourriture peut coûter 100 à Aubagne et 90 à Cassis. On peut acheter dans une ville et revendre dans une autre. Les cours changent souvent, pour la nourriture comme pour les matériaux.
- ✅ **Stockage** : la capacité dépend de la taille de l'empire.
- ✅ **Consommation** : construction, recrutement, entretien des armées… comme dans Clash of Clans et Rise of Kingdoms.
- ✅ **Pillage, échange et vente entre joueurs** autorisés.

## 5. Les quartiers neutres

- ✅ Certains quartiers neutres se récupèrent en accomplissant des **missions**.
- ✅ La plupart des quartiers intéressants ont leur propre **roi, leurs généraux et leur armée**.
- ✅ **Période d'intégration** : après une conquête, le quartier ne produit que la moitié de ses ressources pendant quelques jours (durée exacte à fixer à l'équilibrage), puis il produit normalement. Pas de jauge de loyauté ni de révoltes.

## 6. Les troupes

- ✅ **On mélange les époques et les mondes** : passé, présent, réel et fiction.
- ✅ **Une seule époque pour l'instant : les armes blanches** (11/11). Pas de passage aux armes à feu, aux véhicules ni à la magie. Ces époques sont gardées de côté pour un éventuel DLC.
- ✅ **Recrutement** : les soldats dépendent de la population et de la taille des quartiers (on s'inspire de Rise of Kingdoms et Clash of Clans).
- ✅ **Soignants** : ils remettent les troupes d'aplomb pendant les batailles et les guerres, et donnent des bonus (par exemple +300 vitalité pour tous les fantassins).
- ✅ **Ni moral ni fatigue** : une troupe se bat à 100 % tant qu'elle a des soldats (pour ne pas rendre le jeu trop sérieux).

### Les troupes (validées le 11/11)

- ✅ **Les conditions ne sont jamais des interdictions** (11/11) : chaque troupe (et chaque stratégie, chaque formation) a des situations **conseillées** et **déconseillées**. Le jeu les signale (par exemple une icône verte ou rouge), mais le joueur reste libre : hors de ses conditions, une troupe se bat simplement moins bien (malus), et une stratégie a un effet réduit.
- Profils en lettres (ATK / DEF / vitesse) : A = très fort, B = bon, C = moyen, D = faible. Chiffres réels à régler par simulation.

**Les troupes du jeu (armes blanches)**. Ressources : argent, nourriture, matériaux.

| Troupe | ATK / DEF / vitesse | Conseillé | Déconseillé |
|---|---|---|---|
| **Fantassin léger** (javelots, lances légères) | C / D / B | forêts, collines, poursuite, embuscades | plaine face à la cavalerie, corps à corps contre l'infanterie lourde |
| **Fantassin lourd** (épée et bouclier : légionnaire, hoplite) | B / A / D | tenir une ligne, mur de boucliers, tortue, légion | poursuivre, marais et gués (il s'enlise), archers en terrain ouvert sans tortue |
| **Piquier** | C / B / D | phalange, carré, face à la cavalerie, défendre un passage | forêts et terrain accidenté (piques encombrantes), attaques de flanc |
| **Archer** | B (de loin) / D / C | collines (+portée), derrière une infanterie, volées, pieux | forêts (tir gêné), corps à corps, face à la cavalerie |
| **Arbalétrier** | A (de loin, perce les armures) / C / D | contre l'infanterie et la cavalerie lourdes, derrière des pieux ou un mur | contre des troupes rapides (il recharge lentement), corps à corps |
| **Cavalier léger** | C / D / A | poursuite, flancs, harceler les archers, nuage de poussière | piquiers, forêts, charges de face contre l'infanterie lourde |
| **Cavalier lourd** (cataphracte, chevalier) | A (en charge) / B / B | charge en plaine, en descente, contre archers et ordre dispersé | piquiers, pentes à monter, forêts, marais, combat qui s'éternise (le bonus de charge ne compte qu'au premier choc) |
| **Archer à cheval** | B (de loin) / D / A | tir en retraite, fausse retraite, harcèlement en plaine | forêts, collines escarpées, contact avec la cavalerie lourde |
| **Éclaireur** | D / D / A | voir loin (700 m), repérer les embuscades | tout combat |
| **Espion** | D / D / B | repérer les armées cachées, désinformation | tout combat |
| **Engins de siège** (bélier, catapulte, baliste) | A contre les bâtiments / D / D | attaquer un quartier, un rempart, un QG fixe | terrain accidenté, être exposés sans escorte |
| 😄 **Cavalier à vélo** (humour) | D / D / B | faire rire, poursuivre un piéton | à peu près tout |

Améliorations : voir « Amélioration des troupes » (section 9 bis) : chars de guerre médiévaux, flèches enflammées, meilleurs équipements. Toujours médiéval, sans multiplier les éléments.

**Époques suivantes (armes à feu, véhicules, magie)** : mises de côté pour un éventuel DLC, voir la section « De côté : DLC » en fin de document.

## 6 bis. Le calcul de la puissance (façon Dokkan Battle)

- ✅ **Principe** (10/11) : chaque personnage (comme une carte de Dokkan Battle) et chaque troupe a des **stats de base**. Une foule de facteurs viennent les **augmenter par addition** (+200 ATK) ou les **multiplier** (+10 %).
- ✅ **Les défenses du quartier comptent dans toutes les batailles**, pas seulement en défense. Exemple : une tour donne **+10 % aux archers**.
- ✅ **Les liens entre personnages** : réunir certains personnages dans la même armée donne un bonus. Exemple : **Thorfinn + Knut + Thorkell** dans la même équipe → **toute l'armée +50 % de puissance**.
- Autres facteurs déjà prévus ailleurs : rareté et grade du général, formations, terrain, soignants, stratégies, effets des mentors et des sauveurs, hasard de ±10 %.
- ✅ **La formule** (proposée par Claude le 10/11, validée par Ayoub le 26/11 ; chiffres réglés par simulation) :
  - ✅ **Deux valeurs par armée** (validé le 11/11) : une **attaque** (combien d'ennemis on met hors de combat) et une **défense** (combien d'hommes on perd sous les coups). Les deux armées se frappent en même temps ; chacune perd des hommes selon l'attaque de l'adversaire face à sa propre défense. Les formations déplacent l'équilibre (ex. tortue : défense +40 %, attaque −30 %), ce qui donne des profils variés (cavalerie lourde, phalange, archers…).
  - ✅ **Les valeurs chiffrées** (stats des troupes, des personnages, des bonus) seront fixées par Claude, équilibrées par simulation.
  - **Base** = nombre d'hommes (+ les hommes ajoutés par les garnisons) × valeur d'un homme selon sa troupe (fantassin, archer, cavalier…, + les améliorations d'époque).
  - **Les bonus sont rangés par catégorie.** Dans une catégorie, les pourcentages **s'additionnent**. Les catégories **se multiplient** entre elles :
    1. **Commandement** : stats du général (ATK pour l'attaque, DEF pour la défense), sa rareté, son grade ;
    2. **Quartier** : tours, garnisons, bâtiments (ex. tour +10 % aux archers) ;
    3. **Liens** : personnages réunis (ex. Thorfinn + Knut + Thorkell +50 %) ;
    4. **Effets** : objets (dont ceux des mentors, léger bonus), effets des sauveurs, trésors, attaques spéciales ;
    5. **Situation** : terrain, formation, flanc ou dos, charge (déjà dans le prototype).
  - ✅ **Pas de plafond** (12/11) : les bonnes combinaisons doivent récompenser le joueur. L'équilibre se règle par la **valeur des pourcentages** de chaque effet : c'est ce qui permet de contrôler la méta, de décider quelles combinaisons sont les meilleures, et d'ajouter de nouveaux éléments pour la rendre plus amusante.
  - Puis le **hasard de ±10 %**, et les pertes calculées comme dans le prototype (courbe progressive, écrasement à partir d'un rapport de 3).
  - **Les autres stats** : END réduit les pertes subies, INT renforce les stratégies et la vision, VIT la vitesse de déplacement, Aura les attaques spéciales.
  - Exemple : 1 000 fantassins → base 1 000. Général +20 %, quartier +15 %, lien +50 %, mentor +10 % → 1 000 × 1,2 × 1,15 × 1,5 × 1,1 ≈ **2 280**. En forêt (×1,2) → **2 730**, puis ±10 % de hasard.
- ✅ **Liste des liens** (validée le 12/11). Chiffres indicatifs, réglés par simulation.
  - **Où ils comptent** : les personnages doivent être dans la **même armée** (général, sous-généraux, chefs d'unité, garde rapprochée, guerriers mystiques).
  - **Taille du bonus** : 2 personnages ≈ +10 %, 3 personnages ≈ +20 à 30 %, quelques liens « légendaires » jusqu'à +50 %. Certains liens donnent un bonus particulier plutôt qu'un pourcentage.

  | Lien | Personnages | Bonus |
  |---|---|---|
  | **Les Vikings de Vinland** (légendaire) | Thorfinn, Knut, Thorkell | toute l'armée +50 % |
  | **La famille Lodbrok** | Ragnar, Björn Côtes-de-Fer, Lagertha | attaque +20 % |
  | **Maître et élève** | Ouki et Shin ; Garp et Koby ; le Chevalier squelette et Guts | +20 % aux deux, et la jauge d'Aura de l'élève monte plus vite |
  | **Les généraux de Qin** | Ouki, Ousen, Kanki | +20 % |
  | **L'unité de Shin** | Shin, Kyoukai | +15 % |
  | **Le Bataillon d'exploration** | Erwin Smith, Livaï, Mikasa | vitesse +20 %, attaque +15 % |
  | **Les Mongols** | Gengis Khan, Subötaï | vitesse de la cavalerie +20 %, fausse retraite renforcée |
  | **Le maître de Koutouzov** | Souvorov, Koutouzov | défense +15 % |
  | **Les Francs** | Clovis, Charles Martel, Charlemagne | défense +20 % |
  | **Les héros de l'Iliade** | Achille, Ulysse | attaque +15 %, stratégies renforcées |
  | **La résistance amérindienne** | Tecumseh, Crazy Horse | embuscades renforcées |
  | **Les tireurs d'élite** | Simo Häyhä, Vassili Zaïtsev | portée et tir des archers +20 % |
  | **Les sauveurs** | les 3 sauveurs du lore : Saladin, Musashi, Kojirō (✅ 26/11) | défense +20 %, soins renforcés |
  | **Les Briseurs de chaînes** | 2 ou plus parmi ceux qui ont combattu la colonisation et l'esclavage : Toussaint Louverture, Abd el-Kader, Ménélik II, Samori Touré, la reine Nzinga, Rani Lakshmibai, Tecumseh, Crazy Horse, Lapu-Lapu, Võ Nguyên Giáp, Muhammad Ali | +15 % à deux, +25 % à trois ou plus ; bonus en plus quand leur armée est moins nombreuse que l'ennemi |
  | **Le foot** 😄 | 2 ou plus parmi Zidane, Cristiano Ronaldo, Messi, Guardiola, Mourinho, Luis Enrique | +10 % à deux, +15 % à trois ou plus |
  | **Le médecin de Guan Yu** | Hua Tuo, Guan Yu | Guan Yu récupère 10 % de points de vie par tour |
  | **Le chirurgien de Napoléon** | Larrey, Napoléon | blessés remis sur pied +20 % |
  | **Le Hokage** | 2 ou plus parmi Tsunade, Shikamaru, Itachi | stratégies et soins +10 % |
  | **Les Mugiwara** | 2 ou plus parmi Chopper, Nico Robin, Franky | soins, constructions et exploration +15 % |
  | **Les parents de Mathieu** | Claude et Régis, Koby | Koby DEF +15 %, et son armée VIT +10 % |

  - ✅ **L'ascendant de Ri Boku** (12/11) : face à une armée commandée par un général de Qin (Ouki, Ousen, Kanki ; **pas Shin ni Kyoukai**), Ri Boku gagne un bonus (piste : attaque et défense +20 %). Historiquement, Li Mu a écrasé Huan Yi (Kanki) deux fois et Wang Jian (Ousen) n'a pu le vaincre qu'après son exécution. C'est le seul « ascendant » : les autres duels historiques (Scipion-Hannibal, Richard-Saladin…) ne sont pas assez nets. Pas de bonus de rivalité (supprimé le 12/11).

- ✅ **À quoi servent les stats** (validé le 12/11) : comme dans Dokkan, **les stats sont celles du personnage lui-même** ; ce qui renforce l'armée, ce sont **uniquement ses effets écrits en clair** (aptitude de leader, passifs : « toutes ses troupes ATK +25 % »). Pas de calcul caché.
  - **Échelle** : de 1 à 1 000 environ (un Sous les Cieux approche 1 000) ; bien au-delà pour les guerriers mystiques.
  - **ATK, DEF, END** (END = ses points de vie) : sa force quand il se bat **en personne** (les guerriers mystiques et le combat du quartier général ; l'END d'un homme clé décide aussi quand son armée est dispersée : voir « Se battre en personne », section 9 bis).
  - **INT** : ses ruses. Stratégies plus fortes et plus fréquentes, meilleure vision, résistance aux ruses ennemies.
  - **VIT** : sa vitesse, et celle de l'armée qu'il mène.
  - **Aura** : la vitesse de remplissage de sa jauge d'attaque spéciale.
  - **Deux profils de généraux** : les **combattants** (ex. Saladin : grosse ATK, INT moyenne) et les **stratèges** (ex. Sun Tzu : faible ATK, grosse INT).
  - **Qui peut aller au front** : seulement certains généraux, grâce à une aptitude. Ce sont d'abord **ceux qui étaient des guerriers à la base** ; quelques autres pourront s'y ajouter selon leur **Aura**.
  - **Le risque** : un général qui va au front peut **mourir** (il vaut 3 points de vie de l'armée). Le stratège reste à l'abri dans son QG : chaque profil garde son intérêt.
- ✅ **Comment les bonus se combinent** (12/11) : dans une catégorie, les pourcentages s'additionnent ; les catégories se multiplient entre elles ; pas de plafond (l'équilibre passe par la valeur des pourcentages).

## 7. Les généraux et les grades

- ✅ **Échelle des effectifs** : 5 → 10 → 20 → 100 → 1 000 → 3 000 → 5 000 → sans limite (ou limite lointaine).
- ✅ **Noms des grades** (inspirés de Kingdom) : 5 Chef de bande · 10 Chef d'escouade · 20 Sergent · 100 Centurion · 1 000 Commandant de mille · 3 000 Commandant de trois mille · 5 000 Commandant de cinq mille · sans limite **Général** (grade final).
- ✅ **Grand Général Sous les Cieux** : ce n'est pas un grade mais une **rareté**, la plus haute pour un général (comme un LR dans Dokkan Battle). On l'obtient, on ne l'atteint pas avec de l'XP. Il prend la place d'un général et possède un effet en plus, par exemple une **attaque spéciale** activable en bataille.
- ✅ **Exception, les généraux de départ** (Shin, Koby, Guts) évoluent en rareté pendant la partie (12/11 : chaque évolution est une **nouvelle fiche** qui se débloque ; les joueurs ne savent pas à l'avance qu'ils évoluent, la fiche de base ne donne aucun indice) : Shin et Koby de commun jusqu'à Sous les Cieux, Guts d'enfant jusqu'à guerrier mystique (il garde la rareté guerrier mystique mais a le **trait Général** : il commande une armée comme un général ; seul dans ce cas, peut-être avec Kyoukai). Pour monter de rareté, il faut atteindre deux seuils : un niveau d'XP et un nombre de soldats dans l'armée. Voir `PERSONNAGES.md`.
- ✅ Le Grand Général Sous les Cieux est **rare mais pas unique** : plusieurs joueurs peuvent en avoir un.
- ✅ **Rareté** : de commun à légendaire.
- ✅ **Expérience** : en améliorant son armée, en gagnant des batailles et des guerres, ou directement avec de l'argent.
- ✅ **Les grades ne concernent que Shin, Koby et Guts** (12/11) : eux seuls montent de grade (Chef de bande → … → Général), et leur grade débloque le reste (effectifs, stratégies, aptitudes), en plus de leur montée en rareté.
- ✅ **Les généraux du gacha sont d'office Généraux** : ils ont dès le départ le grade final, tous leurs effets, leurs formations et leurs stratégies.
- ✅ **L'XP n'augmente que les stats** des personnages du gacha (généraux et autres catégories). Elle ne débloque rien d'autre.
- ✅ **Fourchettes de stats selon la rareté** (12/11), sur une échelle de 1 à 1 000, pour les **points forts** du personnage (un stratège a une grosse INT et une petite ATK) :
  | Rareté | Stats principales (au maximum) |
  |---|---|
  | Commun | 100 à 300 |
  | Rare | 250 à 450 |
  | Épique | 400 à 650 |
  | Légendaire | 600 à 850 |
  | Sous les Cieux | 800 à 1 000 |
  | Guerrier mystique | 2 000 et plus (attaque, défense, points de vie) |
- ✅ **Nombre de généraux** : 1 général pour 3 quartiers, plus le roi (toujours général dès le départ).
- ✅ **Blessures** : un général peut être blessé, et le temps le soigne (par exemple 3 jours).
- ✅ **Les joueurs ne créent rien** : ni personnages, ni cartes.
- ✅ **Les joueurs** sont eux-mêmes, liés à l'âme de Shin, Koby ou Guts (voir `LORE.md`) : leur général, c'est ce personnage. Pas de passifs de « roi » à part (supprimé le 12/11).

## 8. Les personnages du gacha

- ✅ **Catégories** : Général, Soldat d'élite, Soignant, Espion, Architecte, Ingénieur, Économiste, Explorateur.
- ✅ **Archéologue** : ce n'est plus une catégorie à part. C'est une **capacité rare** de certains explorateurs (un explorateur-archéologue), qui permet de **déterrer des trésors pendant les parties**.
- ✅ **Guerrier Mystique** : catégorie à part, de rareté Légendaire (comme les généraux légendaires), capables de battre une armée entière à eux seuls.
  - ✅ **Sur le champ de bataille** (12/11) : il est seul (ou accompagné) quelque part sur la carte et **se déplace comme une armée**. Ses stats (ATK, DEF, END…) sont **excessives**.
  - ✅ **Une dissuasion à lui seul** : il doit pouvoir se battre seul contre **1 000 hommes** et potentiellement ne pas perdre. Sa force exacte dépend de sa légende (de 1 000 à 2 000 hommes environ, voir 9 bis).
  - ✅ **Seul un autre guerrier mystique peut vraiment l'arrêter.** Les tyrans en auront aussi quand le jeu deviendra plus dur.
  - ✅ **Les flèches** lui font perdre des points de vie, mais très peu : ce ne doit pas être un vrai souci pour celui qui l'utilise.
- ✅ **Stats** : ATK, DEF, END, INT, VIT, Aura (remplace « Mana », 11/11 : la présence du personnage sur le champ de bataille, qui sert aux attaques spéciales), peut-être d'autres.
- ✅ **Aptitudes** :
  - tout le monde a une **aptitude passive**. Elle peut agir sur lui-même, lui et ses alliés, uniquement ses alliés, son général, le lieu de la bataille, le lieu où il campe, les commerces autour de lui, etc. ;
  - un général a en plus une **aptitude de leader**.
- ✅ **Doublons** : ils se transforment en XP pour le personnage (par exemple 1 doublon = 1 000 XP).
- ✅ **Aucun argent réel dans le jeu.** La boutique contient seulement un **lien vers la page de dons de MSF** pour la Palestine. Après un don, l'admin offre lui-même un coffre au joueur.
- ✅ **Raretés** : Commun · Rare · Épique · Légendaire · Sous les Cieux. Un coffre contient **5 éléments, dont toujours au moins un personnage**, en dernier (détail plus bas, Ayoub 26/11).
- ✅ La liste des personnages est dans [PERSONNAGES.md](PERSONNAGES.md).
- ✅ **Probabilités du gacha** (tâche 14, validées par Ayoub le 26/11) :
  - ✅ **Ce qu'il y a dans un coffre** (Ayoub, 26/11) : **5 éléments**. Le **5ᵉ (le dernier) est toujours un personnage**, dont la rareté est tirée au pourcentage. S'il y a plusieurs personnages dans le coffre, **les plus rares sont toujours à la fin**. Les 4 autres peuvent être des ressources (la même ressource peut sortir 4 fois, pas de limite), des objets, d'autres personnages, etc.
  - ✅ **Les coffres ont une rareté**, qui donne la **rareté minimum du personnage garanti** : Commun · Rare · Épique · **Légendaire** (un légendaire ou un Sous les Cieux) · **Ultime** (au minimum un Sous les Cieux).
  - ✅ **Les guerriers mystiques ont la même rareté que les légendaires** (Ayoub, 26/11) : ils sont dans tous les coffres, dans la case Légendaire, comme les généraux légendaires.
  - ✅ **Le coffre mystique est un coffre bonus** (Ayoub, 26/11) : il ne contient que des guerriers mystiques (tout personnage qui en sort est un guerrier mystique). On ne l'achète pas : il tombe avec les missions.
  - **Un tirage = ouvrir un coffre commun = 100 pièces** de la monnaie du gacha. **10 tirages d'un coup = 900 pièces**, avec au moins un coffre épique parmi les 10.
  - Les taux du personnage d'un **coffre commun** montent avec l'avancée dans le lore (le palier se débloque au moment indiqué, pour chaque joueur) :

    | Palier du lore | Commun | Rare | Épique | Légendaire | Sous les Cieux |
    |---|---|---|---|---|---|
    | 1. Début (étapes 2 à 5) | 70 % | 25 % | 4,5 % | 0,5 % | 0 % |
    | 2. Après la triade (étapes 6 à 7) | 60 % | 28 % | 10 % | 2 % | 0 % |
    | 3. 2ᵉ et 3ᵉ guerres (étapes 8 à 9) | 50 % | 30 % | 15 % | 4,5 % | 0,5 % |
    | 4. 4ᵉ guerre et fin (étape 10 et après) | 40 % | 32 % | 20 % | 7 % | 1 % |

  - **Pas de Sous les Cieux avant la 2ᵉ guerre** : les 7 Grands Généraux doivent rester un moment fort, et ne pas écraser le début du lore.
  - Dans un coffre commun, la case « Légendaire » donne un légendaire 3 fois sur 4 et un guerrier mystique 1 fois sur 4.
  - **Le personnage garanti selon la rareté du coffre** (coffres classiques des quêtes, des trésors ou offerts par l'admin ; les coffres de récompense du lore sont à part, voir `CHRONOLOGIE.md`) :

    | Coffre | Personnage garanti |
    |---|---|
    | Commun | taux du palier (tableau ci-dessus) |
    | Rare | Rare 80 %, Épique 17 %, Légendaire 3 % |
    | Épique | Épique 85 %, Légendaire 14 %, Sous les Cieux 1 % (0 % avant la 2ᵉ guerre : Légendaire 15 %) |
    | Légendaire | Légendaire (général légendaire ou guerrier mystique) 98 %, Sous les Cieux 2 % (0 % avant la 2ᵉ guerre) |
    | Mystique (bonus des missions) | guerrier mystique 100 % |
    | Ultime | Sous les Cieux 100 % |
    | Tous les coffres | **Khalid ibn al-Walid et Jan Žižka (généraux cachés)** : hyper rares, pas uniques. Ils s'obtiennent par leur chaîne de quêtes secrète **ou**, très rarement, dans un coffre (chance prise sur la part du Sous les Cieux, 0 % avant la 2ᵉ guerre) : 0,01 % (commun), 0,02 % (rare), 0,05 % (épique), 0,2 % (légendaire), 0 % (mystique), 1 % (ultime). Aucune garantie ne les donne. |
    | Du tyran | le tyran battu, avec une chance selon sa difficulté (voir `CHRONOLOGIE.md`) ; sinon le personnage d'un coffre épique |

  - **Les 4 autres éléments** : chacun est tiré à part, donc on peut avoir 4 fois la même chose.

    | Élément | Coffre commun à épique | Coffre légendaire, mystique et ultime |
    |---|---|---|
    | Ressource (argent, nourriture, matériaux, population ou pièces du gacha) | 65 % | 50 % |
    | Accélérateur (construction, soins) | 12 % | 12 % |
    | Livre d'XP | 12 % | 15 % |
    | Objet | 7 % | 13 % |
    | Un autre personnage (tiré aux taux du coffre commun du palier) | 4 % | 10 % |

  - **La quantité** d'une ressource, d'un accélérateur ou d'un livre d'XP grandit avec la rareté du coffre : ×1 (commun), ×2 (rare), ×4 (épique), ×8 (légendaire), ×12 (mystique), ×20 (ultime). La valeur de base sera fixée avec l'économie.
  - Un personnage déjà possédé devient de l'XP (doublon), qu'il soit le personnage garanti ou un élément en plus.

  - **Garanties** (compteur propre à chaque joueur, tous coffres confondus, sur le personnage garanti) : un **Légendaire garanti au 60ᵉ tirage** sans en avoir eu ; un **Sous les Cieux garanti au 200ᵉ tirage** sans Sous les Cieux (le compteur ne tourne qu'à partir de la 2ᵉ guerre). Le compteur revient à zéro dès qu'on obtient la rareté.
  - **Gagner des pièces** : connexion quotidienne 50 (un tirage tous les deux jours), 7 jours d'affilée 300, quêtes et lieux majeurs 100 à 500, étapes du lore (voir `CHRONOLOGIE.md`).
  - Les tirages forcés du Game Master (légendaires dédiés) passent au-dessus de ces taux.

## 9. Les petits combats (moins de 500 hommes)

- ✅ **Combat automatique** : en dessous de 500 hommes, tous les combats (contre les tyrans ou entre joueurs) se règlent automatiquement, avec la formule de puissance et une courte scène de résultat. C'est la phase « bagarres de rue » du lore, avant le déblocage du 500 contre 500.
- ✅ **Pillage** : comme en bataille rangée, le perdant se fait piller une partie de ses ressources.
- ✅ **Le terrain compte**, en restant logique : par exemple, la cavalerie est rapide en terrain plat mais lente en montagne.
- ✅ **Protection après une défaite** (10/11) : un joueur battu ne peut pas être attaqué de nouveau tant qu'il n'a pas réparé ses installations. Soins et réparations se lancent en cliquant sur les troupes et les bâtiments.
- ✅ Un bâtiment endommagé ne produit plus rien, pour que personne ne reste protégé indéfiniment en refusant de réparer.
- ❌ **Le mode raid façon Clash of Clans est supprimé** (10/11) : voir la section 9 ter.

## 9 bis. Les batailles rangées (tour par tour, façon Warhammer)

- ✅ **Le mode de combat principal** dès 500 hommes, contre les joueurs comme contre les tyrans (le mode raid est supprimé).
- ✅ **Formats** : 1v1, 1v1v1, 2v1, 2v2.
  - ✅ **Alliances en pleine bataille** (12/11) : dans un 1v1v1, deux joueurs peuvent s'allier en cours de route, puis se trahir (liberté totale, comme dans le reste du jeu).
  - ✅ **Victoire d'équipe** : une équipe gagne quand tous les hommes clés adverses sont tombés. La mise et le pillage sont **partagés à parts égales** entre les alliés.
  - ✅ **Renforts** : un joueur peut rejoindre une bataille déjà commencée pour aider un allié. Il entre **par le bord de la carte** de son allié, après quelques tours de marche. Un 1v1 peut ainsi devenir un 2v1.
- ✅ **Terrain tiré au hasard** : désert, montagne, champ, ruines…
- ✅ **Tour par tour** : à chaque tour, on déplace ses troupes, on attaque ou non, etc.
  - ✅ **Chacun son tour** (12/11, décision d'Ayoub, remplace le « tous en même temps » choisi par Mathieu le 9/11) : **le joueur qui commence est tiré à pile ou face**. Ensuite on alterne : chaque joueur joue son tour entier (ses actions, voir « Déroulement d'un tour »), puis c'est à l'autre. À plusieurs (1v1v1, 2v1, 2v2), l'ordre est tiré au hasard au début ; en équipe, les camps alternent (A1, B1, A2, B2).
  - ✅ **Une marche longue continue gratuitement** (choix de Mathieu, 9/11/2026) : une armée envoyée à plusieurs tours de marche poursuit seule aux tours suivants, sans utiliser d'action. Une action ne sert qu'à donner un nouvel ordre.
- ✅ Les aptitudes spéciales s'y utilisent (par exemple, l'attaque spéciale d'un Grand Général Sous les Cieux).
- ✅ **Quand** : tout combat de 500 hommes ou plus se joue en bataille rangée. **Si un joueur n'est pas connecté quand on l'attaque, une IA joue à sa place** (la même IA que celle des tyrans). **S'il se connecte pendant la bataille, il peut reprendre la main** et remplacer l'IA.
- ✅ **Inactivité** : sans aucune action sur le jeu pendant 3 minutes, le joueur passe hors ligne : une attaque lancée contre lui à ce moment-là est jouée par l'IA. Une bataille qu'il avait déjà commencée, elle, reste en suspens (voir plus bas).
- ✅ **Alerte d'attaque** : le défenseur connecté choisit entre jouer la bataille lui-même ou laisser l'IA jouer. Sans réponse au bout de 30 secondes, l'IA joue à sa place.
- ✅ **Pas de limite de temps par tour** (12/11, remplace le chrono d'une minute) : un tour se résout quand les deux joueurs ont donné leurs ordres.
- ✅ **Bataille en suspens** (12/11) : on peut quitter une bataille en cours et y revenir plus tard. Si un joueur s'absente, la bataille reste en suspens ; l'autre peut retourner en ville et même jouer d'autres batailles pendant ce temps.
  - **Un joueur qui ne revient pas avant 48 h perd la bataille.** ❓ En guerre, c'est différent (règle à fixer).
  - **Contre un autre joueur**, la bataille ne bloque pas le reste du jeu : les armées restent libres. **Contre un tyran** (IA), les armées engagées sont bloquées jusqu'à la fin de la bataille.
- ✅ **Seuil de la bataille rangée** : la bataille rangée se joue **dès 500 hommes** (changé le 10/11, avant 300), sur une carte plus petite quand les armées sont petites (500 contre 500 est le premier palier, débloqué par les 3 joueurs en même temps que le cadeau des mentors). En dessous de 500 hommes, les combats se règlent automatiquement (même formule de puissance, courte scène de résultat).
- ✅ **Taille de la carte selon l'effectif** (validé temporairement) : de 500 à 999 hommes, environ 1 km × 0,7 km ; de 1 000 à 2 999 hommes, environ 2 km × 1,3 km ; à partir de 3 000 hommes, la grande carte de 3 km × 2 km. Les tailles définitives seront fixées par Claude en simulant des parties, une fois tous les paramètres réglés.
- ✅ **Distances réelles sur toutes les cartes** : vision, vitesses et portées ne changent pas sur une petite carte. Une petite carte est simplement vue de plus près (la caméra zoome pour qu'elle remplisse l'écran comme la grande).
- ✅ **Hommes clés d'une petite armée** : un sous-général dirige 500 hommes minimum, donc une petite armée en a peu ou pas. Avant la bataille, le joueur choisit lui-même les hommes clés qui lui manquent parmi ses personnages : chacun prend la tête d'une unité (10 hommes minimum). Ces hommes clés n'ont pas le droit d'entrer dans le quartier général : ils doivent rester sur le terrain avec leurs hommes. La limite reste de 5 actions par tour.
- ✅ **Rappel, guerrier mystique** : il est homme clé, sauf s'il est placé dans la garde rapprochée du général (il ne compte plus comme homme clé et perd son attaque spéciale).
- ✅ **Progression rapide** : les armées doivent atteindre 500 hommes très vite, pour pouvoir jouer des batailles rangées dès la première soirée.
- ✅ **Répartition libre** : une armée se divise comme on veut entre les sous-généraux (par exemple 1 000 hommes pour l'un et 500 pour deux autres).
- ✅ **Effectif d'un sous-général** : 500 hommes minimum, 5 000 maximum.
- ✅ **Garde du quartier général** : ni minimum ni maximum imposés. Un minimum limiterait les actions, un maximum empêcherait les sièges.
- ✅ **Garde rapprochée** : le général est toujours accompagné de 3 soldats, uniquement destinés à le défendre et impossibles à séparer de lui. On ne peut tuer le général qu'une fois ces 3 soldats morts. La barre de vie du général est donc réduite en conséquence.
  - N'importe quel personnage peut faire partie de la garde rapprochée, y compris les 2 guerriers mystiques. On la compose avant la bataille.
  - Un guerrier mystique placé dans la garde rapprochée ne compte plus comme homme clé, et il ne peut pas utiliser son attaque spéciale.
- ✅ **Sous-généraux** : n'importe quel personnage peut être sous-général.
- ✅ **Effet de leader hiérarchique** : l'effet de leader ne s'applique qu'aux soldats placés en dessous dans la hiérarchie. Celui du général touche tout le monde, celui d'un sous-général uniquement son armée, et celui du chef d'une unité uniquement les membres de l'unité.
- ✅ **Unités** : on peut créer une unité, une petite armée indépendante de moins de 1 000 hommes.
- ✅ **Chef d'unité** : n'importe quel personnage peut diriger une unité, mais les généraux sont les meilleurs pour ça.
- ✅ **Taille d'une unité** : 10 hommes minimum, moins de 1 000.
- ✅ **Deux types de généraux** :
  - **Les stratèges** : plus de possibilités stratégiques (formations, effets…).
  - **Les combattants** : plus forts, et capables d'attaquer plus durement avec leur armée.
- ✅ **Le chef d'une unité est un homme clé** (il vaut 1 point).
- ✅ **Limite d'actions par tour** : on ne peut pas faire agir tous ses hommes clés à chaque tour (par exemple, avec 10 hommes clés, seulement 5 actions par tour).
- ✅ **La limite d'actions est la même pour tout le monde** : le vrai général, c'est le joueur. Elle ne change que si l'effet d'un général le prévoit (par exemple : « Contrairement aux règles du jeu, votre général peut décider d'un mouvement supplémentaire »).
- ✅ **5 actions maximum par tour.** Avec moins de 5 hommes clés, on ne peut faire agir que ceux qu'on a (par exemple, 4 actions avec 4 hommes clés).
- ✅ Pas de prototype papier : on teste directement sur PC.
- ✅ **Actions possibles d'un homme clé** (liste à compléter, le système doit être versatile) :
  - se déplacer (et attaquer en entrant dans une zone ennemie) ;
  - se replier ;
  - changer de formation ;
  - utiliser son attaque spéciale ;
  - transférer des hommes vers une autre armée ou le quartier général ;
  - créer une unité ;
  - attendre en défense ;
  - poser des pièges (avec l'aide d'un architecte) ;
  - construire des bâtiments sur le champ de bataille (avec l'aide d'un architecte) ;
  - utiliser une stratégie qui dépend de la composition de l'armée (par exemple, lever un nuage de poussière s'il y a des chevaux dans l'armée).
- ✅ **Deux types d'ordres** :
  - **ordres rapides** (changer de formation, lancer une stratégie, transférer des hommes, utiliser une attaque spéciale) : on peut en faire un et se déplacer dans la même action ;
  - **ordres lourds** (construire, poser un piège, créer une unité) : ils prennent toute l'action.
- ✅ **Construction et pièges** : pendant une construction ou la pose d'un piège, toute l'armée est étourdie jusqu'à la fin des travaux. La durée dépend du niveau de la construction et du niveau de l'architecte.
- ✅ **Constructions et pièges des architectes** (validés le 12/11). Peu d'éléments, tout médiéval. Une construction se fait là où se trouve l'armée. Chiffres indicatifs.
  - **Durée = temps de construction** : nombre de tours pendant lesquels l'armée est immobilisée.
  - **Chaque construction a un effet et des points de vie (PV)** : elle reste jusqu'à la fin de la bataille, sauf si l'ennemi fait tomber ses PV à 0 (engins de siège, flèches enflammées, attaques au corps à corps).
  - **Un piège** reste caché jusqu'à ce qu'une armée ennemie passe dessus : il se déclenche **une seule fois** puis disparaît.

  | Construction | Temps de construction | Effet |
  |---|---|---|
  | **Palissade** (ligne de pieux) | 1 tour | défense +30 % pour l'armée derrière, face aux attaques de face ; les charges ne passent pas |
  | **Fossé** | 2 tours | l'ennemi qui le traverse est ralenti (vitesse −50 %) et perd son bonus de charge |
  | **Tour de guet** | 2 tours | vision étendue autour d'elle, révèle les embuscades proches |
  | **Pont de fortune** | 2 tours | permet de traverser une rivière hors du gué |
  | **Camp fortifié** (architecte de haut niveau) | 3 tours | autour du quartier général : défense du QG +50 %, soins plus rapides |

  | Piège (invisible pour l'ennemi) | Temps de pose | Effet |
  |---|---|---|
  | **Chausse-trappes** | 1 tour | la cavalerie qui passe perd des hommes et son bonus de charge |
  | **Fosse camouflée** | 2 tours | l'armée qui tombe dedans perd des hommes et reste étourdie un tour |
  | **Éboulement** (sur une pente) | 2 tours | déclenché quand une armée passe en contrebas : grosses pertes |

  - **Contres** : les éclaireurs et les espions repèrent les pièges à courte portée ; les engins de siège détruisent vite les constructions ; les flèches enflammées brûlent la palissade et la tour de guet.
  - **Limite** : un architecte peut faire un nombre limité de constructions et de pièges par bataille (piste : 3), selon son niveau. Le niveau débloque aussi les constructions les plus fortes.
  - **Ingénieur** : il ne construit pas de défenses, il s'occupe des machines (engins de siège, rupture de barrage).
- ✅ **Amélioration des troupes (hors bataille)**, sans abuser et en restant **médiéval** (12/11) : peu d'éléments, pour ne pas surcharger le jeu.
  - la cavalerie peut devenir des **chars de guerre** (chars antiques et médiévaux tirés par des chevaux, pas de chars d'assaut) ;
  - les archers débloquent les **flèches enflammées** (et peut-être une ou deux autres flèches spéciales, pas plus) ;
  - toutes les troupes peuvent obtenir de **meilleurs équipements** (armures, armes, boucliers), par paliers.
- ✅ **Organiser ses armées** (12/11) : depuis Aubagne, un bouton permet d'organiser ses armées. On peut préparer **plusieurs armées types** et choisir celle qu'on veut avant chaque guerre ou bataille.
  - On crée **autant d'escouades, d'armées, de groupes, d'unités et de soldats uniques** qu'on veut.
  - **Chaque personnage se place où on veut**, et chaque personnage sur la carte est un élément de jeu. Exemples : des médecins au milieu des guerriers pour soigner sur place, ou dans de petits groupes à cheval qui vont de troupe en troupe pour que tout le monde soit soigné ; pareil pour les architectes, les ingénieurs, etc.
  - Les **économistes** servent surtout en ville.
- ✅ **Structure d'une armée** : le général est le cœur de l'armée. Il a des sous-généraux, qui dirigent chacun un certain nombre d'hommes.
- ✅ **Points de vie de l'armée** : le général vaut 3 points ; chaque sous-général, chef d'unité et guerrier mystique vaut 1 point (un guerrier mystique vaut toujours 1 point). Un joueur qui tombe à 0 point perd la bataille.
  - ✅ **Une armée détruite** (écrasée ou dispersée) **= son sous-général tombé** : le joueur perd 1 point (choix de Mathieu, 9/11/2026). Le général, lui, ne tombe que si son quartier général est pris (garde, puis 3 gardes rapprochés, puis ses PV).
- ✅ **Quartier général** : le général a un quartier général, invisible pour l'adversaire. Pour le voir, il faut envoyer des éclaireurs, ou avoir des soldats assez proches. Le quartier général peut se déplacer, mais lentement.
- ✅ **Le général reste dans son quartier général.** Certains généraux ont une aptitude qui leur permet d'en sortir (par exemple Kanki pour la ruse, ou Souvorov pour rejoindre la bataille).
- ✅ **Défense du quartier général** : le général a une barre de vie bien plus grande que les autres, et des soldats restent forcément au quartier général pour le protéger. Il peut résister un temps à une attaque trop nombreuse, mais pas longtemps.
- ✅ **Hommes clés** : le général, les sous-généraux, les chefs d'unité et les guerriers mystiques (2 guerriers mystiques maximum par général). C'est tout.
- ✅ **Qui peut être une troupe** (Ayoub, 30/11) :
  - **Un général non guerrier** (profil Stratège) ne peut **jamais** être une troupe : il est seulement **dirigeant** (grand général, général ou chef d'unité).
  - **Les 7 Sous les Cieux, Khalid et Žižka** sont un cas spécial : ils peuvent aussi servir de **troupe**, et ils ont alors la puissance d'un **guerrier mystique**.
  - **Les généraux guerriers** (profil Guerrier) peuvent être une troupe ; pour les légendaires, leurs stats sont à peine inférieures à celles des guerriers mystiques.
  - Les **guerriers mystiques**, les **soldats d'élite** et les **rares** peuvent être une troupe.
- ✅ **Détacher une unité en pleine bataille** : on peut détacher un groupe pour en faire une unité ; **n'importe qui** peut être à sa tête. Les généraux non guerriers laissés au camp peuvent rejoindre ces unités pour les diriger.
- ✅ **Actions** : chaque homme clé peut réaliser 1 action par tour, dans la limite d'actions par tour.
- ✅ **Mort d'un sous-général** : ses hommes perdent la raison et sont étourdis pendant un temps (durée en tours à fixer). Ensuite, le joueur choisit de les renvoyer au quartier général ou de les envoyer dans une autre armée, et répartit le nombre d'hommes comme il veut.
- ✅ **Déroulement d'un tour** (12/11) : un tour, c'est le moment où un joueur joue (puis vient le tour de l'autre).
  1. **Début du tour** : les jauges d'Aura montent, les effets qui durent « X tours » perdent 1 tour, les armées étourdies comptent leur tour.
  2. **Les actions** (5 au maximum, une par homme clé) : le joueur les joue **une par une, dans l'ordre qu'il veut**. Chaque action se règle tout de suite : l'ordre rapide (formation, stratégie, attaque spéciale) s'applique, puis l'armée se déplace ; si elle entre au contact d'une armée ennemie, le **premier choc** se calcule immédiatement.
  3. **Les marches longues** continuent seules, sans utiliser d'action.
  4. **Fin du tour** : tous les combats déjà au contact (où le joueur est engagé) se calculent une fois, puis les vivres sont consommés et les soignants remettent des hommes sur pied.
  - **Rien ne s'annule pendant le tour de l'adversaire** : un effet qui protège d'une stratégie ou d'une attaque se prépare à l'avance (« la prochaine stratégie lancée contre lui ne marche pas »).
- ✅ **Le calcul des pertes** (12/11, version lente demandée par Ayoub, réglée par simulation, chiffres à affiner) : à égalité, une bataille ne se gagne pas en fonçant ; il faut **réfléchir** (flancs, formations, terrain, stratégies, effets) pour faire la différence.
  - **Valeur d'un soldat** selon les lettres de sa troupe : en attaque A = 1,3 · B = 1,1 · C = 0,9 · D = 0,6 ; en défense A = 1,6 · B = 1,3 · C = 1,1 · D = 0,9.
  - **À chaque combat**, l'armée A fait perdre à l'armée B : **1,5 % × hommes de A × (ATK de A ÷ DEF de B)²**, bonus compris, puis ±10 % de hasard. Les deux armées frappent en même temps. Le carré rend chaque avantage très payant.
  - **Repères** (1 000 contre 1 000, par combat) :

  | Situation | Pertes de l'un | Pertes de l'autre |
  |---|---|---|
  | Égalité (même troupe, sans bonus) | 7 à 15 | 7 à 15 |
  | Un camp a +30 % (ATK et DEF) | 4 | 12 |
  | Attaque de flanc (×1,3) | 7 | 12 |
  | Attaque de dos (×1,6) | 7 | 18 |
  | Dos + 30 % de bonus | 4 | 31 |
  | Cavalerie lourde qui charge de l'infanterie légère | 7 | 77 |

  - **Durée** : à égalité, personne ne gagne (près de 300 tours) : c'est le **ravitaillement** qui oblige à bouger. Avec +30 %, il faut environ 85 tours ; en combinant flanc et bonus, environ 35 tours.
  - **Écrasement** : au **premier choc**, si une armée est **2,5 fois plus forte** que l'autre (force = hommes × racine de ATK × DEF, bonus compris), elle l'écrase d'un coup. Ça reste rare (environ 6 % des combats).
  - **Armée dispersée, selon l'END** : une armée tient tant qu'elle reste organisée, et c'est l'**END de son homme clé** qui décide. Elle est dispersée (détruite, son homme clé tombe) quand il lui reste moins de **15 % − END ÷ 100** de ses hommes de départ (2 % au minimum). END 200 → 13 % ; END 500 → 10 % ; END 850 → 6,5 % ; END 1 000 → 5 %.
- ✅ **Les chiffres qui manquaient** (12/11, proposés par Claude, à régler par simulation) :
  - **Flanc et dos** (catégorie Situation) : de flanc, attaque ×1,3 ; de dos, ×1,6. Une armée prise de flanc ou de dos **se retourne au bout de 2 tours** face à son principal assaillant (sauf le carré, qui n'a ni flanc ni dos).
  - **Charge** (premier choc seulement) : cavalerie lourde ×1,5, cavalerie légère et coin ×1,3 ; +20 % en plus en descente. Les pieux, la palissade, la phalange de face et les chausse-trappes l'annulent.
  - **Tir des archers** : même calcul que le corps à corps (1,5 % × archers × (ATK ÷ DEF)²), à portée (150 m, +30 % depuis une colline). La cible ne riposte pas, sauf si elle a aussi des archers à portée.
  - **Ravitaillement** : chaque camp part avec des vivres pour **60 tours pour 1 000 hommes** (2 000 hommes → 30 tours ; 500 → 120). Sans vivres, chaque armée perd **2 % de ses hommes par tour**. En simulation, deux armées parfaitement égales ne peuvent pas tenir au-delà d'environ 130 tours : il faut agir avant.
  - **Jauge d'Aura** : elle va de 0 à 100. Elle monte de **Aura ÷ 300 par tour**, ×1,5 quand l'armée du personnage combat, +10 quand un homme clé ennemi tombe. Une Aura de 800 remplit la jauge en 25 à 37 tours : 1 ou 2 attaques spéciales par bataille, comme prévu.
  - **Recharge des stratégies** : **10 tours**, 1 tour de moins par tranche de 200 d'INT du général (INT 800 → 6 tours).
  - **Mort d'un sous-général** : ses hommes sont étourdis **2 tours**.
- ✅ **Ni moral ni fatigue** (règle déjà fixée, section 6) : aucun effet ne parle de fuite, de moral ou de fatigue. Une armée se bat à 100 % jusqu'à être dispersée.
- ✅ **Étourdi** (12/11) : une armée ou un personnage étourdi **ne peut rien jouer pendant X tours** (ni bouger, ni ordre). S'il est attaqué, le combat se calcule quand même, avec **DEF −10 %**.
- ✅ **Se battre en personne** (12/11) : les stats ATK, DEF et END d'un personnage servent dans trois cas :
  - **L'END de l'homme clé** décide quand son armée est dispersée (voir plus haut).
  - **Les guerriers mystiques**, qui se battent toujours en personne. Chaque combat, il fait perdre **14 % × ATK ÷ DEF de la troupe adverse** hommes ; il a **END** points de vie ; l'armée lui retire **3,7 % × hommes × ATK de la troupe ÷ (sa DEF ÷ 1 000)** points de vie (chiffres corrigés par Claude le 12/11 en codant le prototype : avec 3 % et 30 %, un guerrier mystique ne tenait pas un seul combat ; réglage de départ : ATK et END = 0,45 × sa force, DEF 900). Les flèches ne lui font que 30 % de leurs dégâts. Un combat contre un guerrier mystique dure 10 à 30 tours.
  - **Le combat du quartier général** : quand la garde du QG est tombée, le général et ses 3 gardes rapprochés se battent avec leurs propres stats, de la même façon.
  - Partout ailleurs, un personnage ne se bat pas « en personne » : ses effets s'appliquent à **l'armée ou l'unité qu'il mène**.
- ✅ **Les guerriers mystiques n'ont pas tous la même force : elle suit leur légende** (12/11). Leurs stats sont réglées pour qu'ils battent seuls environ ce nombre de fantassins lourds sans bonus (à ajuster) :

  | Force | Guerriers mystiques |
  |---|---|
  | environ 2 000 | Lü Bu (le plus fort), Hou Ken, le Chevalier squelette |
  | 1 500 à 1 900 | Achille, Guan Yu, Livaï, Musashi |
  | 1 200 à 1 300 | Kojirō, Benkei, Kyoukai, Thorfinn |
  | 1 000 à 1 100 | Ragnar, Vercingétorix, Jeanne d'Arc, Bruce Lee, Muhammad Ali, Cristiano Ronaldo, Messi |

- ✅ **Météo et nuit** (12/11) :
  - **La météo change pendant la bataille** : elle est tirée au hasard au début, puis peut changer (piste : une chance sur 8 à chaque tour). Soleil, pluie, froid ou brouillard.
  - **Le brouillard** est plus fréquent et plus épais **sur les collines et les montagnes** : vision −50 % en plaine, −75 % en hauteur.
  - **La pluie** : tirs −20 %, et elle crée de la **boue près des forêts** (et dans les zones basses) : les soldats y sont ralentis (vitesse −30 %), et la boue reste quelques tours après la pluie.
  - **Le froid** : vitesse −10 %.
  - **Jour et nuit** : 8 tours de jour, puis 4 tours de nuit, et ainsi de suite. La nuit, la vision de tous est réduite de moitié. La stratégie « Attaque de nuit » reste possible de jour (elle crée une nuit locale d'un tour), et elle est plus forte la nuit.
- ✅ **Soldats affichés** : 1 soldat à l'écran pour 2 hommes (réglable). La bannière affiche toujours l'effectif réel.
- ✅ **Échelle (réglable)** :
  | Réglage | Valeur |
  |---|---|
  | Taille d'un soldat au zoom normal | environ 24 pixels de haut |
  | Échelle du terrain | 1 pixel = 20 cm (une ferme ≈ 100 pixels) |
  | Agrandissement des soldats | environ ×2,5 par rapport au terrain |
  | Taille de la carte | 3 km × 2 km, soit 15 000 × 10 000 pixels (environ 8 écrans de large et 9 de haut) |
  | Régiment de 1 000 hommes | 500 soldats affichés, un bloc d'environ 240 × 400 pixels |
- ✅ **Navigation** : la carte est plus grande que l'écran. On la fait défiler en faisant glisser la souris, avec les bords de l'écran ou les flèches du clavier. Une mini-carte permet de se repérer et de s'y rendre en un clic.
- ✅ **Taille de la carte** : le terrain est immense par rapport aux armées. Chaque camp commence loin de l'autre, pour que l'exploration, les éclaireurs et les embuscades aient un sens.
- ✅ **Trois niveaux de zoom** : de près (soldats en grand, environ 30 pixels ou plus), tactique (le secteur autour de ses armées), stratégique (toute la carte, les armées deviennent des bannières).
- ✅ **Vision à l'échelle réelle** (valeurs de départ, à ajuster pendant les tests) :
  | Qui | Distance de vision |
  |---|---|
  | Régiment | 300 m (environ un écran autour de lui) |
  | Éclaireur | 700 m |
  | Quartier général | 200 m |
  | Espion | 300 m, et repère les armées cachées dans les forêts et les ruines jusqu'à 150 m |
  | Depuis une colline | +50 % |
  | Dans une forêt | 50 m |
- ✅ **Se cacher** : une armée dans une forêt est invisible de l'extérieur, sauf pour un ennemi à moins de 50 m (ou un espion à moins de 150 m). Une armée derrière une crête est invisible tant que l'ennemi n'a pas de vue dégagée. Un nuage de poussière rend une armée difficile à repérer pendant un tour.
- ✅ **Le relief a une physique** : une carte des hauteurs détermine les pentes. Les pentes ralentissent la montée, donnent un bonus aux charges en descente, augmentent la portée des archers en hauteur, et bloquent la vue. Les falaises sont infranchissables.
- ✅ **Le terrain est prioritaire sur les soldats** : chaque zone de la carte est paramétrée (praticable ou non, vitesse, bonus de défense, couverture, blocage de la vue). Les soldats ne traversent pas les bâtiments ni les rochers. Dans une forêt, ils passent sous les arbres et sont cachés par le feuillage. L'affichage respecte la profondeur (ce qui est devant passe devant).
- ✅ **Carte de bataille assemblée** : la carte n'est pas une image unique. Le code l'assemble (sol, relief, rivière, forêts, rochers, bâtiments) à partir de pièces générées dans le style de référence, avec une caméra qui se déplace et zoome. La carte peut être différente à chaque bataille.
- ✅ **Rendu des armées sur le champ de bataille** : une armée est affichée sous forme de blocs de 100 soldats vus de haut (image réaliste découpée). Une armée de 1 500 hommes = 15 blocs ; quand elle perd des hommes, on retire des blocs.
  - **Blocs denses** = formation serrée (phalange, tortue, carré, mur de boucliers) : plus solide au corps à corps, plus vulnérable aux flèches, plus lente.
  - **Blocs clairsemés** = formation lâche (en marche, ordre dispersé) : plus rapide, moins touchée par les flèches, plus fragile face à une charge.
  - **Marche** : le bloc glisse, les rangs ondulent légèrement avec un décalage (effet de pas), de la poussière se lève, et le bloc pivote pour changer de direction.
  - Les joueurs se distinguent par leurs bannières (pas de recoloration des soldats).
- ✅ **Formations** : les armées peuvent prendre des formations, selon celles que maîtrisent leurs généraux et sous-généraux. Elles fonctionnent en pierre-feuille-ciseaux : chacune a une force et une faiblesse.
- ✅ **Liste des formations** (validée le 11/11). Les chiffres sont indicatifs : ils seront réglés par simulation.

  | Formation | Troupes | Effets | Forte contre | Faible contre |
  |---|---|---|---|---|
  | **Ligne** (de base) | toutes | aucun | — | — |
  | **Colonne de marche** | toutes | vitesse +30 %, attaque et défense −20 % | — | tout, surtout les embuscades |
  | **Ordre dispersé** | infanterie légère, archers, éclaireurs | flèches reçues −50 %, vitesse +10 %, défense au corps à corps −20 %, charges reçues ×1,3 | archers | cavalerie |
  | **Phalange** | infanterie (piques, lances) | de face : défense +30 %, attaque +10 %, les charges ne marchent pas ; vitesse −30 % ; flancs et dos plus vulnérables | cavalerie de face | archers, attaques de flanc |
  | **Mur de boucliers** | infanterie (boucliers) | défense +40 %, attaque −20 %, vitesse −40 % | infanterie, charges | coin, archers |
  | **Tortue** | infanterie (boucliers) | flèches reçues −70 %, défense +20 %, attaque −40 %, vitesse −50 % ; bonus pour attaquer un quartier ou un rempart (sièges) | archers | infanterie au corps à corps (elle frappe peu) |
  | **Carré** | infanterie | pas de flanc ni de dos (tout compte comme de face), défense +20 % contre la cavalerie, vitesse −60 %, flèches reçues +50 % | cavalerie, encerclement | archers |
  | **Coin** | infanterie ou cavalerie | attaque +30 % (percée), défense −20 % | mur de boucliers, ligne | croissant, attaques de flanc |
  | **Croissant** | infanterie (armée plus nombreuse) | attaque +20 %, prend l'ennemi de flanc automatiquement s'il est moins nombreux, défense du centre −20 % | coin, ligne | cavalerie (ailes minces) |
  | **Volées** | archers | attaque à distance +20 %, défense −10 % | formations serrées et lentes | cavalerie, ordre dispersé |
  | **Légion** (manipules, cohortes) | infanterie | petits bonus partout (attaque et défense +10 %), changement de formation plus rapide, meilleure en terrain accidenté ; aucune grosse faiblesse | phalange en terrain accidenté | cavalerie lourde en masse |
  | **Ordre oblique** | toutes | une aile renforcée (attaque +40 % de ce côté), l'autre aile recule (défense −30 % de l'autre côté) | ligne, armée qui s'étire | armée qui attaque l'aile faible |
  | **Double enveloppement** (Cannes) | infanterie + cavalerie sur les ailes | encercle l'ennemi : attaque de flanc et de dos sur tout le front, pertes ennemies très lourdes ; demande un centre discipliné et une cavalerie supérieure sur les ailes, sinon le centre cède | presque tout, si les conditions sont réunies | coin qui perce le centre, cavalerie ennemie supérieure |
  | **Tercio** (armes à feu, DLC éventuel) | piques + arquebuses | défense contre la cavalerie comme la phalange, plus tir à distance | cavalerie, infanterie | artillerie, armées plus mobiles |

  - **Le cycle principal** : la cavalerie bat les archers et l'ordre dispersé ; la phalange et le carré battent la cavalerie ; les archers battent les formations serrées et lentes ; la tortue bat les archers ; le coin perce le mur et la ligne ; le croissant enveloppe le coin. Historiquement, aucune formation n'a dominé pour toujours : chacune a trouvé son contre.
  - ✅ **Qui les maîtrise** : **tous les généraux maîtrisent les formations de base** (ligne, colonne, ordre dispersé). Certains maîtrisent des **formations spéciales**, selon leur **niveau et/ou leur histoire**. **Les formations les plus fortes** (double enveloppement, ordre oblique…) **sont réservées aux généraux les plus forts**. Idées : Alexandre (phalange, coin), Léonidas (phalange), Hannibal (croissant, double enveloppement), Épaminondas et Frédéric le Grand s'ils entrent au jeu (ordre oblique), Scipion et César (légion), César et Scipion (tortue), Knut et Harald Hardrada (mur de boucliers), Napoléon (carré, colonne), Gengis Khan et Subötaï (volées à cheval).
  - **Changer de formation** est un ordre rapide (règle déjà fixée).
  - Le « marteau et l'enclume » d'Alexandre (l'infanterie bloque, la cavalerie frappe de flanc) n'est pas une formation : il ira dans les stratégies ou les liens.
- ✅ **Liste des stratégies** (validée le 11/11). Une stratégie est un **ordre rapide**. Chiffres indicatifs, à régler par simulation.

  | Stratégie | Condition | Effet | Exemple historique | Contre |
  |---|---|---|---|---|
  | **Embuscade** | armée cachée (forêt, crête) | la première manche frappe ×1,5 et l'ennemi ne peut pas changer de formation ce tour-là | Hannibal au lac Trasimène (217 av. J.-C.), Teutobourg (9 apr. J.-C.) |
  | **Nuage de poussière** | cavaliers dans l'armée | l'ennemi ne voit plus le nombre exact de soldats, mais une **fourchette** (ex. « entre 600 et 1 400 ») ; plus le nuage est efficace (nombre de cavaliers, INT du général), plus la fourchette est large | les Mongols traînaient des branches derrière leurs chevaux |
  | **Flèches enflammées** | archers du niveau voulu | tir +30 %, met le feu à une forêt ou à un bâtiment (la zone brûle quelques tours) | sièges de l'Antiquité et du Moyen Âge |
  | **Fausse retraite** | cavalerie | l'armée recule ; si l'ennemi la poursuit, il perd sa formation et prend un contre-coup ×1,5 | les Mongols, les Normands à Hastings (1066) |
  | **Marteau et enclume** | deux armées : une qui tient de face, une qui charge de flanc ou de dos le même tour | bonus de flanc ou de dos renforcé | Alexandre à Gaugamèles (331 av. J.-C.) |
  | **Tir en retraite** (tir parthe) | archers à cheval | tir sans entrer au contact, puis l'armée s'éloigne | les Parthes à Carrhes (53 av. J.-C.) |
  | **Dos à la rivière** | armée adossée à une rivière | attaque +30 %, mais impossible de se replier | Han Xin à la bataille de la rivière Jing (205 av. J.-C.) |
  | **Rupture de barrage** | rivière sur la carte + ingénieur | les armées dans le gué ou au bord perdent beaucoup d'hommes, le gué devient infranchissable quelques tours (version simplifiée : l'eau monte et change de couleur, pas de vraie simulation de l'eau) | Han Xin à la rivière Wei (204 av. J.-C.) |
  | **Feux trompeurs** | n'importe quelle armée | crée de fausses armées (leurres) visibles par l'ennemi pendant quelques tours | Hannibal et les bœufs aux torches (217 av. J.-C.) |
  | **Ville vide** | quartier général | l'ennemi qui voit le QG le croit piégé : il hésite (ses armées proches perdent un tour) | Zhuge Liang (légende des Trois Royaumes) |
  | **Pieux** | archers | les charges contre eux ne marchent pas pendant quelques tours | les archers anglais à Azincourt (1415) |
  | **Attaque de nuit** | n'importe quelle armée | vision de tous réduite pendant un tour, l'ennemi surpris ne peut pas changer de formation | courante dans l'histoire |
  | **Désinformation** | espion | l'ennemi voit de fausses positions de vos armées pendant un tour | espions de toutes les époques |
  | **Terre brûlée** | n'importe quelle armée, sur son propre terrain | une zone devient impraticable ; sur la carte du monde, l'ennemi qui la traverse perd des hommes faute de nourriture | Vercingétorix (52 av. J.-C.), Koutouzov (1812) |

  - **Qui peut les utiliser** : comme les formations, certaines sont accessibles à tous si l'armée remplit la condition (embuscade, nuage de poussière, pieux, attaque de nuit) ; les autres sont des **stratégies spéciales** maîtrisées par certains généraux selon leur niveau et leur histoire (ex. Hannibal : feux trompeurs ; Zhuge Liang : ville vide ; Alexandre : marteau et enclume ; Gengis Khan et Subötaï : fausse retraite, tir en retraite ; Koutouzov : terre brûlée).
  - **Usage limité** : une stratégie a un temps de recharge (10 tours, raccourci par l'INT du général : voir « Les chiffres qui manquaient ») ou un nombre d'usages par bataille. L'**INT** renforce aussi l'effet.
  - ✅ **Chaque stratégie a au moins un contre** (colonne « Contre ») : certains jouent automatiquement (éclaireurs, espions, INT du général, formation), d'autres dépendent des choix du joueur (ne pas poursuivre, ne pas rester dans le gué, garder une réserve).
- ✅ **Courbe progressive** : plus l'écart de puissance grandit, plus les pertes deviennent déséquilibrées, jusqu'à l'écrasement (pas de paliers brutaux).
- ✅ **Hasard** : ±10 % sur le résultat d'un affrontement.
- ✅ **Pas de mort définitive pour les soldats** : les hommes sont liés à leurs lieux de vie (la population des quartiers). Un soldat tombé au combat n'est pas perdu : il est indisponible pendant un certain temps, puis il revient. Ça évite qu'un joueur plus nombreux gagne des batailles en boucle contre un adversaire qui n'a pas eu le temps de se refaire.
- ✅ **Stat de soin** : chaque soignant a une stat de soin, qui correspond au nombre de soldats qu'il remet sur pied par tour pendant la bataille. Ces hommes reviennent dans leur régiment.
- ✅ **L'hôpital (lieu majeur)** soigne immédiatement les personnages importants (généraux, personnages rares), même pendant une guerre, et soigne progressivement les soldats, même pendant les guerres.
- ✅ **Deux niveaux d'indisponibilité** : les « tombés » sont indisponibles **3 h**, les « blessés » **1 h**. Les soignants remettent une partie des blessés sur pied pendant la bataille, et l'infirmerie ou l'hôpital raccourcit les durées. Proportions tombés / blessés à régler à l'équilibrage.
- ✅ **Le terrain dépend du type d'unité** : chaque type a un terrain favori et un terrain difficile.

  | Unité | Terrain favori | Terrain difficile |
  |---|---|---|
  | Cavalerie | Plaine (×1,3) | Forêt et marais (×0,6), montagne (×0,7) |
  | Infanterie | Forêt et ruines (×1,2) | Marais (×0,8) |
  | Archers | Colline (×1,3, et portée plus longue) | Forêt (×0,7) |

- ✅ **Attaques spéciales** : elles viennent uniquement des généraux et des guerriers mystiques.
  - Deux types : le **coup de grâce** (proposé quand l'attaque peut mathématiquement achever l'ennemi, par exemple la charge de Souvorov seul contre une armée) et l'**effet** (un bonus ou un effet sur le champ de bataille).
  - Chaque général a l'un **ou** l'autre. Les **Grands Généraux Sous les Cieux ont les deux** : c'est ce qui les distingue sur le terrain.
  - Chaque attaque a des conditions de déclenchement, ou une jauge si elle n'en a pas.
  - Pas d'animation propre à chaque général pour les attaques spéciales.
  - ✅ **Précisions** (proposées par Claude, validées le 12/11) :
    - **La jauge d'Aura** : elle se remplit un peu à chaque tour, plus vite quand l'armée du personnage combat, inflige ou subit des pertes, ou quand un homme clé ennemi tombe. Plus l'**Aura** du personnage est haute, plus elle monte vite. Pleine, elle permet l'attaque spéciale (ordre rapide), puis elle se vide. En pratique : 1 ou 2 attaques par bataille.
    - **Les conditions** (pour les attaques sans jauge) : tirées de l'histoire du personnage, utilisables **une fois par bataille** quand la condition est remplie. Exemples : Hannibal quand une armée ennemie est encerclée ; Léonidas quand son armée tient avec moins d'hommes que l'ennemi ; Khalid quand l'ennemi est plus nombreux.
    - **Le coup de grâce** : le jeu le propose quand l'armée visée est assez affaiblie pour être achevée d'un coup (rapport de force suffisant). L'armée visée est détruite d'un coup, comme un écrasement. Il ne peut pas viser directement un général dans son quartier général.
    - **L'effet** : un bonus ou un malus pendant quelques tours. Exemples : toute l'armée attaque +30 % pendant 2 tours ; une armée ennemie est étourdie un tour ; des blessés sont remis sur pied ; une zone de la carte est révélée.
    - **Contre** : l'Aura du général ennemi réduit les effets qui le visent (malus, étourdissement).
- ✅ **Aperçu avant l'attaque** (validé le 12/11) : pas de chiffres exacts, seulement une estimation (« écrasant », « avantage », « équilibré », « désavantage », « suicide »), et seulement si l'armée ennemie est visible. Un espion rend l'estimation plus précise.
  - Un nuage de poussière rend l'estimation floue (fourchette du nombre d'ennemis).
  - **Contact par surprise** : si une armée entre dans une zone invisible et touche une armée ennemie qu'elle ne voyait pas, le combat se calcule normalement, mais **aucun mot n'est affiché avant** : le joueur ne devait pas savoir qu'il y avait une armée.
- ✅ **Le mouvement crée l'attaque** : entrer dans la zone d'une armée ennemie déclenche le combat. Selon l'angle (de face, de flanc, de dos), ça donne un affrontement de face, une attaque surprise, etc.
- ✅ **Brouillard de guerre** : une armée n'est visible que si elle est dans la portée visuelle de soldats adverses. Une armée cachée derrière une montagne ou une forêt reste invisible, même toute proche.
- ✅ **Placement de départ** : chaque joueur place ses forces où il veut, dans une large zone de sa moitié de la carte. Il a 59 secondes pour se placer.
- ✅ **Placement simultané et caché** : les deux joueurs se placent en même temps, chacun dans sa partie du terrain, sans voir le placement de l'adversaire. Les deux zones de départ sont séparées par un no man's land, pour que les quartiers généraux ne soient pas visibles des troupes adverses dès le début.
- ✅ **Enjeu d'une bataille** : si la bataille n'est pas amicale, le vainqueur remporte la mise ou l'objectif fixé. Une bataille amicale n'a pas d'enjeu.
- ✅ **Pas de nombre maximum de tours** (12/11) : une longue bataille peut faire partie du jeu.
  - ✅ **Ravitaillement** : chaque tour, les armées consomment de la nourriture ; **plus il y a de soldats, plus les vivres s'épuisent vite**. Sans vivres, elles perdent des hommes.
  - ✅ **Retraite générale, sous condition** : le joueur qui la demande doit la faire accepter par l'adversaire.
    - **Si l'adversaire accepte** : c'est la défaite du demandeur.
    - **S'il refuse** : la bataille continue. Elle se termine quand l'un des deux perd vraiment (tous ses hommes clés tombés), ou quand le demandeur ramène **tous ses soldats encore vivants** à son quartier général. Dans ce dernier cas, c'est une **défaite légère** : il perd la bataille (la mise) mais sauve ses hommes ; il est quand même pillé.
  - ✅ **Le blocage** (deux camps qui restent en défense indéfiniment) : réglé par le ravitaillement. Les vivres s'épuisent, d'autant plus vite que l'armée est grande, ce qui oblige à agir.
- ✅ **Champ de bataille à part** : la bataille rangée ne se joue pas autour d'un quartier. Les deux camps sont à égalité, chacun attaque et se défend (comme une petite guerre).
- ✅ **Pillage** (10/11) : le perdant d'une bataille se fait piller une partie de ses ressources (pas tout), en plus de la mise ou de l'objectif que remporte le vainqueur. Pas de pillage ni d'enjeu dans une bataille amicale.
- ✅ **Fin de bataille** (12/11) :
  - **Tombés ou blessés, selon le combat** : une armée écrasée ou achevée par un coup de grâce a surtout des **tombés** (indisponibles 3 h) ; des pertes progressives donnent surtout des **blessés** (1 h). Les soignants augmentent la part de blessés.
  - **Pillage selon l'écrasement** : une défaite serrée coûte peu, une défaite écrasante coûte plus. **Au maximum 25 % des ressources** peuvent être pillées, jamais la totalité (les banques et entrepôts protègent en plus une partie des réserves).
  - **XP** : tous les personnages engagés gagnent de l'XP, le vainqueur davantage. Bonus pour ceux qui ont fait tomber un homme clé ou lancé un coup de grâce.
- ✅ **XP** : en bataille rangée, même amicale, tout le monde gagne de l'XP.

## 9 bis (suite). Les combats contre les tyrans

- ✅ **Attaquer le quartier d'un tyran** (contrôlé par le jeu) se fait en **bataille rangée contre une IA**, pas en raid. Il faudra donc programmer une IA de bataille (gros chantier, tâche 224).
- ✅ En dessous de 500 hommes, les combats contre les tyrans se règlent automatiquement (section 9).
- ✅ **Les tyrans attaquent aussi d'eux-mêmes, de temps en temps** : un tyran voisin peut lancer une attaque contre un joueur (avec préavis), par exemple si le joueur est faible ou l'a provoqué.

## 9 ter. Le mode raid : ❌ supprimé (10/11)

- ❌ **Plus de mode raid façon Clash of Clans.** Les tyrans se combattent en bataille rangée contre une IA, et un joueur hors ligne est aussi remplacé par l'IA en bataille rangée. En dessous de 500 hommes, combat automatique.
- ✅ **Défenses et pièges du quartier** (tours, garnisons, pièges des architectes) : on les garde, avec un nouveau rôle (10/11) :
  - **source d'XP** : améliorer leur niveau rapporte de l'XP (on peut s'en servir pour « farmer » de l'XP) ;
  - **renfort de l'armée** : chaque tour, garnison, etc. **augmente le nombre d'hommes de l'armée ou sa puissance**.
- Ancien contenu, gardé pour mémoire :

> On reprend les mécaniques de Clash of Clans (pas ses noms ni ses visuels).
>
> - ✅ **La base** : le quartier du joueur, sur la vraie carte d'Aubagne. La maison du joueur joue le rôle de l'hôtel de ville.
> - ✅ **Défenses** : tours, garnisons et défenses du quartier, améliorables. Pas de murs.
> - ✅ **Pièges** : posés par les architectes, invisibles pour l'attaquant. On peut les placer sur les routes et sur les bâtiments.
> - ✅ **Placement** : le quartier suit la vraie ville, on ne déplace pas la maison ni les commerces. On place librement les défenses et les pièges.
> - ✅ **Déploiement** : l'attaquant fait entrer ses troupes par les bords du quartier (par exemple par les routes).
> - ✅ **Troupes autonomes** : une fois déployées, les troupes agissent seules (l'infanterie vise le bâtiment le plus proche, la cavalerie les défenses, les archers restent à distance). Le joueur choisit seulement le moment et l'endroit où il les fait entrer.
> - ✅ **Héros** : les généraux et guerriers mystiques qui participent au raid ont simplement de meilleures stats. Pas d'attaque spéciale en raid.
> - ✅ **Stratégies** (nuage de poussière, flèches enflammées…) : utilisables une fois par raid, comme des sorts.
> - ✅ **Durée** : 3 minutes.
> - ✅ **Étoiles** : une étoile à 50 % du quartier détruit, une étoile si la maison du joueur est détruite, une étoile à 100 %.
> - ✅ **Butin** : le vainqueur pille un pourcentage des ressources stockées dans le quartier.
> - ✅ **Protection, troupes indisponibles, défense hors ligne, réparation** : voir les règles déjà fixées (pas deux pillages d'affilée, pas de mort définitive, défenses automatiques, bâtiment endommagé improductif).
> - ✅ **Renforts** : les alliés (via les contrats de diplomatie) peuvent envoyer des troupes en renfort dans le quartier d'un ami.
> - ✅ **Replay et vengeance** : le défenseur peut revoir l'attaque et lancer une contre-attaque.
> - ❓ **Construire ses défenses** : transformer des bâtiments du quartier en tours ou en défenses, et faire apparaître des tours sur les routes (chantier à traiter).

## 10. Les guerres (long terme, façon CK3)

> ❌ **Retiré (Ayoub, 26/11)** : plus de guerres entre joueurs (voir « Le nouveau cadre » en haut). Section gardée pour mémoire, à reprendre seulement si un morceau sert contre les tyrans.

- ✅ **Conditions pour déclarer une guerre** (d'autres conditions pourront s'ajouter) :
  - un objectif important (une contrée, un trésor…) ;
  - au moins 2 parties prenantes ;
  - une mise : au minimum un personnage légendaire.
- ✅ **Déclaration** :
  1. le joueur 1 déclare la guerre, et son armée reste figée ;
  2. le défenseur ne peut pas refuser : il doit **accepter** ou **négocier** ;
  3. il a **48 h** pour répondre. Passé ce délai, la guerre démarre automatiquement.
- ✅ **Négociation** : le défenseur peut proposer des ressources, un quartier, un personnage ou un contrat. Si l'attaquant refuse, la guerre démarre.
- ✅ **Fins possibles** :
  - **paix** : personne ne gagne rien ;
  - **reddition** : le perdant perd ;
  - **défaite totale** : ses armées sont détruites.
- ✅ **Coût d'une guerre** : elle coûte des hommes et des ressources. Sans ressources, les soldats meurent progressivement. Les généraux et les soldats rares ne meurent pas : ils sont blessés jusqu'à la fin de la guerre.
- ✅ **Plusieurs guerres et alliances** : on peut être en guerre contre n'importe qui, et former des alliances avant ou pendant une guerre.
- ✅ **Gagner une guerre entre joueurs** : **prendre l'objectif** (le quartier ou le lieu visé), **ou tuer tous les chefs ennemis** (généraux et sous-généraux engagés).
- ✅ **Gagner une guerre contre l'IA (les tyrans)** :
  - si ce sont les joueurs qui ont déclenché la guerre : **réussir l'attaque** (prendre le quartier ou l'objectif du tyran) ;
  - si ce sont les joueurs qui subissent l'attaque : **vaincre le chef ennemi**.

## 11. La diplomatie

- ❌ **Contrats et alliances** : retirés (Ayoub, 26/11), les joueurs sont tous alliés.
- ❌ **Trahison comme quête secrète** : retirée (Ayoub, 26/11). La trahison n'existe plus que dans une bataille amicale (bouton « Trahison », voir « Le nouveau cadre » en haut).
- ✅ **Le journal** : chaque joueur peut publier un journal par jour. Pour la une, il écrit un **titre** et peut ajouter une **image (PNG ou JPG)** (Ayoub, 26/11).
- ✅ **Chat** entre joueurs.
- ✅ **Les messagers** (validés par Ayoub le 26/11 ; vient du lore : les antennes sont détruites, voir `LORE.md`) :
  - **Dans le jeu, tout message entre joueurs voyage à la vitesse d'un messager** sur les vraies routes : messages du chat, propositions de contrat, demandes de renfort, alertes à un allié (« je suis attaqué »). Le joueur qui reçoit est notifié à l'**arrivée** du messager, pas à l'envoi.
  - ✅ **Deux sortes de messagers** (Ayoub, 26/11 : pas de pigeon voyageur) : le **coureur** (gratuit, 6 km/h) et le **cavalier** (un peu d'argent, 20 km/h, débloqué avec l'écurie). À Aubagne, un cavalier met environ 5 à 20 minutes d'un quartier à l'autre.
  - ✅ **On peut aussi envoyer un messager à l'adversaire** (négociation, menace, demande de reddition…).
  - **Interception** : un messager qui passe près d'une armée ou d'un espion ennemi peut être intercepté (chance selon l'INT de l'espion). L'ennemi lit le message ; l'envoyeur l'apprend seulement si son relais de messagers est au niveau 8.
  - **Ses propres armées** : les ordres aux armées sur la carte restent immédiats (sinon le jeu devient trop lent).
  - **Pendant une bataille rangée** : un allié n'apprend la bataille qu'à l'arrivée du messager, puis ses renforts marchent jusqu'au bord de la carte (voir « Renforts »).
  - **Hors du jeu**, les joueurs peuvent évidemment se parler : la règle donne seulement un avantage à ceux qui s'organisent avant la guerre.

## 12. Les trésors et l'exploration

- ✅ Un trésor est un coffre trouvé quelque part. Il peut contenir des ressources, des personnages, des objets, des titres ou des bonus.
- ✅ **Pendant les parties**, un explorateur qui a la capacité Archéologue peut déterrer des trésors. Ces trésors peuvent **soigner**, **rendre plus fort temporairement**, ou même **faire apparaître un monstre qui aide son camp**.
- ❓ Où ils se trouvent exactement sur la carte, trésors uniques ou non.

## 13. Les références et les événements

- ✅ Toute la ville est représentée. Les références locales s'ajoutent au cas par cas.
- ✅ Les blagues entre amis seront ajoutées ensemble, plus tard.
- ✅ Des événements seront organisés.

## 14. La progression et la fin

- ✅ **Le but** : s'agrandir au maximum, prendre toute la carte et avoir des généraux.
- ✅ **Pas de gagnant ni de classement** (pour éviter que ça devienne toxique). À la place : des hauts faits, des titres, et le journal comme chronique de la partie.
- ✅ **Rééquilibrage** : une option **Game Master** permet de corriger un joueur qui écrase tout le monde.
- ✅ **Un joueur qui perd tout** repart avec sa maison, son quartier et ses personnages rares (c'est plus doux que CK3, où la partie s'arrête).
- ✅ **Nouveaux joueurs** : ils peuvent arriver en cours de partie, sur invitation.

## 15. L'interface et le visuel

- ✅ **Tous les onglets nécessaires** pour jouer agréablement.
- ✅ **Style** : un mélange de réalisme et de manga/anime.
- ✅ **Notifications** (« tu es attaqué ! »…).
- ❓ Ce qui est animé, le son et la musique.

## 16. L'administration

- ✅ **La création des personnages, l'équilibrage et les récompenses** sont gérés uniquement par le créateur du jeu et Claude.
- ✅ **Les outils d'admin** comprennent l'option Game Master et l'envoi de coffres (par exemple après un don à MSF).

---

## Prochaines étapes

On reprend les thèmes un par un pour remplacer les ❓ et valider les 💡. Thèmes bouclés : 1 à 7.

## De côté : DLC (époques suivantes, proposition du 11/11)

**Époque 2 : la poudre**. Ressource en plus : munitions.

| Troupe | ATK / DEF / vitesse | Conseillé | Déconseillé |
|---|---|---|---|
| **Arquebusier, mousquetaire** | A (courte portée) / D / C | derrière des piquiers (tercio), défendre, tirer en salves | corps à corps sans piques, troupes rapides (recharge lente) |
| **Fusilier à baïonnette** (fin de l'époque) | B / C / C | ligne, carré contre la cavalerie | artillerie, formations trop serrées |
| **Grenadier** | A contre les formations serrées / C / C | contre la phalange, la tortue, le carré, les bâtiments | ordre dispersé (peu de cibles) |
| **Dragon** (infanterie montée) | B / C / A | arriver vite, puis combattre à pied, tenir un point | charges contre de la cavalerie lourde |
| **Cuirassier, hussard** | A (charge) / B / A | flancs, poursuite, contre l'artillerie isolée | carrés, mitraille de l'artillerie |
| **Artillerie** (canons) | A (très longue portée) / D / D | contre les formations serrées et les bâtiments, depuis une colline | être exposée sans escorte, terrain accidenté |

**Époque 3 : les véhicules**. Ressource en plus : carburant.

| Troupe | ATK / DEF / vitesse | Conseillé | Déconseillé |
|---|---|---|---|
| **Fantassin moderne** | B / C / C | forêts, ruines, bâtiments, tenir un point | plaine face aux blindés |
| **Mitrailleur** | A (défense) / B / D | défendre un passage, briser une charge | avancer, artillerie et mortiers |
| **Moto, véhicule de reconnaissance** | C / D / A | éclairer, harceler, poursuivre | combat frontal |
| **Blindé, char d'assaut** | A / A / B | percer une ligne, plaine | forêts denses, ruines, marais, sans infanterie autour |
| **Mortier, artillerie lourde** | A (très longue portée) / D / D | contre les formations groupées et les bâtiments | être exposé sans escorte |

**Époque 4 : la magie**. Ressource en plus : mana. À définir plus tard (mages, créatures, monstres libérés par les trésors…).

- Lien avec le lore, si un DLC arrive : le soir de la faille, toutes les armes modernes de la ville sont tombées en poussière. Les époques 2 et 3 sont donc des armes à **reconstruire** (forger, fabriquer), pas à trouver. Faut-il une explication dans l'histoire (par exemple : la faille ne détruit que les armes qui existaient ce jour-là) ?
- Mélange des époques : un joueur à l'époque 2 garde ses troupes de l'époque 1 (on mélange les époques, règle déjà fixée).
