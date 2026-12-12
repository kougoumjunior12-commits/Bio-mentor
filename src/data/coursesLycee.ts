export const COURSES_LYCEE: Record<string, string> = {
  // === TRONC COMMUN (LYCÉE) ===
  'Tronc Commun (Lycée)::Écologie & Environnement::Sortie écologique et facteurs édaphiques et climatiques': `## 1. Définition complète et objectifs pédagogiques
L'**écologie** est la science qui étudie les relations entre les êtres vivants (la biocénose) et leur milieu de vie physico-chimique (le biotope). L'ensemble formé par le biotope et la biocénose constitue un **écosystème**.
Lors d'une étude de terrain, l'observation rigoureuse permet de mesurer comment les **facteurs abiotiques** (sol et climat) expliquent la répartition des espèces.

## 2. Explication étape par étape
1. **Délimiter une aire minimale d'étude** : sur le terrain (forêt, prairie, zone humide), on recense les espèces végétales sur des surfaces croissantes ($1\\,\\text{m}^2, 2\\,\\text{m}^2, 4\\,\\text{m}^2, 8\\,\\text{m}^2\\dots$) jusqu'à ce que le nombre d'espèces nouvelles n'augmente plus.
2. **Analyser les facteurs édaphiques (liés au sol)** :
   - **Texture** : proportions d'argile, de limon et de sable. Un sol sableux draine vite l'eau ; un sol argileux la retient fortement mais s'aère moins.
   - **Structure et porosité** : arrangement des particules formant des pores pour l'air et l'eau.
   - **pH et chimie** : sol acide ($pH < 7$), neutre ($pH \\approx 7$) ou basique/calcaire ($pH > 7$). Certaines plantes dites *calcicoles* aiment le calcaire, d'autres (*calcifuges*) le fuient.
   - **Humus et faune du sol** : matière organique décomposée par les bactéries, champignons et vers de terre.
3. **Mesurer les facteurs climatiques** : température, pluviométrie, éclairement (lux), vent et humidité relative de l'air. Ces variables déterminent le bilan hydrique et la durée de la photosynthèse.

## 3. Exemples concrets et généraux
- **Plante halophile sur un littoral salé** : seules des plantes capables de tolérer une forte concentration de sel dans le sol (comme la salicorne) survivent près de l'eau de mer, tandis que plus loin à l'intérieur des terres apparaissent des espèces non tolérantes au sel.
- **Mousses et fougères en sous-bois ombragé** : sous la canopée d'une forêt dense, l'éclairement est faible et l'humidité reste élevée ; ce microclimat favorise les fougères alors que les graminées de prairie dominent en plein soleil.
- **Rétention d'eau comparée entre sable et argile** : après une pluie identique, un sol sableux laisse rapidement s'infiltrer l'eau en profondeur (risque de sécheresse pour les racines superficielles), alors qu'un sol limono-argileux garde une réserve utile durable.

## 4. Tableau récapitulatif des facteurs du milieu

| Catégorie | Paramètre mesuré | Instrument / Méthode | Effet biologique principal |
| :--- | :--- | :--- | :--- |
| Édaphique | Texture (sable/limon/argile) | Tamisage & sédimentation | Perméabilité et réserve en eau |
| Édaphique | pH du sol | pH-mètre ou papier pH | Disponibilité des ions minéraux |
| Climatique | Température & Précipitations | Thermomètre, pluviomètre | Rythme métabolique et germination |
| Climatique | Éclairement | Luxmètre | Intensité de la photosynthèse |

## 5. Résumé clé & Question de vérification
**À retenir :** La répartition d'une espèce dans la nature n'est jamais due au hasard : elle résulte de sa **zone de tolérance** vis-à-vis des propriétés du sol (facteurs édaphiques) et du climat (facteurs climatiques).
**Question :** Pourquoi une plante calcifuge dépérit-elle lorsqu'on la transplante dans un sol riche en calcaire actif alors qu'elle reçoit la même quantité d'eau et de lumière ?`,

  'Tronc Commun (Lycée)::Écologie & Environnement::Flux de matière et d’énergie dans les écosystèmes': `## 1. Définition complète et objectifs pédagogiques
Dans tout écosystème, les êtres vivants sont reliés par des **relations trophiques** (alimentaires). Le **flux de matière** désigne la circulation cyclique des éléments chimiques (carbone, azote, eau) entre le milieu et les organismes, tandis que le **flux d'énergie** décrit le transfert unidirectionnel de l'énergie solaire captée puis dissipée sous forme de chaleur.

## 2. Explication étape par étape
1. **Producteurs primaires (autotrophes)** : les végétaux chlorophylliens et le phytoplancton utilisent l'énergie lumineuse pour transformer le $CO_2$ et l'eau minérale en matière organique (glucides, lipides, protéines).
2. **Consommateurs (hétérotrophes)** :
   - **Primaires ($C_1$)** : herbivores se nourrissant des producteurs.
   - **Secondaires ($C_2$) et tertiaires ($C_3$)** : carnivores et prédateurs.
3. **Décomposeurs** : bactéries et champignons qui minéralisent les cadavres, feuilles mortes et excréments en sels minéraux réutilisables par les plantes, fermant ainsi le **cycle de la matière**.
4. **Règle des 10 % pour l'énergie** : d'un maillon alimentaire au suivant, seule une fraction (~10 %) de l'énergie ingérée est convertie en nouvelle biomasse ; le reste est perdu par respiration cellulaire (chaleur) et déchets non assimilés.

## 3. Exemples concrets et généraux
- **Chaîne alimentaire aquatique** : Algues microscopiques (producteurs) $\\rightarrow$ Zooplancton ($C_1$) $\\rightarrow$ Petit poisson ($C_2$) $\\rightarrow$ Grand poisson prédateur ($C_3$). Il faut environ $1000\\,\\text{kg}$ de phytoplancton pour produire $100\\,\\text{kg}$ de zooplancton, $10\\,\\text{kg}$ de petits poissons et seulement $1\\,\\text{kg}$ de grand prédateur.
- **Chaîne alimentaire terrestre de prairie** : Herbe $\\rightarrow$ Criquet $\\rightarrow$ Grenouille $\\rightarrow$ Serpent $\\rightarrow$ Rapace. À chaque étape, les décomposeurs du sol recyclent la matière organique morte en nitrates et phosphates.

## 4. Tableau comparatif Matière vs Énergie

| Critère | Flux de matière | Flux d'énergie |
| :--- | :--- | :--- |
| Source de départ | Sels minéraux, $CO_2$, $H_2O$ | Énergie solaire (lumière) |
| Trajectoire | **Cyclique** (recyclée par décomposeurs) | **Ouvert / Unidirectionnel** (non recyclable) |
| Rendement par niveau | Conservation totale des atomes | Perte d'environ 90 % à chaque maillon |

## 5. Résumé clé & Question de vérification
**À retenir :** La matière tourne en boucle grâce aux producteurs et aux décomposeurs, alors que l'énergie traverse l'écosystème en sens unique et doit être sans cesse fournie par le Soleil.
**Question :** Pourquoi les chaînes alimentaires dépassent-elles rarement 4 ou 5 maillons consécutifs dans la nature ?`,

  'Tronc Commun (Lycée)::Écologie & Environnement::Équilibres naturels et préservation de la biodiversité': `## 1. Définition complète et objectifs pédagogiques
La **biodiversité** englobe la diversité des écosystèmes, la diversité des espèces et la diversité génétique au sein de chaque espèce. Un **équilibre naturel** est un état dynamique dans lequel les populations d'un écosystème s'autorégulent sans disparition brutale d'un maillon.

## 2. Explication étape par étape
1. **Autorégulation proie-prédateur** : si la population de proies augmente, les prédateurs disposent de plus de nourriture et se multiplient ; la prédation accrue fait ensuite baisser le nombre de proies, puis celui des prédateurs, maintenant un équilibre oscillant.
2. **Causes humaines de déséquilibre** :
   - **Destruction et fragmentation des habitats** (déforestation, urbanisation).
   - **Pollutions** (pesticides, métaux lourds, plastiques, eutrophisation des eaux par excès d'engrais azotés/phosphatés).
   - **Surexploitation** (surpêche, braconnage) et **espèces invasives**.
3. **Stratégies de préservation** : lutte biologique (utiliser un prédateur naturel plutôt qu'un pesticide chimique), aires protégées, restauration écologique et gestion durable des ressources.

## 3. Exemples concrets et généraux
- **Eutrophisation d'un lac** : un apport excessif d'engrais agricoles provoque une prolifération d'algues en surface ; quand elles meurent, leur décomposition par les bactéries consomme tout l'oxygène dissous de l'eau, provoquant la mort des poissons.
- **Lutte biologique en verger** : l'introduction de coccinelles permet d'éliminer les pucerons qui détruisent les jeunes pousses sans contaminer les sols ni tuer les insectes pollinisateurs.

## 4. Tableau récapitulatif des menaces et solutions

| Perturbation | Mécanisme d'impact | Solution durable |
| :--- | :--- | :--- |
| Pesticides non sélectifs | Bioaccumulation dans les chaînes trophiques | Lutte biologique ciblée |
| Rejets excessifs de nitrates | Eutrophisation et asphyxie aquatique | Épuration des eaux, agriculture raisonnée |
| Déforestation | Perte d'habitat et érosion des sols | Reboisement diversifié, réserves naturelles |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque espèce occupe une niche écologique précise ; préserver la biodiversité protège la stabilité des écosystèmes et les ressources vitales (eau potable, pollinisation, fertilité des sols).
**Question :** Quel est l'avantage écologique majeur de la lutte biologique par rapport aux insecticides chimiques à large spectre ?`,

  'Tronc Commun (Lycée)::Reproduction & Botanique::Reproduction sexuée chez les plantes à fleurs (Angiospermes)': `## 1. Définition complète et objectifs pédagogiques
Chez les **Angiospermes** (plantes à fleurs), la **reproduction sexuée** assure la formation de nouvelles plantes génétiquement variées grâce à la rencontre entre un gamète mâle (contenu dans le grain de pollen) et un gamète femelle (l'oosphère située dans l'ovule de la fleur).

## 2. Explication étape par étape
1. **Organisation de la fleur** :
   - **Pièces protectrices stériles** : sépales (calice) et pétales souvent colorés (corolle).
   - **Organes reproducteurs mâles (androcée)** : les **étamines** (filet + anthère produisant les grains de pollen).
   - **Organe reproducteur femelle (gynécée ou pistil)** : stigmate (capture du pollen), style et ovaire contenant un ou plusieurs **ovules**.
2. **Formation des cellules reproductrices** : par méiose puis mitoses, les anthères forment les grains de pollen (contenant 2 noyaux reproducteurs mâles) et l'ovule forme le **sac embryonnaire** à 7 cellules (dont l'oosphère et les 2 noyaux centraux).
3. **Double fécondation** (propre aux Angiospermes) : le tube pollinique traverse le style jusqu'à l'ovule. Un gamète mâle féconde l'oosphère $\\rightarrow$ **œuf principal (embryon 2n)** ; le second gamète mâle fusionne avec les noyaux centraux $\\rightarrow$ **œuf accessoire (albumen 3n, réserve nutritive)**.

## 3. Exemples concrets et généraux
- **Fleur de cerisier ou de pommier** : possède à la fois des étamines et un pistil (fleur hermaphrodite). Après double fécondation, chaque ovule devient une graine et la paroi de l'ovaire se transforme en fruit charnu.
- **Plant de maïs** : porte des fleurs mâles au sommet (panicule) et des fleurs femelles plus bas (épis avec soies réceptrices) sur le même pied (plante monoïque).

## 4. Tableau des organes floraux et de leur devenir

| Structure florale avant fécondation | Rôle reproducteur | Devenir après fécondation |
| :--- | :--- | :--- |
| Anthère de l'étamine | Produit les grains de pollen | Se dessèche et tombe |
| Ovule (avec sac embryonnaire) | Contient l'oosphère | Devient la **graine** |
| Ovaire du pistil | Protège les ovules | Devient le **fruit** |

## 5. Résumé clé & Question de vérification
**À retenir :** Les Angiospermes réalisent une **double fécondation** produisant à la fois l'embryon de la future plante et l'albumen nourricier de la graine.
**Question :** Quelle structure de la fleur donne naissance au fruit et quelle structure donne naissance à la graine ?`,

  'Tronc Commun (Lycée)::Reproduction & Botanique::Reproduction asexuée et multiplication végétative': `## 1. Définition complète et objectifs pédagogiques
La **reproduction asexuée** (ou **multiplication végétative**) permet à une plante mère de produire de nouveaux individus complets **sans fécondation** et sans graines, uniquement par division cellulaire (mitose) à partir d'un organe végétatif (tige, racine, bourgeon ou feuille). Tous les descendants forment un **clone** génétiquement identique à la plante mère.

## 2. Explication étape par étape
1. **Principe de la totipotence végétale** : contrairement à la plupart des cellules animales spécialisées, de nombreuses cellules végétales (notamment les méristèmes) peuvent se dédifférencier et régénérer racines, tiges et feuilles.
2. **Modes naturels** :
   - **Stolons** : tiges rampantes aériennes qui s'enracinent aux nœuds (fraisier).
   - **Rhizomes** : tiges souterraines horizontales portant des bourgeons (iris, bambou).
   - **Tubercules et bulbes** : organes de réserve souterrains émettant de nouvelles pousses (pomme de terre, oignon, tulipe).
3. **Techniques horticoles et agronomiques** :
   - **Bouturage** : placer un fragment de tige ou feuille dans un substrat humide pour induire des racines.
   - **Marcottage** : enfouir une branche encore reliée au pied mère jusqu'à son enracinement.
   - **Greffage** : unir un *greffon* (portant les qualités de fruit souhaitées) sur un *porte-greffe* (résistant aux maladies ou à la sécheresse).

## 3. Exemples concrets et généraux
- **Pomme de terre** : chaque « œil » d'un tubercule est un bourgeon capable de développer une tige feuillée et de nouveaux tubercules identiques à la variété d'origine.
- **Greffage d'arbres fruitiers** : greffer un rameau de poirier très productif sur un porte-greffe rustique combine un système racinaire robuste avec des fruits de haute qualité.

## 4. Tableau comparatif Multiplication végétative vs Reproduction sexuée

| Critère | Reproduction asexuée (végétative) | Reproduction sexuée (graines) |
| :--- | :--- | :--- |
| Mécanisme | Mitoses uniquement | Méiose + fécondation |
| Diversité génétique | Nulle (clones identiques) | Élevée (brassage génétique) |
| Rapidité de colonisation | Très rapide sur place | Dispersion à longue distance |

## 5. Résumé clé & Question de vérification
**À retenir :** La multiplication végétative conserve à l'identique les qualités d'une plante performante et permet de coloniser rapidement un milieu favorable.
**Question :** Quel risque présente une culture composée à 100 % de clones issus de multiplication végétative face à l'apparition d'un nouveau parasite ?`,

  'Tronc Commun (Lycée)::Reproduction & Botanique::Pollinisation, fécondation et formation des graines': `## 1. Définition complète et objectifs pédagogiques
La **pollinisation** est le transport des grains de pollen depuis les étamines jusqu'au stigmate d'un pistil. Elle précède la **germination du pollen**, la fécondation et la transformation de l'ovule en **graine** capable de survivre en vie ralentie puis de germer.

## 2. Explication étape par étape
1. **Types de pollinisation** :
   - **Directe (autopollinisation)** : pollen déposé sur le pistil de la même fleur.
   - **Croisée (allopollinisation)** : pollen transporté vers une autre fleur de la même espèce par le vent (*anémogame*), les insectes (*entomogame*), l'eau ou des animaux. Elle favorise la diversité génétique.
2. **Germination du grain de pollen et fécondation** : au contact d'un stigmate compatible, le grain de pollen absorbe de l'eau et émet un **tube pollinique** guidé chimiquement vers l'ovule pour accomplir la double fécondation.
3. **Maturation de la graine et dormance** : l'embryon (radicule, tigelle, gemmule) s'entoure de réserves (cotylédons ou albumen) et d'un **tégument** protecteur, puis se déshydrate fortement (vie ralentie) jusqu'à ce que l'eau, l'oxygène et une température favorable déclenchent la **germination**.

## 3. Exemples concrets et généraux
- **Fleurs entomogames (abeilles, papillons)** : pétales vivement colorés, parfum, nectar sucré et grains de pollen collants ou ornés qui adhèrent au corps de l'insecte.
- **Graines de haricot (dicotylédone)** : lors de la germination dans un coton humide, la graine gonfle par imbibition, déchire son tégument, émet d'abord la radicule vers le bas puis la tigelle qui puise l'énergie dans les deux cotylédons.

## 4. Tableau comparatif Pollinisation par le vent vs par les insectes

| Caractéristique de la fleur | Pollinisation par le vent (anémogame) | Pollinisation par les insectes (entomogame) |
| :--- | :--- | :--- |
| Pétales et nectar | Réduits ou absents | Grands, colorés, odorants, nectarifères |
| Grains de pollen | Très nombreux, légers, lisses | Moins nombreux, plus gros, adhérents |
| Exemples courants | Graminées (blé, maïs), chêne | Pommier, tournesol, sauge |

## 5. Résumé clé & Question de vérification
**À retenir :** Sans pollinisation efficace, il n'y a ni fécondation, ni graine, ni fruit ; une fois formée, la graine attend en vie ralentie le retour de l'eau, de l'oxygène et d'une température adaptée pour germer.
**Question :** Quels sont les trois facteurs externes indispensables pour qu'une graine mature sorte de sa vie ralentie et germe ?`,

  'Tronc Commun (Lycée)::Fondements du Vivant & Organisation Cellulaire::La cellule, unité structurale et fonctionnelle du vivant': `## 1. Définition complète et objectifs pédagogiques
La **cellule** est la plus petite unité structurale et fonctionnelle capable de réaliser toutes les fonctions du vivant (se nourrir, produire de l'énergie, se diviser, répondre aux signaux). Selon la **théorie cellulaire**, tout être vivant est composé d'une ou plusieurs cellules et toute cellule provient d'une cellule préexistante.

## 2. Explication étape par étape
1. **Trois éléments communs à toute cellule** :
   - Une **membrane plasmique** qui délimite la cellule et contrôle les échanges avec l'extérieur.
   - Un **cytoplasme** (cytosol aqueux riche en enzymes et nutriments).
   - Un **matériel génétique (ADN)** portant le programme d'instructions héréditaires.
2. **Cellule procaryote vs cellule eucaryote** :
   - **Procaryotes** (bactéries) : petite taille ($1\\text{ à }5\\,\\mu\\text{m}$), ADN libre dans le cytoplasme (pas de vrai noyau), absence d'organites entourés de membrane.
   - **Eucaryotes** (animaux, végétaux, champignons, protistes) : grande taille ($10\\text{ à }100\\,\\mu\\text{m}$), ADN enfermé dans un **noyau** à double enveloppe, présence d'organites spécialisés (mitochondries, réticulum endoplasmique, appareil de Golgi).
3. **Spécificités de la cellule végétale eucaryote** : paroi cellulosique rigide, grande vacuole centrale et **chloroplastes** permettant la photosynthèse.

## 3. Exemples concrets et généraux
- **Unicellulaire autonome (paramécie ou levure)** : une seule cellule assure à la fois la nutrition, la locomotion ou la respiration et la division.
- **Épiderme d'oignon vs épithélium buccal** : au microscope optique, les cellules d'oignon montrent une forme géométrique régulière grâce à leur paroi rigide, alors que les cellules animales ont des contours souples et arrondis.

## 4. Tableau comparatif des types cellulaires

| Structure | Procaryote (Bactérie) | Eucaryote animale | Eucaryote végétale |
| :--- | :--- | :--- | :--- |
| Noyau délimité | Non (nucléoïde) | Oui | Oui |
| Paroi cellulaire | Oui (peptidoglycane) | Non | Oui (cellulose) |
| Mitochondries | Non | Oui | Oui |
| Chloroplastes | Non | Non | Oui (cellules vertes) |

## 5. Résumé clé & Question de vérification
**À retenir :** Tout organisme vivant — bactérie, plante ou mammifère — repose sur le même plan fondamental : membrane, cytoplasme et ADN, avec une compartimentation poussée chez les eucaryotes.
**Question :** Citez deux structures observables dans une cellule végétale chlorophyllienne qui sont totalement absentes d'une cellule animale.`,

  'Tronc Commun (Lycée)::Fondements du Vivant & Organisation Cellulaire::Microscopie optique, observation des tissus et niveaux d’organisation': `## 1. Définition complète et objectifs pédagogiques
Le monde vivant s'organise selon une hiérarchie d'échelles emboîtées : **atome $\\rightarrow$ molécule $\\rightarrow$ organite $\\rightarrow$ cellule $\\rightarrow$ tissu $\\rightarrow$ organe $\\rightarrow$ système/appareil $\\rightarrow$ organisme**. Le **microscope optique** permet d'observer les cellules et les tissus invisibles à l'œil nu (limite de résolution $\\approx 0{,}2\\,\\mu\\text{m}$).

## 2. Explication étape par étape
1. **Principe du microscope optique** : une source lumineuse traverse un échantillon mince monté entre lame et lamelle. La lumière passe par l'**objectif** (ex : $\\times 4, \\times 10, \\times 40$) puis l'**oculaire** (ex : $\\times 10$).
2. **Calcul du grossissement total** : $G_{\\text{total}} = G_{\\text{objectif}} \\times G_{\\text{oculaire}}$. Avec un objectif $\\times 40$ et un oculaire $\\times 10$, l'image paraît $400$ fois plus grande.
3. **Préparation et coloration** : des colorants (bleu de méthylène pour le noyau, rouge neutre pour les vacuoles, vert de méthyle-iode) créent un contraste indispensable pour distinguer les structures transparentes.
4. **Passage cellule $\\rightarrow$ tissu $\\rightarrow$ organe** : un **tissu** regroupe des cellules semblables spécialisées dans une même fonction (tissu musculaire, tissu conducteur du xylème), et plusieurs tissus coopèrent dans un **organe** (cœur, feuille).

## 3. Exemples concrets et généraux
- **Observation d'une coupe de feuille** : on distingue l'épiderme protecteur, le parenchyme chlorophyllien qui réalise la photosynthèse et les vaisseaux conducteurs qui acheminent sève brute et sève élaborée.
- **Organisation du tube digestif** : l'estomac associe un tissu épithélial (sécrétion de sucs), un tissu musculaire lisse (brassage) et un tissu nerveux (régulation).

## 4. Tableau des échelles du vivant

| Niveau d'organisation | Exemple concret | Ordre de grandeur | Outil d'observation |
| :--- | :--- | :--- | :--- |
| Molécule | Protéine / ADN | $1\\text{ à }10\\,\\text{nm}$ | Microscopie électronique / Cryo-EM |
| Cellule eucaryote | Globule blanc, cellule foliaire | $10\\text{ à }100\\,\\mu\\text{m}$ | Microscope optique |
| Tissu / Organe | Feuille, cœur, muscle | $\\text{mm}$ à $\\text{cm}$ | Œil nu / Loupe binoculaire |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque niveau d'organisation acquiert des propriétés nouvelles grâce à la coopération des niveaux inférieurs ; au microscope optique, on multiplie toujours le grossissement de l'objectif par celui de l'oculaire.
**Question :** Quel est le grossissement total obtenu avec un oculaire $\\times 15$ et un objectif $\\times 40$ ?`,

  'Tronc Commun (Lycée)::Fondements du Vivant & Organisation Cellulaire::Nutrition des êtres vivants et besoins nutritifs essentiels': `## 1. Définition complète et objectifs pédagogiques
La **nutrition** regroupe l'ensemble des processus permettant à un organisme de se procurer la matière et l'énergie nécessaires pour grandir, réparer ses tissus et assurer ses fonctions vitales. On distingue les **autotrophes** (qui fabriquent leur matière organique à partir d'éléments minéraux) des **hétérotrophes** (qui doivent consommer de la matière organique déjà formée).

## 2. Explication étape par étape
1. **Besoins des végétaux chlorophylliens (autotrophes)** :
   - Eau et sels minéraux (ions nitrates $NO_3^-$, phosphates, potassium) absorbés par les poils absorbants des racines.
   - Dioxyde de carbone ($CO_2$) capté par les stomates des feuilles.
   - Lumière solaire comme source d'énergie.
2. **Besoins des animaux et de l'être humain (hétérotrophes)** :
   - **Macronutriments énergétiques et bâtisseurs** : glucides (carburant rapide), lipides (réserve et membranes), protéines (acides aminés bâtisseurs).
   - **Micronutriments et eau** : vitamines, oligo-éléments (fer, calcium, iode) et eau indispensable aux réactions biochimiques.
3. **Transformation et transport** : chez les animaux, la **digestion** découpe mécaniquement et enzymatiquement les macromolécules en nutriments solubles (glucose, acides aminés, acides gras) qui passent dans le sang par **absorption intestinale**.

## 3. Exemples concrets et généraux
- **Expérience de croissance végétale sans azote** : une jeune plante cultivée dans une solution complète pousse normalement, alors que privée d'azote ($NO_3^-$), sa croissance est bloquée et ses feuilles jaunissent car elle ne peut synthétiser ni acides aminés ni chlorophylle.
- **Action d'une enzyme digestive (amylase)** : dans la bouche, l'amylase salivaire découpe les longues chaînes d'amidon (non sucré) en maltose (sucre simple soluble).

## 4. Tableau des grands groupes de nutriments

| Nutriment | Rôle physiologique principal | Produit final après digestion |
| :--- | :--- | :--- |
| Glucides (amidon) | Source d'énergie cellulaire immédiate | Glucose et oses simples |
| Protéines | Construction des tissus, enzymes, anticorps | Acides aminés |
| Lipides | Réserve énergétique, bicouches membranaires | Acides gras et glycérol |
| Eau & minéraux | Milieu réactionnel et cofacteurs | Directement absorbables |

## 5. Résumé clé & Question de vérification
**À retenir :** Les plantes construisent la matière organique à partir du minéral grâce au Soleil, tandis que les animaux la digèrent en nutriments simples pour la réutiliser dans leurs cellules.
**Question :** Pourquoi les molécules alimentaires comme l'amidon ou les protéines doivent-elles être découpées en petites molécules avant de passer dans la circulation sanguine ?`,

  // === 1ÈRE BAC (LYCÉE) ===
  '1ère Bac (Lycée)::Communication Nerveuse & Hormonale::Propriétés du nerf et naissance du potentiel d’action': `## 1. Définition complète et objectifs pédagogiques
Le système nerveux assure une communication ultra-rapide par signaux électriques le long des **neurones** (dont les axones regroupés forment les nerfs). Un nerf possède deux propriétés fondamentales : l'**excitabilité** (capacité à répondre à un stimulus suffisant) et la **conductibilité** (capacité à propager le message sans atténuation).

## 2. Explication étape par étape
1. **Potentiel de repos ($\\approx -70\\,\\text{mV}$)** : au repos, l'intérieur de l'axone est chargé négativement par rapport à l'extérieur grâce à une répartition inégale d'ions ($K^+$ plus concentré dedans, $Na^+$ plus concentré dehors) entretenue par la **pompe $Na^+/K^+$ ATPase**.
2. **Seuil d'excitation et loi du tout ou rien** : si une stimulation atteint un seuil critique (ex : $-55\\,\\text{mV}$), un **potentiel d'action (PA)** naît sur un neurone isolé avec une amplitude maximale constante ; sinon rien ne part.
3. **Phases du potentiel d'action** :
   - **Dépolarisation rapide** (jusqu'à $+30\\,\\text{mV}$) : ouverture des canaux $Na^+$ voltage-dépendants $\\rightarrow$ entrée massive de $Na^+$.
   - **Repolarisation** : fermeture/inactivation des canaux $Na^+$ et ouverture des canaux $K^+$ voltage-dépendants $\\rightarrow$ sortie de $K^+$.
   - **Hyperpolarisation transitoire**, suivie d'une **période réfractaire** empêchant le message de revenir en arrière.
4. **Codage en fréquence** : sur un neurone isolé, plus le stimulus est intense, plus la **fréquence** (le nombre de PA par seconde) augmente ; sur un nerf entier, l'amplitude globale augmente aussi par **recrutement** de fibres nerveuses supplémentaires.

## 3. Exemples concrets et généraux
- **Toucher léger vs pression forte sur la peau** : une pression douce génère quelques potentiels d'action espacés par seconde dans le récepteur tactile ; une pression forte déclenche une salve très rapprochée vers le cerveau.
- **Fibres myélinisées vs amyéliniques** : la gaine de myéline permet une conduction **saltatoire** (le signal saute d'un nœud de Ranvier à l'autre) atteignant $100\\,\\text{m/s}$, contre $1\\,\\text{m/s}$ sans myéline.

## 4. Tableau récapitulatif des mouvements ioniques lors du PA

| Phase du potentiel d'action | État des canaux $Na^+$ | État des canaux $K^+$ | Variation du potentiel |
| :--- | :--- | :--- | :--- |
| Repos | Fermés | Canaux de fuite ouverts | Stable autour de $-70\\,\\text{mV}$ |
| Dépolarisation | **Ouverts** (entrée de $Na^+$) | Fermés | Monte vers $+30\\,\\text{mV}$ |
| Repolarisation | Inactivés / Fermés | **Ouverts** (sortie de $K^+$) | Redescend vers $-70\\,\\text{mV}$ |

## 5. Résumé clé & Question de vérification
**À retenir :** L'influx nerveux est une onde brève d'inversion électrique ($Na^+$ qui entre puis $K^+$ qui sort) dont l'intensité est codée en fréquence de potentiels d'action.
**Question :** Que se passerait-il pour la conduction du message nerveux si on bloquait chimiquement les canaux $Na^+$ voltage-dépendants d'un axone ?`,

  '1ère Bac (Lycée)::Communication Nerveuse & Hormonale::Transmission synaptique et intégration des messages nerveux': `## 1. Définition complète et objectifs pédagogiques
Une **synapse** est la zone de jonction spécialisée permettant à un neurone pré-synaptique de transmettre un message à une cellule post-synaptique (autre neurone ou fibre musculaire). Dans les synapses chimiques (les plus fréquentes), le signal électrique est converti en message chimique par un **neurotransmetteur**.

## 2. Explication étape par étape
1. **Arrivée du potentiel d'action** au bouton pré-synaptique $\\rightarrow$ ouverture de canaux $Ca^{2+}$ voltage-dépendants $\\rightarrow$ entrée de calcium.
2. **Exocytose** : le calcium déclenche la fusion des vésicules synaptiques avec la membrane et la libération du neurotransmetteur dans la **fente synaptique** ($\approx 20\\,\\text{nm}$).
3. **Fixation sur les récepteurs post-synaptiques** :
   - **Synapse excitatrice** (ex : acétylcholine, glutamate) : entrée de $Na^+$ $\\rightarrow$ **PPSE** (dépolarisation rapprochant du seuil).
   - **Synapse inhibitrice** (ex : GABA) : entrée de $Cl^-$ ou sortie de $K^+$ $\\rightarrow$ **PPSI** (hyperpolarisation éloignant du seuil).
4. **Sommation spatiale et temporelle** : le neurone post-synaptique additionne tous les PPSE et PPSI reçus simultanément ou successivement ; si la somme atteint le seuil au cône axonique, un nouveau PA est généré.

## 3. Exemples concrets et généraux
- **Jonction neuromusculaire** : la libération d'acétylcholine par le motoneurone sur la fibre musculaire déclenche systématiquement un potentiel d'action musculaire et la contraction.
- **Action d'un anesthésique ou toxine** : un antagoniste qui bloque les récepteurs post-synaptiques empêche le neurotransmetteur de se fixer et interrompt la transmission du signal nerveux.

## 4. Tableau comparatif Synapse excitatrice vs inhibitrice

| Type de synapse | Neurotransmetteur type | Mouvement ionique post-synaptique | Réponse générée |
| :--- | :--- | :--- | :--- |
| Excitatrice | Acétylcholine, Glutamate | Entrée de cations ($Na^+$) | PPSE (dépolarisation) |
| Inhibitrice | GABA, Glycine | Entrée de $Cl^-$ ou sortie de $K^+$ | PPSI (hyperpolarisation) |

## 5. Résumé clé & Question de vérification
**À retenir :** La synapse chimique impose un sens unique de circulation du message (du pré- vers le post-synaptique) et permet au neurone d'intégrer des signaux excitateurs et inhibiteurs.
**Question :** Pourquoi l'influx nerveux ne peut-il jamais traverser une synapse chimique à l'envers (du neurone post-synaptique vers le neurone pré-synaptique) ?`,

  '1ère Bac (Lycée)::Communication Nerveuse & Hormonale::Régulation de la glycémie par l’insuline et le glucagon': `## 1. Définition complète et objectifs pédagogiques
La **glycémie** est la concentration de glucose dans le sang (valeur normale à jeun : environ $0{,}8\\text{ à }1{,}1\\,\\text{g/L}$). Maintenir cette valeur constante malgré les repas et l'effort physique est un exemple parfait d'**homéostasie** assuré par voie **hormonale** grâce au pancréas endocrine et au foie.

## 2. Explication étape par étape
1. **Détection par les îlots de Langerhans du pancréas** :
   - Les **cellules $\\beta$** détectent toute hausse de la glycémie (hyperglycémie post-prandiale) et sécrètent de l'**insuline** dans le sang.
   - Les **cellules $\\alpha$** détectent toute baisse (hypoglycémie à jeun ou à l'effort) et sécrètent du **glucagon**.
2. **Action hypoglycémiante de l'insuline** : elle se fixe sur les récepteurs des cellules cibles (foie, muscles, tissu adipeux), stimule l'entrée du glucose dans les cellules, active sa mise en réserve sous forme de **glycogène** (glycogénogenèse) et bloque la libération de glucose par le foie.
3. **Action hyperglycémiante du glucagon** : agit principalement sur le **foie**, où il active la dégradation du glycogène en glucose (**glycogénolyse**) qui est libéré dans le sang.
4. **Rétrocontrôle négatif** : le retour de la glycémie à $\\approx 1\\,\\text{g/L}$ freine automatiquement la sécrétion hormonale correspondante.

## 3. Exemples concrets et généraux
- **Après un repas riche en glucides** : le glucose absorbé par l'intestin fait monter la glycémie vers $1{,}4\\,\\text{g/L}$ ; le pic d'insuline qui suit ramène la glycémie autour de $1\\,\\text{g/L}$ en moins de 2 heures.
- **Diabète de type 1 vs type 2** : dans le type 1, les cellules $\\beta$ sont détruites (absence d'insuline) ; dans le type 2, les tissus deviennent résistants à l'action de l'insuline.

## 4. Tableau comparatif Insuline vs Glucagon

| Hormone | Cellule sécrétrice | Condition de sécrétion | Effet principal sur le foie |
| :--- | :--- | :--- | :--- |
| Insuline | Cellules $\\beta$ du pancréas | Hyperglycémie ($> 1{,}1\\,\\text{g/L}$) | Active la glycogénogenèse (stockage) |
| Glucagon | Cellules $\\alpha$ du pancréas | Hypoglycémie ($< 0{,}8\\,\\text{g/L}$) | Active la glycogénolyse (libération) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'insuline (seule hormone hypoglycémiante) et le glucagon (hyperglycémiant) forment un système antagoniste à rétrocontrôle négatif qui maintient la glycémie autour de $1\\,\\text{g/L}$.
**Question :** Pourquoi une injection de glucagon est-elle inefficace si les réserves de glycogène du foie sont totalement épuisées ?`,

  '1ère Bac (Lycée)::Production de Matière Organique::Absorption de l’eau et des sels minéraux par les plantes': `## 1. Définition complète et objectifs pédagogiques
Pour réaliser la photosynthèse et se développer, une plante terrestre absorbe l'eau et les ions minéraux du sol grâce à la zone pilifère de ses racines. Ce mélange forme la **sève brute**, acheminée des racines jusqu'aux feuilles par les vaisseaux du **xylème**.

## 2. Explication étape par étape
1. **Surface d'échange racinaire** : les **poils absorbants** (prolongements unicellulaires de l'épiderme) multiplient considérablement la surface de contact avec la solution du sol.
2. **Mécanisme d'absorption de l'eau (Osmose)** : l'eau se déplace passivement du milieu le moins concentré (hypotonique : solution du sol) vers le milieu le plus concentré (hypertonique : vacuole du poil absorbant), puis de cellule en cellule jusqu'au cylindre central.
3. **Mécanisme d'absorption des sels minéraux** : les ions ($K^+, NO_3^-, PO_4^{3-}$) entrent soit par diffusion facilitée selon le gradient, soit le plus souvent par **transport actif** (consommant de l'ATP) contre le gradient de concentration.
4. **Ascension de la sève brute** : la **transpiration foliaire** au niveau des stomates crée une force d'aspiration (dépression) qui tire la colonne d'eau continue vers le haut grâce à la cohésion entre molécules d'eau.

## 3. Exemples concrets et généraux
- **Plante arrosée avec de l'eau très salée** : le sol devient plus concentré que les vacuoles des racines ; l'eau sort des cellules par osmose (**plasmolyse**), entraînant le flétrissement rapide de la plante.
- **Effet de l'aspiration foliaire** : une branche feuillée placée dans un tube coloré aspire le liquide beaucoup plus vite qu'une tige effeuillée.

## 4. Tableau des mécanismes d'entrée racinaire

| Élément absorbé | Mécanisme dominant | Besoin en ATP | Moteur principal |
| :--- | :--- | :--- | :--- |
| Eau ($H_2O$) | Osmose | Non (passif) | Différence de pression osmotique |
| Sels minéraux | Transport actif / canaux | Oui (souvent) | Pompes membranaires sélectives |

## 5. Résumé clé & Question de vérification
**À retenir :** L'eau entre par osmose dans les poils absorbants, les sels minéraux entrent sélectivement (souvent par transport actif) et l'évapotranspiration des feuilles aspire la sève brute jusqu'au sommet de l'arbre.
**Question :** Que se passe-t-il pour une cellule végétale plongée dans une solution beaucoup plus concentrée que son contenu vacuolaire ?`,

  '1ère Bac (Lycée)::Production de Matière Organique::Échanges gazeux chlorophylliens et photosynthèse': `## 1. Définition complète et objectifs pédagogiques
La **photosynthèse** est le processus biochimique par lequel les végétaux verts, les algues et les cyanobactéries captent l'énergie lumineuse pour absorber le $CO_2$ atmosphérique et l'eau, fabriquer des glucides (matière organique) et rejeter du dioxygène ($O_2$).

## 2. Explication étape par étape
1. **Échanges gazeux par les stomates** : la face inférieure des feuilles porte des milliers de **stomates**, petits orifices encadrés par deux cellules de garde qui s'ouvrent le jour pour laisser entrer le $CO_2$ et sortir l'$O_2$ et la vapeur d'eau.
2. **Bilan global de la photosynthèse** :
   $$6\\,CO_2 + 6\\,H_2O \\xrightarrow{\\text{Lumière + Chlorophylle}} C_6H_{12}O_6 + 6\\,O_2$$
3. **Facteurs limitants** : l'intensité photosynthétique augmente avec l'éclairement, la teneur en $CO_2$ et la température (jusqu'à un optimum thermique autour de $25\\text{–}30\\,^\\circ\\text{C}$), puis plafonne dès qu'un autre facteur devient limitant.
4. **Respiration vs Photosynthèse** : la plante respire en permanence (jour et nuit : absorbe $O_2$, rejette $CO_2$), mais à la lumière, la photosynthèse est bien plus intense que la respiration, d'où un rejet net d'$O_2$.

## 3. Exemples concrets et généraux
- **Plante aquatique (élodée) éclairée** : placée sous une lampe dans de l'eau enrichie en bicarbonate ($CO_2$ dissous), elle dégage un chapelet régulier de bulles d'$O_2$ ; si on éteint la lumière, le dégagement s'arrête aussitôt.
- **Culture sous serre enrichie en $CO_2$** : en augmentant légèrement la teneur en $CO_2$ et en maintenant une lumière suffisante, le rendement en fruits ou feuilles augmente nettement.

## 4. Tableau comparatif Photosynthèse vs Respiration végétale

| Paramètre | Photosynthèse | Respiration cellulaire |
| :--- | :--- | :--- |
| Moment | Uniquement à la lumière | Jour et nuit (en continu) |
| Gaz absorbé / rejeté | Absorbe $CO_2$, rejette $O_2$ | Absorbe $O_2$, rejette $CO_2$ |
| Bilan énergétique | Stocke l'énergie solaire en glucose | Libère l'énergie (ATP) du glucose |

## 5. Résumé clé & Question de vérification
**À retenir :** Les stomates régulent l'entrée du $CO_2$ nécessaire à la fabrication de matière organique à la lumière et la sortie de l'$O_2$ vital pour les organismes aérobies.
**Question :** Pourquoi une plante enfermée dans une pièce complètement obscure consomme-t-elle du dioxygène et rejette-t-elle du $CO_2$ ?`,

  '1ère Bac (Lycée)::Production de Matière Organique::Synthèse des glucides et rôle des pigments chlorophylliens': `## 1. Définition complète et objectifs pédagogiques
Les **pigments chlorophylliens** (chlorophylles *a* et *b*, caroténoïdes) localisés dans les membranes des **thylakoïdes** des chloroplastes sont les capteurs moléculaires capables d'absorber certaines longueurs d'onde de la lumière visible pour convertir l'énergie photonique en énergie chimique ($ATP$ et $NADPH$), utilisée ensuite pour synthétiser des glucides (amidon, saccharose).

## 2. Explication étape par étape
1. **Spectre d'absorption et couleur verte** : la chlorophylle absorbe fortement les radiations **bleues** ($\approx 430\\text{–}450\\,\\text{nm}$) et **rouges** ($\approx 640\\text{–}660\\,\\text{nm}$), mais réfléchit et transmet le **vert**, ce qui donne aux feuilles leur couleur.
2. **Phase photochimique (claire) dans les thylakoïdes** : la lumière excite les électrons de la chlorophylle, provoque la photolyse de l'eau ($2\\,H_2O \\rightarrow O_2 + 4\\,H^+ + 4\\,e^-$) et produit de l'$ATP$ et du pouvoir réducteur ($NADPH$).
3. **Phase chimique (sombre / cycle de Calvin) dans le stroma** : grâce à l'enzyme **RuBisCO**, l'$ATP$ et le $NADPH$, le $CO_2$ est fixé sur des sucres en $C_5$ pour former des trioses-phosphates puis du **glucose** et de l'**amidon**.
4. **Circulation de la sève élaborée** : les glucides synthétisés sont exportés vers les racines, bourgeons et fruits par les tubes criblés du **phloème**.

## 3. Exemples concrets et généraux
- **Expérience d'Engelmann (1882)** : des bactéries aérobies mobiles placées le long d'une algue verte éclairée par un spectre lumineux s'accumulent dans le bleu et le rouge, prouvant que ce sont les longueurs d'onde où l'$O_2$ est le plus produit.
- **Test à l'eau iodée sur feuille panachée** : seules les zones vertes contenant de la chlorophylle et exposées à la lumière se colorent en bleu-noir (présence d'amidon néoformé).

## 4. Tableau récapitulatif des deux phases de la photosynthèse

| Phase | Lieu dans le chloroplaste | Éléments consommés | Produits générés |
| :--- | :--- | :--- | :--- |
| Photochimique | Membrane des thylakoïdes | Lumière, $H_2O$, $ADP + P_i$, $NADP^+$ | $O_2$, $ATP$, $NADPH$ |
| Chimique (Calvin) | Stroma | $CO_2$, $ATP$, $NADPH$ | Glucides (glucose, amidon) |

## 5. Résumé clé & Question de vérification
**À retenir :** La chlorophylle capte la lumière bleue et rouge dans les thylakoïdes pour fabriquer $ATP$ et $NADPH$, qui servent dans le stroma à transformer le $CO_2$ en sucres.
**Question :** Pourquoi les feuilles éclairées uniquement par une lumière verte pure réalisent-elles une photosynthèse quasi nulle ?`,

  '1ère Bac (Lycée)::Phénomènes Géologiques & Cycles Biogéochimiques::Cycles du carbone et de l’azote dans la biosphère': `## 1. Définition complète et objectifs pédagogiques
Les **cycles biogéochimiques** décrivent la circulation permanente des éléments chimiques essentiels (carbone, azote) entre les réservoirs vivants (biosphère) et minéraux (atmosphère, hydrosphère, lithosphère).

## 2. Explication étape par étape
1. **Cycle du carbone** :
   - **Captation** : photosynthèse terrestre et océanique fixant le $CO_2$ atmosphérique ou dissous en matière organique et calcaires biogéniques ($CaCO_3$).
   - **Restitution** : respiration des organismes, décomposition microbienne, volcanisme et combustion des énergies fossiles (charbon, pétrole, gaz).
2. **Cycle de l'azote** : bien que le diazote ($N_2$) constitue $78\\,\\%$ de l'air, la plupart des organismes ne peuvent l'utiliser directement.
   - **Fixation biologique** : bactéries libres ou symbiotiques (ex : *Rhizobium* dans les nodosités des légumineuses) convertissant $N_2$ en ammoniac ($NH_3 / NH_4^+$).
   - **Nitrification** : bactéries du sol oxydant $NH_4^+$ en nitrites ($NO_2^-$) puis en **nitrates ($NO_3^-$)** assimilables par les plantes.
   - **Dénitrification** : bactéries anaérobies ramenant les nitrates en $N_2$ vers l'atmosphère.

## 3. Exemples concrets et généraux
- **Rotation des cultures avec des légumineuses (lentilles, trèfle, luzerne)** : leurs racines abritent des bactéries fixatrices d'azote qui enrichissent naturellement le sol en composés azotés pour la culture suivante.
- **Déséquilibre anthropique du carbone** : brûler en quelques décennies du pétrole formé sur des millions d'années augmente la concentration de $CO_2$ atmosphérique plus vite que les océans et forêts ne peuvent l'absorber.

## 4. Tableau comparatif des deux grands cycles

| Élément | Forme atmosphérique | Processus d'entrée dans le vivant | Acteurs microbiens clés |
| :--- | :--- | :--- | :--- |
| Carbone | $CO_2$, $CH_4$ | Photosynthèse | Décomposeurs (minéralisation) |
| Azote | $N_2$ ($78\\,\\%$ de l'air) | Fixation + nitrification en $NO_3^-$ | *Rhizobium*, bactéries nitrifiantes |

## 5. Résumé clé & Question de vérification
**À retenir :** Les micro-organismes (bactéries fixatrices, nitrifiantes, décomposeurs) sont les moteurs invisibles qui rendent l'azote et le carbone recyclables pour toutes les générations d'êtres vivants.
**Question :** Quel rôle jouent les bactéries symbiotiques des nodosités de légumineuses dans la fertilité des sols ?`,

  '1ère Bac (Lycée)::Phénomènes Géologiques & Cycles Biogéochimiques::Formation des roches sédimentaires et reconstitution des paléoenvironnements': `## 1. Définition complète et objectifs pédagogiques
Les **roches sédimentaires** se forment à la surface de la Terre par accumulation, compactage et cimentation de débris rocheux ou organiques. Grâce au **principe d'actualisme**, l'étude de leurs figures sédimentaires et grains permet de reconstituer les paysages anciens (paléoenvironnements : mers, fleuves, déserts, lagunes).

## 2. Explication étape par étape
1. **Érosion et altération** : l'eau, le vent, le gel et les racines fragmentent et dissolvent les roches préexistantes.
2. **Transport et triage** : les courants d'eau ou le vent déplacent les particules (galets, sables, argiles) ; plus le courant faiblit, plus les particules grossières se déposent tôt.
3. **Sédimentation** : dépôt en couches horizontales (**strates**) dans des bassins (lacs, deltas, océans).
4. **Diagenèse** : transformation du sédiment meuble en roche cohérente (grès, calcaire, argilite) par compaction sous le poids des couches supérieures et cimentation chimique.

## 3. Exemples concrets et généraux
- **Grains de quartz observés à la loupe** : des grains *émoussés-luisants* indiquent un transport prolongé dans l'eau (plage ou rivière), alors que des grains *ronds-mats* témoignent d'un transport éolien dans un désert de dunes.
- **Rides de courant et fentes de dessiccation** : préservées dans une strate de grès, elles prouvent qu'une eau peu profonde oscillait puis s'est évaporée à l'air libre.

## 4. Tableau des roches sédimentaires et milieux associés

| Type de roche | Origine principale | Exemple | Milieu de dépôt typique |
| :--- | :--- | :--- | :--- |
| Détritique | Débris de roches érodées | Conglomérat, grès, argile | Rivière, delta, bassin marin |
| Chimique | Précipitation de sels dissous | Sel gemme (halite), gypse | Lagune soumise à évaporation |
| Biochimique | Squelettes et coquilles calcaires | Calcaire coquillier, craie | Mer chaude peu profonde |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque strate sédimentaire conserve l'empreinte des conditions physiques et biologiques qui régnaient lors de son dépôt.
**Question :** Quelle observation microscopique sur des grains de quartz permet de distinguer un ancien sable de plage d'un ancien sable de dune désertique ?`,

  '1ère Bac (Lycée)::Phénomènes Géologiques & Cycles Biogéochimiques::Fossiles stratigraphiques et histoire de la vie sur Terre': `## 1. Définition complète et objectifs pédagogiques
Un **fossile** est une trace ou reste minéralisé d'un être vivant ancien conservé dans une roche sédimentaire. On distingue les **fossiles de faciès** (indicateurs de milieu) des **fossiles stratigraphiques** (indicateurs d'âge relatif des couches géologiques).

## 2. Explication étape par étape
1. **Critères d'un bon fossile stratigraphique** :
   - Évolution rapide (existence limitée à une période géologique courte).
   - Grande répartition géographique (permet de comparer des couches très éloignées).
   - Abondance permettant de le retrouver facilement.
2. **Principes de datation relative** :
   - **Superposition** : une couche inférieure est plus ancienne que celle qui la recouvre (sauf plissement renversé).
   - **Identité paléontologique** : deux couches éloignées contenant les mêmes fossiles stratigraphiques ont le même âge.
3. **Grandes ères de la vie** : Précambrien (premières cellules puis métazoaires), Paléozoïque (trilobites, sortie des eaux), Mésozoïque (ammonites, dinosaures, plantes à fleurs), Cénozoïque (essor des mammifères et oiseaux).

## 3. Exemples concrets et généraux
- **Trilobites et Ammonites** : les trilobites caractérisent l'ère primaire (Paléozoïque) puis disparaissent lors de la grande crise Permien-Trias ; les ammonites caractérisent l'ère secondaire (Mésozoïque) jusqu'à leur extinction il y a $66\\text{ millions d'années}$.
- **Coraux fossiles** : ce sont des fossiles de faciès ; ils vivent sur de longues périodes mais exigent une mer chaude, claire, salée et peu profonde.

## 4. Tableau comparatif Fossile stratigraphique vs Fossile de faciès

| Type de fossile | Durée de vie de l'espèce | Répartition géographique | Renseigne principalement sur |
| :--- | :--- | :--- | :--- |
| Stratigraphique | Courte (évolution rapide) | Très large (océanique) | L'**âge relatif** de la strate |
| De faciès | Longue (peu évolutif) | Liée à un milieu précis | Les **conditions du milieu** passé |

## 5. Résumé clé & Question de vérification
**À retenir :** Les fossiles stratigraphiques servent de repères temporels universels pour dater les strates et reconstituer les grandes étapes d'apparition et d'extinction du vivant.
**Question :** Pourquoi un organisme ayant survécu presque inchangé pendant 300 millions d'années ne peut-il pas être un bon fossile stratigraphique ?`,

  // === 2ÈME BAC (LYCÉE) ===
  '2ème Bac (Lycée)::Consommation de la Matière Organique & ATP::Libération d’énergie emmagasinée dans la matière organique : glycolyse et respiration': `## 1. Définition complète et objectifs pédagogiques
La **respiration cellulaire** est la voie métabolique aérobie (en présence de dioxygène $O_2$) qui oxyde complètement le glucose en $CO_2$ et $H_2O$, permettant de synthétiser un grand nombre de molécules d'**ATP** (adénosine triphosphate), monnaie énergétique universelle de la cellule.

## 2. Explication étape par étape
1. **Glycolyse (dans le hyaloplasme, sans $O_2$)** : une molécule de glucose ($C_6H_{12}O_6$) est oxydée en **2 acides pyruviques (pyruvate, $C_3$)** avec un gain net de **$2\\,ATP$** et **$2\\,NADH,H^+$**.
2. **Oxydation du pyruvate et Cycle de Krebs (matrice mitochondriale)** : chaque pyruvate perd $1\\,CO_2$ et forme de l'**acétyl-CoA ($C_2$)**. Dans le cycle de Krebs, les carbones sont totalement oxydés en $CO_2$, générant des transporteurs réduits ($NADH,H^+$ et $FADH_2$) et $1\\,ATP$ (ou $GTP$) par tour.
3. **Chaîne respiratoire et phosphorylation oxydative (membrane interne mitochondriale)** :
   - Les coenzymes réduits cèdent leurs électrons aux complexes respiratoires jusqu'à l'accepteur final ($O_2$, réduit en $H_2O$).
   - L'énergie libérée pompe des protons $H^+$ vers l'espace intermembranaire ; leur retour à travers l'**ATP synthase** (sphères pédonculées) phosphoryle l'$ADP$ en $ATP$.
4. **Bilan global** : environ **$36\\text{ à }38\\,ATP$** produits par molécule de glucose oxydée ($C_6H_{12}O_6 + 6\\,O_2 \\rightarrow 6\\,CO_2 + 6\\,H_2O + \\text{ATP}$).

## 3. Exemples concrets et généraux
- **Levures en milieu aéré (aérobiose)** : placées dans un bioréacteur oxygéné avec du glucose, elles consomment rapidement l'$O_2$, multiplient fortement leur biomasse grâce au rendement élevé en ATP et produisent du $CO_2$.
- **Effet d'un découplant mitochondrial ou du cyanure** : si la chaîne respiratoire est bloquée, l'oxydation du $NADH$ cesse, les mitochondries ne consomment plus d'$O_2$ et la production d'ATP chute brutalement.

## 4. Tableau bilan des étapes de la respiration cellulaire

| Étape | Localisation | Substrats clés | Produits énergétiques par glucose |
| :--- | :--- | :--- | :--- |
| Glycolyse | Hyaloplasme (cytosol) | Glucose | $2\\,\\text{Pyruvates} + 2\\,ATP + 2\\,NADH,H^+$ |
| Formation Acétyl-CoA + Krebs | Matrice mitochondriale | Pyruvate, $O_2$ indirect | $6\\,CO_2 + 2\\,ATP + 8\\,NADH,H^+ + 2\\,FADH_2$ |
| Phosphorylation oxydative | Crêtes (membrane interne) | $NADH,H^+$, $FADH_2$, $O_2$ | $H_2O + 32\\text{ à }34\\,ATP$ |

## 5. Résumé clé & Question de vérification
**À retenir :** La respiration commence dans le hyaloplasme par la glycolyse et s'achève dans les mitochondries, où l'oxygène joue le rôle d'accepteur final d'électrons pour produire jusqu'à 38 ATP par glucose.
**Question :** Quel serait le devenir du cycle de Krebs si une cellule ne disposait plus du tout de dioxygène pour réoxyder $NADH,H^+$ et $FADH_2$ ?`,

  '2ème Bac (Lycée)::Consommation de la Matière Organique & ATP::Fermentations lactique et alcoolique et bilan énergétique en ATP': `## 1. Définition complète et objectifs pédagogiques
La **fermentation** est une voie métabolique anaérobie (sans $O_2$) se déroulant intégralement dans le hyaloplasme. Elle dégrade partiellement le glucose après la glycolyse afin de régénérer le coenzyme oxydé $NAD^+$ indispensable au maintien de la production de $2\\,ATP$ par glycolyse.

## 2. Explication étape par étape
1. **Étape commune (glycolyse)** : $1\\,\\text{Glucose} \\rightarrow 2\\,\\text{Pyruvates} + 2\\,ATP + 2\\,NADH,H^+$.
2. **Fermentation lactique** (bactéries lactiques, fibres musculaires lors d'un effort très intense) : le pyruvate est directement réduit en **acide lactique** ($CH_3\\text{-}CHOH\\text{-}COOH$) en réoxydant $NADH,H^+$ en $NAD^+$. Aucun $CO_2$ n'est dégagé.
3. **Fermentation alcoolique** (levures en absence d'$O_2$) : le pyruvate subit une décarboxylation (libérant du **$CO_2$**) puis une réduction en **éthanol** ($C_2H_5OH$) en régénérant $NAD^+$.
4. **Comparaison du rendement** : $2\\,ATP$ par glucose en fermentation contre $36\\text{ à }38\\,ATP$ en respiration, car l'acide lactique et l'éthanol contiennent encore beaucoup d'énergie chimique non extraite.

## 3. Exemples concrets et généraux
- **Fabrication du yaourt** : les bactéries lactiques fermentent le lactose du lait en acide lactique ; l'acidification du milieu fait coaguler les protéines (caséines) du lait.
- **Levée du pain** : les levures boulangères consomment rapidement l'$O_2$ piégé dans la pâte puis passent en fermentation alcoolique ; les bulles de $CO_2$ font gonfler la mie et l'éthanol s'évapore à la cuisson.

## 4. Tableau comparatif Respiration vs Fermentations

| Critère | Respiration cellulaire | Fermentation lactique | Fermentation alcoolique |
| :--- | :--- | :--- | :--- |
| Condition en $O_2$ | Aérobie ($+ O_2$) | Anaérobie (sans $O_2$) | Anaérobie (sans $O_2$) |
| Résidus organiques | Aucun (minéraux : $CO_2, H_2O$) | Acide lactique | Éthanol + $CO_2$ |
| Bilan ATP / Glucose | **36 à 38 ATP** | **2 ATP** | **2 ATP** |

## 5. Résumé clé & Question de vérification
**À retenir :** La fermentation produit 18 fois moins d'ATP que la respiration, mais permet à une cellule de survivre et produire rapidement de l'énergie en absence d'oxygène.
**Question :** Pourquoi les molécules d'éthanol ou d'acide lactique traduisent-elles une oxydation incomplète du glucose ?`,

  '2ème Bac (Lycée)::Consommation de la Matière Organique & ATP::Contraction musculaire et couplage énergétique ATP-myosine': `## 1. Définition complète et objectifs pédagogiques
La **contraction musculaire** convertit l'énergie chimique de l'**ATP** en énergie mécanique (raccourcissement du muscle). Elle repose sur le glissement des filaments fins d'**actine** entre les filaments épais de **myosine** à l'intérieur de l'unité contractile élémentaire appelée **sarcomère**.

## 2. Explication étape par étape
1. **Structure du sarcomère** : délimité par deux **stries Z**, il contient une bande sombre centrale **A** (myosine + chevauchement d'actine) avec une zone médiane **H**, et deux demi-bandes claires **I** (actine seule).
2. **Couplage excitation-contraction** : un potentiel d'action musculaire provoque la libération massive d'ions **$Ca^{2+}$** par le réticulum sarcoplasmique. Le $Ca^{2+}$ se fixe sur la **troponine**, déplace la **tropomyosine** et démasque les sites de fixation de l'actine.
3. **Cycle chimio-mécanique ATP-myosine** :
   - La tête de myosine chargée en $ADP + P_i$ se fixe à l'actine (formation du pont actomyosine).
   - La libération de $P_i$ et d'$ADP$ provoque le pivotement de la tête de myosine, tirant l'actine vers le centre du sarcomère (raccourcissement des bandes I et H, bande A constante).
   - La fixation d'un **nouvel ATP** sur la myosine permet son détachement ; son hydrolyse réarme la tête pour un nouveau cycle.
4. **Voies de régénération de l'ATP** : immédiate (phosphocréatine), rapide anaérobie (glycolyse lactique) et durable aérobie (respiration mitochondriale).

## 3. Exemples concrets et généraux
- **Sprint court vs course d'endurance** : un sprint de 10 secondes utilise d'abord l'ATP stocké et la phosphocréatine puis la fermentation lactique ; un marathon repose principalement sur les fibres rouges riches en mitochondries utilisant la respiration.
- **Rigidité cadavérique** : après la mort, l'arrêt de synthèse d'ATP empêche le détachement des têtes de myosine liées à l'actine, bloquant les muscles en état rigide.

## 4. Tableau des voies énergétiques du muscle

| Voie métabolique | Vitesse de mise en jeu | Durée d'effort | Sous-produits |
| :--- | :--- | :--- | :--- |
| Phosphocréatine + ADP | Instantanée | Quelques secondes | Créatine |
| Fermentation lactique | Rapide (sans $O_2$) | 15 s à 2 min | Acide lactique (fatigue) |
| Respiration cellulaire | Plus lente (exige $O_2$) | Effort prolongé | $CO_2 + H_2O$ |

## 5. Résumé clé & Question de vérification
**À retenir :** Le $Ca^{2+}$ débloque l'accès de l'actine, puis l'hydrolyse de l'ATP fournit la force du pivotement des têtes de myosine tandis qu'un nouvel ATP est requis pour les détacher.
**Question :** Que deviennent respectivement les largeurs des bandes A, I et H lors du raccourcissement d'un sarcomère ?`,

  '2ème Bac (Lycée)::Information Génétique & Génie Génétique::Nature, structure et réplication semi-conservative de l’ADN': `## 1. Définition complète et objectifs pédagogiques
L'**ADN** (acide désoxyribonucléique) est le support moléculaire universel de l'information génétique. C'est une macromolécule en **double hélice** antiparallèle constituée de deux brins complémentaires de nucléotides, qui se duplique avant chaque mitose selon un mécanisme **semi-conservatif**.

## 2. Explication étape par étape
1. **Architecture chimique de l'ADN** : chaque nucléotide associe un sucre (**désoxyribose**), un groupement phosphate et une base azotée : Adénine ($A$), Thymine ($T$), Guanine ($G$) ou Cytosine ($C$).
2. **Complémentarité des bases (règle de Chargaff)** : les deux brins sont reliés par des liaisons hydrogène spécifiques : **$A$ s'apparie toujours avec $T$** (2 liaisons H) et **$C$ avec $G$** (3 liaisons H), d'où $A/T = 1$ et $C/G = 1$.
3. **Réplication semi-conservative (phase S de l'interphase)** :
   - L'**hélicase** sépare les deux brins parentaux au niveau des yeux de réplication.
   - L'**ADN polymérase** synthétise face à chaque brin parental un brin nouveau complémentaire, toujours dans le sens $5' \\rightarrow 3'$.
   - Chaque molécule fille finale possède exactement **un brin parental conservé et un brin néoformé** (prouvé par l'expérience historique de Meselson et Stahl avec l'azote lourd $^{15}N$).

## 3. Exemples concrets et généraux
- **Calcul de composition en bases** : si un segment d'ADN double brin contient $20\\,\\%$ d'adénine ($A$), il contient forcément $20\\,\\%$ de thymine ($T$), et les $60\\,\\%$ restants se partagent équitablement entre $30\\,\\%$ de $C$ et $30\\,\\%$ de $G$.
- **Conservation exacte au cours des générations** : une cellule souche se divisant des dizaines de fois transmet une copie fidèle de son génome grâce à l'activité de relecture de l'ADN polymérase.

## 4. Tableau récapitulatif des enzymes de la réplication

| Enzyme / Complexe | Fonction précise | Direction / Particularité |
| :--- | :--- | :--- |
| Hélicase | Ouvre la double hélice en rompant les liaisons H | Forme les fourches de réplication |
| Primase | Synthétise une courte amorce d'ARN | Indispensable au démarrage |
| ADN polymérase | Assemble les désoxyribonucléotides complémentaires | Sens $5' \\rightarrow 3'$ + correction d'erreurs |

## 5. Résumé clé & Question de vérification
**À retenir :** L'appariement strict $A\\text{-}T$ et $C\\text{-}G$ garantit que chaque brin parental sert de matrice exacte pour produire deux doubles hélices identiques, chacune mi-ancienne mi-nouvelle.
**Question :** Si la séquence d'un brin d'ADN matrice est $3'\\text{-}T\\,A\\,C\\,G\\,G\\,A\\text{-}5'$, quelle sera la séquence du brin néoformé complémentaire ?`,

  '2ème Bac (Lycée)::Information Génétique & Génie Génétique::Expression de l’information génétique : transcription et traduction': `## 1. Définition complète et objectifs pédagogiques
L'**expression génétique** est le mécanisme en deux étapes par lequel la séquence nucléotidique d'un gène (ADN) dirige la synthèse d'une **protéine** fonctionnelle : d'abord la **transcription** en ARN messager (ARNm) dans le noyau, puis la **traduction** en séquence d'acides aminés dans le cytoplasme.

## 2. Explication étape par étape
1. **Transcription (Noyau)** : l'**ARN polymérase** ouvre localement l'ADN et copie le brin transcrit en un brin d'**ARNm** complémentaire (où l'Uracile **$U$** remplace la Thymine $T$ face à $A$). Chez les eucaryotes, le pré-ARNm subit un **épissage** (élimination des introns non codants, soudure des exons).
2. **Code génétique** : système de correspondance universel, non chevauchant et redondant qui associe chaque **codon** (triplet de 3 nucléotides de l'ARNm) à un acide aminé précis (64 codons dont $AUG$ initiateur/Méthionine et 3 codons stop $UAA, UAG, UGA$).
3. **Traduction (Cytoplasme, sur les ribosomes)** :
   - **Initiation** : le ribosome se fixe sur le codon $AUG$ avec le premier **ARNt** (portant l'anticodon $UAC$ et la Méthionine).
   - **Élongation** : les ARNt successifs apportent l'acide aminé correspondant à chaque codon et forment des **liaisons peptidiques**.
   - **Terminaison** : l'arrivée sur un codon stop dissocie le complexe et libère la chaîne polypeptidique.

## 3. Exemples concrets et généraux
- **Effet d'une mutation ponctuelle** : remplacer une seule base dans l'ADN peut provoquer une mutation *silencieuse* (même acide aminé), *faux-sens* (acide aminé différent, ex : hémoglobine drépanocytaire), ou *non-sens* (apparition prématurée d'un codon stop écourtant la protéine).
- **Insuline humaine produite par bactéries** : parce que le code génétique est **universel**, une bactérie qui reçoit le gène humain de l'insuline le traduit exactement en insuline humaine.

## 4. Tableau comparatif Transcription vs Traduction

| Étape | Lieu (Eucaryote) | Molécule matrice | Outil enzymatique / structural | Produit final |
| :--- | :--- | :--- | :--- | :--- |
| Transcription | Noyau | Brin transcrit de l'ADN | ARN polymérase | ARNm mature |
| Traduction | Cytoplasme (REG / cytosol) | ARNm | Ribosomes + ARNt | Polypeptide (protéine) |

## 5. Résumé clé & Question de vérification
**À retenir :** $\\text{ADN} \\xrightarrow{\\text{Transcription}} \\text{ARNm} \\xrightarrow{\\text{Traduction}} \\text{Protéine}$. Le code génétique assure une lecture précise par triplets de bases.
**Question :** Quelle conséquence a une mutation qui transforme un codon codant un acide aminé en codon $UAG$ au milieu d'un gène ?`,

  '2ème Bac (Lycée)::Information Génétique & Génie Génétique::Lois statistiques de la transmission des caractères héréditaires (Mendel)': `## 1. Définition complète et objectifs pédagogiques
La **génétique formelle** établit les probabilités de transmission des caractères héréditaires (phénotypes) portés par les gènes et leurs versions appelées **allèles**. Les expériences fondatrices de Gregor Mendel, complétées par la théorie chromosomique de Morgan, permettent de prédire la descendance de croisements contrôlés.

## 2. Explication étape par étape
1. **Monohybridisme (1 caractère étudié)** :
   - **1ère loi de Mendel** : le croisement de deux lignées pures différentes ($P_1 \\times P_2$) donne une génération $F_1$ **homogène** à $100\\,\\%$ (en cas de dominance complète, seul l'allèle dominant s'exprime ; en cas de **codominance**, $F_1$ montre un phénotype intermédiaire ou mixte).
   - **2ème loi (ségrégation des allèles)** : à la méiose, les deux allèles d'un gène se séparent dans des gamètes distincts. Le croisement $F_1 \\times F_1$ donne en $F_2$ les proportions **$3/4$ dominant : $1/4$ récessif** (ou $1/4 : 2/4 : 1/4$ en codominance).
2. **Dihybridisme (2 caractères étudiés)** :
   - **Gènes indépendants** (sur des chromosomes différents) : $F_1 \\times F_1$ donne en $F_2$ les proportions **$9/16, 3/16, 3/16, 1/16$**, et un test-cross ($F_1 \\times \\text{double récessif}$) donne $1/4$ de chacun des 4 phénotypes ($25\\,\\%$ chaque).
   - **Gènes liés** (sur le même chromosome) : les phénotypes parentaux sont largement majoritaires ($> 50\\,\\%$), tandis que les phénotypes recombinés (issus du crossing-over en prophase I de méiose) sont minoritaires.

## 3. Exemples concrets et généraux
- **Test-cross révélateur** : en croisant un individu $F_1$ de phénotype dominant avec un double récessif pur, on lit directement les proportions de gamètes produits par $F_1$ ; si on obtient $45\\,\\%\\, [AB], 45\\,\\%\\, [ab], 5\\,\\%\\, [Ab], 5\\,\\%\\, [aB]$, les gènes sont liés avec $10\\,\\%$ de recombinaison (distance $= 10\\,\\text{cM}$).
- **Létalité d'un allèle** : lorsque l'homozygote dominant meurt au stade embryonnaire, le croisement $F_1 \\times F_1$ donne des proportions $2/3 : 1/3$ au lieu de $3/4 : 1/4$.

## 4. Tableau des signatures statistiques en test-cross ($F_1 \\times \\text{récessif}$)

| Situation génétique | Proportions obtenues au test-cross | Interprétation |
| :--- | :--- | :--- |
| Monohybridisme | $50\\,\\%$ dominant, $50\\,\\%$ récessif | $F_1$ est hétérozygote |
| Dihybridisme indépendant | $25\\,\\%, 25\\,\\%, 25\\,\\%, 25\\,\\%$ | Brassage interchromosomique |
| Dihybridisme lié partiellement | Parentaux $\\gg 50\\,\\%$, Recombinés $\\ll 50\\,\\%$ | Brassage intrachromosomique (crossing-over) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'analyse des proportions statistiques en $F_1$, $F_2$ ou lors d'un test-cross permet de déterminer dominance, codominance, liaison génétique et distance entre gènes.
**Question :** Comment sait-on, à partir des résultats d'un test-cross en dihybridisme, si les deux gènes sont portés par deux paires de chromosomes différents ou par la même paire ?`,

  '2ème Bac (Lycée)::Information Génétique & Génie Génétique::Génétique humaine, arbres généalogiques et maladies héréditaires': `## 1. Définition complète et objectifs pédagogiques
L'analyse des **arbres généalogiques** (pedigrees) et des **caryotypes** permet de déterminer le mode de transmission d'une maladie ou d'un caractère héréditaire chez l'être humain (dominant ou récessif, autosomique ou lié aux chromosomes sexuels $X/Y$) et d'évaluer un risque génétique familial.

## 2. Explication étape par étape
1. **Déterminer si l'allèle responsable est récessif ou dominant** :
   - **Récessif** : deux parents sains donnent naissance à un enfant malade (saut de génération fréquent).
   - **Dominant** : tout individu malade a au moins un parent malade (la maladie ne saute pas de génération).
2. **Déterminer la localisation chromosomique** :
   - **Lié au chromosome $Y$** : seuls les garçons sont atteints et tout père atteint transmet à 100 % de ses fils.
   - **Récessif lié à $X$** : beaucoup plus de garçons atteints que de filles ; une fille malade ($X^mX^m$) a obligatoirement un père malade ($X^mY$).
   - **Dominant lié à $X$** : tout père malade transmet obligatoirement la maladie à toutes ses filles, mais jamais à ses fils.
   - **Autosomal** : les deux sexes sont touchés de manière équivalente ; un père malade peut avoir un fils malade ou une fille saine selon les cas.

## 3. Exemples concrets et généraux
- **Mucoviscidose ou albinisme (autosomique récessif)** : deux parents phénotypiquement sains mais tous deux porteurs hétérozygotes ($A//a$) ont une probabilité de $1/4$ ($25\\,\\%$) à chaque grossesse d'avoir un enfant homozygote atteint ($a//a$).
- **Daltonisme ou hémophilie (récessif lié à $X$)** : une femme porteuse saine ($X^N//X^d$) mariée à un homme sain ($X^N//Y$) a 1 risque sur 2 que ses garçons soient atteints, alors que ses filles seront toutes phénotypiquement saines.

## 4. Tableau de diagnostic d'un arbre généalogique

| Critère observé dans l'arbre | Mode de transmission indiqué | Contre-exemple qui l'exclut |
| :--- | :--- | :--- |
| Parents sains $\\rightarrow$ Enfant malade | **Allèle récessif** | Impossible si allèle dominant |
| Parents malades $\\rightarrow$ Enfant sain | **Allèle dominant** | Impossible si allèle récessif |
| Fille malade avec père sain | Exclut le récessif lié à $X$ | Oriente vers **autosomique** |
| Père malade $\\rightarrow$ Fils malade | Exclut la liaison à $X$ | Oriente vers **autosomique** ou $Y$ |

## 5. Résumé clé & Question de vérification
**À retenir :** On procède toujours en deux questions ordonnées : (1) l'allèle est-il dominant ou récessif ? (2) est-il autosomal ou lié à un gonosome ($X$ ou $Y$) ?
**Question :** Si deux parents atteints d'une anomalie héréditaire donnent naissance à un enfant sain, l'allèle responsable de l'anomalie est-il dominant ou récessif ?`,

  '2ème Bac (Lycée)::Immunologie (Niveau Bac)::Le soi, le non-soi et le complexe majeur d’histocompatibilité (CMH)': `## 1. Définition complète et objectifs pédagogiques
Le système immunitaire protège l'organisme en distinguant en permanence le **soi** (ensemble des molécules et cellules normales propres à l'individu) du **non-soi** (microbes, greffons étrangers, cellules cancéreuses modifiées). Cette reconnaissance repose sur des marqueurs membranaires protéiques appelés **CMH** (ou HLA chez l'humain).

## 2. Explication étape par étape
1. **Définition du CMH (Complexe Majeur d'Histocompatibilité)** : ensemble de glycoprotéines codées par des gènes polymorphes portés par le chromosome 6 humain, formant une véritable « carte d'identité biologique » individuelle.
2. **Deux classes de molécules CMH** :
   - **CMH de classe I** : présent sur toutes les cellules nucléées de l'organisme. Il expose à la surface des fragments peptidiques issus de l'intérieur de la cellule (normaux si soi, viraux ou tumoraux si soi modifié).
   - **CMH de classe II** : présent uniquement sur les **cellules présentatrices d'antigène (CPA)** comme les macrophages, cellules dendritiques et lymphocytes B, exposant des fragments de pathogènes phagocytés.
3. **Tolérance centrale** : dans la moelle osseuse et le thymus, les lymphocytes auto-réactifs capables d'attaquer nos propres cellules saines sont éliminés avant de circuler.

## 3. Exemples concrets et généraux
- **Rejet de greffe d'organe** : un greffon provenant d'un donneur génétiquement différent porte un CMH reconnu comme du non-soi ; sauf compatibilité élevée ou traitement immunosuppresseur, les lymphocytes T du receveur détruisent les cellules greffées.
- **Groupes sanguins ABO** : les globules rouges (dépourvus de noyau) ne portent pas de CMH mais des antigènes glucidiques $A$ et/ou $B$ à leur surface ; transfuser un sang incompatible provoque une agglutination par les anticorps plasmatiques.

## 4. Tableau comparatif CMH I vs CMH II

| Caractéristique | CMH de classe I | CMH de classe II |
| :--- | :--- | :--- |
| Cellules porteuses | Toutes les cellules nucléées | CPA (macrophages, dendritiques, LB) |
| Origine de l'antigène présenté | Endogène (cytoplasme, virus interne) | Exogène (phagocytose) |
| Lymphocytes T reconnus | Lymphocytes **T CD8** ($T_c$) | Lymphocytes **T CD4** ($T_4 / T_h$) |

## 5. Résumé clé & Question de vérification
**À retenir :** Grâce au CMH I et II, chaque cellule affiche ce qui se passe en elle, permettant au système immunitaire d'épargner le soi sain et d'éliminer tout intrus ou cellule infectée.
**Question :** Pourquoi les vrais jumeaux (monozygotes) acceptent-ils une greffe de peau l'un de l'autre sans aucun rejet immunitaire ?`,

  '2ème Bac (Lycée)::Immunologie (Niveau Bac)::Immunité non spécifique et réponse immunitaire spécifique humorale/cellulaire': `## 1. Définition complète et objectifs pédagogiques
Face à une agression microbienne, l'organisme déploie d'abord une **immunité innée (non spécifique)** immédiate, puis une **immunité adaptative (spécifique)** ciblée et douée de **mémoire immunitaire**, reposant sur deux voies : humorale (anticorps) et cellulaire (lymphocytes T cytotoxiques).

## 2. Explication étape par étape
1. **Immunité non spécifique (innée)** :
   - Barrières physiques et chimiques (peau, mucus, acidité gastrique, larmes).
   - **Réaction inflammatoire et phagocytose** : les macrophages et polynucléaires neutrophiles adhèrent au microbe, l'englobent (endocytose) et le digèrent grâce aux enzymes de leurs lysosomes.
2. **Phase d'induction spécifique** : les CPA présentent l'antigène aux **lymphocytes T4 (CD4+)**, véritables « chefs d'orchestre » qui libèrent des **interleukines** activant l'ensemble de la riposte.
3. **Voie humorale (anticorps)** : les **lymphocytes B** spécifiques se multiplient et se différencient en **plasmocytes** sécrétant des **anticorps (immunoglobulines)** qui neutralisent les microbes extracellulaires et facilitent leur phagocytose.
4. **Voie cellulaire (cellules infectées / tumorales)** : les **lymphocytes T8 (CD8+)** deviennent des **lymphocytes T cytotoxiques ($T_c$)** qui perforent et détruisent par apoptose les cellules cibles infectées par un virus.

## 3. Exemples concrets et généraux
- **Piqûre par une écharde** : rougeur, chaleur, gonflement et douleur locaux traduisent la vasodilatation et l'arrivée rapide des phagocytes attirés vers les bactéries.
- **Infection virale intracellulaire** : les anticorps bloquent les virus libres dans le sang, tandis que les $T_c$ détruisent les cellules déjà infectées présentant l'antigène viral sur leur CMH I.

## 4. Tableau comparatif Immunité innée vs adaptative

| Critère | Immunité non spécifique (innée) | Immunité spécifique (adaptative) |
| :--- | :--- | :--- |
| Délai d'action | Immédiate (minutes à heures) | Plus lente (plusieurs jours au 1er contact) |
| Cellules actrices | Phagocytes (macrophages, neutrophiles) | Lymphocytes B, T4 et T8 |
| Mémoire immunitaire | Absente | **Oui** (réponse secondaire rapide et intense) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'immunité innée contient l'infection dès la première heure et alerte les lymphocytes T4, qui orchestrent ensuite une réponse spécifique par anticorps (voie humorale) et par $T_c$ (voie cellulaire) tout en créant des cellules mémoires.
**Question :** Quel serait l'effet sur les réponses humorale et cellulaire d'une destruction complète des lymphocytes T4 (CD4+) ?`,

  '2ème Bac (Lycée)::Immunologie (Niveau Bac)::Dysfonctionnements immunitaires, allergies, SIDA et vaccination': `## 1. Définition complète et objectifs pédagogiques
Le système immunitaire peut parfois réagir de façon excessive (**allergies**), être affaibli par un virus ciblant ses cellules clés (**SIDA**), ou être préparé artificiellement et durablement par la **vaccination** et la **sérothérapie**.

## 2. Explication étape par étape
1. **Hypersensibilité immédiate (Allergie)** :
   - **1er contact (sensibilisation)** : face à un allergène inoffensif (pollen, acarien), l'organisme produit des anticorps **IgE** qui se fixent sur les **mastocytes**.
   - **Contact suivant** : l'allergène ponte les IgE sur les mastocytes, déclenchant une libération massive d'**histamine** responsable de vasodilatation, éternuements, bronchoconstriction ou choc anaphylactique.
2. **Immunodéficience acquise (VIH / SIDA)** : le rétrovirus VIH infecte et détruit progressivement les **lymphocytes T4 (CD4+)** grâce à sa glycoprotéine gp120 et sa transcriptase inverse. Lorsque le taux de T4 s'effondre, les défenses spécifiques s'écroulent et des maladies opportunistes apparaissent.
3. **Vaccination vs Sérothérapie** :
   - **Vaccin** : injection d'un antigène atténué, tué ou d'un fragment (protéine/ARNm) qui stimule activement la formation de **cellules mémoires** durables (prévention).
   - **Sérum** : injection directe d'anticorps déjà prêts offrant une protection immédiate mais brève (traitement d'urgence).

## 3. Exemples concrets et généraux
- **Rappel vaccinal** : une seconde injection d'un même antigène provoque un pic d'anticorps beaucoup plus rapide, beaucoup plus élevé et plus durable grâce aux lymphocytes mémoires issus de la première dose.
- **Sérothérapie antitétanique** : en cas de blessure grave chez une personne non vaccinée, l'injection de sérum neutralise immédiatement la toxine bactérienne sans attendre le délai d'une réponse primaire.

## 4. Tableau comparatif Vaccination vs Sérothérapie

| Critère | Vaccination | Sérothérapie |
| :--- | :--- | :--- |
| Contenu injecté | Antigène inoffensif | Anticorps prêts à agir |
| Type d'immunité | **Active** (produite par le patient) | **Passive** (reçue de l'extérieur) |
| Délai et durée | Lente à s'installer, **durable** (mémoire) | **Immédiate**, mais courte (semaines) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'allergie est une réaction excessive médiée par les IgE et l'histamine, le VIH paralyse le système immunitaire en ciblant les T4, et le vaccin éduque la mémoire immunitaire avant l'infection réelle.
**Question :** Quelle est la différence principale entre le mécanisme d'action d'un vaccin préventif et celui d'une sérothérapie d'urgence ?`,
};
