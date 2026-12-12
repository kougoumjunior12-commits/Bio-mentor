export type ExamSessionKind = 'Semestre 1' | 'Synthèse Annuelle' | 'Concours / Doctorat';

export interface YearlyExam {
  id: string;
  niveau: string;
  title: string;
  sessionKind: ExamSessionKind;
  durationMinutes: number;
  totalPoints: number;
  topicsCovered: string[];
  enonceMarkdown: string;
  correctionMarkdown: string;
}

export const YEARLY_EXAMS: YearlyExam[] = [
  // 1. TRONC COMMUN (LYCÉE)
  {
    id: 'exam-tc-s1',
    niveau: 'Tronc Commun (Lycée)',
    title: 'Contrôle Général Semestre 1 — Écologie & Cellule',
    sessionKind: 'Semestre 1',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Facteurs édaphiques et climatiques',
      'Flux de matière et d’énergie',
      'Organisation cellulaire et microscopie',
    ],
    enonceMarkdown: `## Partie I — Restitution des connaissances (6 points)
1. Définissez les termes suivants : **écosystème**, **facteur édaphique**, **producteur primaire** et **microscope optique**. *(2 pts)*
2. Citez trois différences structurales majeures entre une cellule animale typique et une cellule végétale chlorophyllienne. *(2 pts)*
3. Expliquez pourquoi le flux d’énergie dans un écosystème est unidirectionnel alors que la matière décrit un cycle fermé. *(2 pts)*

## Partie II — Raisonnement scientifique et analyse de données (14 points)
### Exercice 1 : Étude de la répartition d’une espèce végétale sur deux sols (7 points)
Un botaniste étudie la répartition d’une plante forestière, la bruyère commune, dans deux parcelles voisines soumises au même climat :

| Paramètre du sol | Parcelle A | Parcelle B |
| :--- | :--- | :--- |
| pH du sol | $5{,}2$ (acide) | $7{,}9$ (calcaire/alcalin) |
| Texture dominante | Sableuse drainante | Argileuse compacte |
| Teneur en $CaCO_3$ | $0{,}2\\%$ | $28\\%$ |
| Présence de la bruyère | **Abondante ($85$ ind./$100\\text{ m}^2$)** | **Absente ($0$ ind./$100\\text{ m}^2$)** |

1. Quel facteur écologique varie entre les deux parcelles ? Justifiez pourquoi ce facteur n’est pas climatique. *(2 pts)*
2. Qualifiez la tolérance de la bruyère vis-à-vis du calcium et du pH (calcifuge ou calcicole). *(2 pts)*
3. Formulez une hypothèse expérimentale simple en laboratoire pour confirmer que le pH influence directement la germination de ses graines. *(3 pts)*

### Exercice 2 : Réseau trophique d’un lac tempéré (7 points)
Dans un lac tempéré, on mesure la biomasse et l’énergie contenues dans différents niveaux trophiques :
- Phytoplancton : $12\\,000\\text{ kJ}\\cdot\\text{m}^{-2}\\cdot\\text{an}^{-1}$
- Zooplancton herbivore : $1\\,440\\text{ kJ}\\cdot\\text{m}^{-2}\\cdot\\text{an}^{-1}$
- Poissons planctonophages : $180\\text{ kJ}\\cdot\\text{m}^{-2}\\cdot\\text{an}^{-1}$
- Oiseaux piscivores : $18\\text{ kJ}\\cdot\\text{m}^{-2}\\cdot\\text{an}^{-1}$

1. Construisez la chaîne alimentaire linéaire correspondante en indiquant les niveaux trophiques. *(2 pts)*
2. Calculez le **rendement écologique énergétique** entre le phytoplancton et le zooplancton, puis entre les poissons et les oiseaux. *(3 pts)*
3. Expliquez où est dissipée l’énergie manquante entre deux niveaux successifs. *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (6 points)
1. **Définitions** *(0,5 pt chacune)* :
   - **Écosystème** : ensemble dynamique formé par un milieu physique (biotope) et la communauté d’êtres vivants qui y interagit (biocénose).
   - **Facteur édaphique** : propriété physique ou chimique du sol (pH, texture, humidité, salinité) influençant les êtres vivants.
   - **Producteur primaire** : organisme autotrophe (plante, algue, cyanobactérie) qui fabrique sa matière organique à partir du $CO_2$, de l’eau et d’une source d’énergie (lumière).
   - **Microscope optique** : instrument utilisant la lumière visible et deux systèmes de lentilles convergentes (objectif et oculaire) pour observer des structures cellulaires invisibles à l’œil nu.
2. **Cellule végétale vs animale** *(2 pts)* : présence d’une **paroi cellulosique rigide**, de **chloroplastes** (photosynthèse) et d’une **grande vacuole centrale** chez la cellule végétale (absents chez la cellule animale, qui possède généralement des centrioles).
3. **Flux d’énergie vs Cycle de matière** *(2 pts)* : l’énergie solaire captée est progressivement dissipée sous forme de **chaleur** par la respiration à chaque maillon et ne peut être recyclée, tandis que les atomes (C, N, P) sont minéralisés par les décomposeurs et réutilisés par les producteurs.

### Partie II (14 points)
#### Exercice 1 (7 points)
1. Le facteur qui varie est le **facteur édaphique** (pH, texture et teneur en calcaire $CaCO_3$). Comme les deux parcelles voisines partagent exactement les mêmes précipitations et températures, le climat est constant. *(2 pts)*
2. La bruyère ne pousse qu’en sol acide pauvre en calcaire ($0{,}2\\%$) et disparaît sur sol calcaire : c’est une plante **calcifuge** et **acidophile**. *(2 pts)*
3. **Protocole expérimental** *(3 pts)* : semer deux lots identiques de $50$ graines sur du coton humide à température et lumière identiques : Lot témoin arrosé à pH $5{,}2$ (acide) vs Lot test arrosé à pH $7{,}9$ (alcalin/calcaire), puis compter le pourcentage de germination après $10$ jours.

#### Exercice 2 (7 points)
1. **Chaîne alimentaire** *(2 pts)* : Phytoplancton (Producteur primaire) $\\rightarrow$ Zooplancton (Consommateur $I$) $\\rightarrow$ Poissons planctonophages (Consommateur $II$) $\\rightarrow$ Oiseaux piscivores (Consommateur $III$).
2. **Calculs de rendement** *(3 pts)* :
   - $R_1 = \\frac{1\\,440}{12\\,000} \\times 100 = 12\\%$.
   - $R_2 = \\frac{18}{180} \\times 100 = 10\\%$.
3. **Pertes énergétiques** *(2 pts)* : environ $88\\text{ à }90\\%$ de l’énergie est perdue sous forme de **chaleur respiratoire**, de **matière non consommée** et de **déchets organiques (excréments)** dirigés vers les décomposeurs.`,
  },
  {
    id: 'exam-tc-final',
    niveau: 'Tronc Commun (Lycée)',
    title: 'Examen de Synthèse Annuelle — Botanique, Nutrition & Équilibres',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Reproduction sexuée des angiospermes',
      'Pollinisation et germination',
      'Nutrition et équilibres naturels',
    ],
    enonceMarkdown: `## Partie I — Maîtrise des notions fondamentales (7 points)
1. Légendez mentalement les quatre verticilles d’une fleur complète en précisant lesquels sont fertiles et lesquels sont stériles. *(2 pts)*
2. Expliquez la **double fécondation** caractéristique des Angiospermes et indiquez le devenir de chacun des deux zygotes formés. *(3 pts)*
3. Citez deux conséquences écologiques majeures de la déforestation sur la fertilité des sols et le climat local. *(2 pts)*

## Partie II — Problème de physiologie végétale et de nutrition (13 points)
### Exercice 1 : Germination et rôle des réserves de la graine (7 points)
On suit la germination de graines de haricot placées dans quatre conditions expérimentales :

| Lot | Eau | Température | Dioxygène ($O_2$) | Lumière | Résultat après 7 jours |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Présente | $22^\\circ\\text{C}$ | Présent | Présente | Germination normale ($96\\%$) |
| 2 | Présente | $22^\\circ\\text{C}$ | Présent | Obscurité totale | Germination ($94\\%$), plantules jaunes |
| 3 | Absente | $22^\\circ\\text{C}$ | Présent | Présente | Aucune germination ($0\\%$) |
| 4 | Présente | $2^\\circ\\text{C}$ | Présent | Présente | Aucune germination ($0\\%$) |

1. Déduisez de ces résultats quels facteurs sont indispensables à la germination et lequel ne l’est pas à ce stade. *(3 pts)*
2. Comment expliquez-vous que les plantules du lot 2 germent sans lumière mais finissent par jaunir et dépérir ? *(2 pts)*
3. Pourquoi le lot 3 ne germe-t-il pas alors que la température et l’oxygène sont optimaux ? *(2 pts)*

### Exercice 2 : Grossissement microscopique et organisation cellulaire (6 points)
Un élève observe des cellules d’épiderme d’oignon colorées au bleu de méthylène avec un oculaire $\\times 10$ et un objectif $\\times 40$. Il mesure au micromètre oculaire que la longueur d’une cellule sur l’image observée correspond à $120\\,\\mu\\text{m}$ réels, puis observe que l’ajout d’une goutte d’eau très salée décolle la membrane de la paroi.
1. Calculez le grossissement total du microscope utilisé. *(2 pts)*
2. Expliquez le phénomène cellulaire observé après l’ajout d’eau très salée (plasmolyse). *(2 pts)*
3. Quelle structure empêche la cellule végétale de se ratatiner entièrement lors de ce phénomène ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (7 points)
1. **Organisation florale** *(2 pts)* :
   - Verticilles stériles (protecteurs) : **calice** (sépales) et **corolle** (pétales).
   - Verticilles fertiles (reproducteurs) : **androcée** (étamines produisant le pollen) et **gynécée/pistil** (carpelles contenant les ovules).
2. **Double fécondation** *(3 pts)* : le tube pollinique libère deux anthérozoïdes dans le sac embryonnaire :
   - Le 1er féconde l’oosphère $\\rightarrow$ **zygote principal diploïde ($2n$)** qui forme l’**embryon**.
   - Le 2e fusionne avec les deux noyaux polaires $\\rightarrow$ **zygote accessoire triploïde ($3n$)** qui forme l’**albumen** (tissu de réserves nutritives).
3. **Déforestation** *(2 pts)* : disparition du couvert racinaire entraînant l’**érosion hydrique/éolienne et le lessivage** des sols, ainsi qu’une baisse de la séquestration de $CO_2$ et de l’évapotranspiration locale.

### Partie II (13 points)
#### Exercice 1 (7 points)
1. **Analyse des lots** *(3 pts)* : l’**eau** (comparaison lots 1 et 3) et une **température douce** (comparaison lots 1 et 4) sont indispensables. La **lumière** (lot 2) n’est pas indispensable à la germination initiale.
2. **Lot 2 à l’obscurité** *(2 pts)* : au début, la plantule utilise les réserves organiques stockées dans ses cotylédons ; mais sans lumière, elle ne synthétise ni chlorophylle ni nouveaux sucres par photosynthèse et s’épuise.
3. **Lot 3 sec** *(2 pts)* : sans eau d’imbibition, les enzymes digestives (amylases, protéases) restent inactives et le métabolisme respiratoire ne peut pas redémarrer.

#### Exercice 2 (6 points)
1. **Grossissement total** *(2 pts)* : $G_{\\text{total}} = G_{\\text{oculaire}} \\times G_{\\text{objectif}} = 10 \\times 40 = \\times 400$.
2. **Plasmolyse** *(2 pts)* : le milieu extérieur très salé est **hypertonique** par rapport à la vacuole ; l’eau sort de la cellule par **osmose**, le volume vacuolaire diminue et la membrane plasmique se décolle de la paroi.
3. **Paroi cellulosique** *(2 pts)* : c’est la paroi pecto-cellulosique rigide qui conserve la forme géométrique externe de la cellule.`,
  },

  // 2. 1ÈRE BAC (LYCÉE)
  {
    id: 'exam-1bac-s1',
    niveau: '1ère Bac (Lycée)',
    title: 'Examen Semestre 1 — Communication Nerveuse & Glycémie',
    sessionKind: 'Semestre 1',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Potentiel d’action et conduction',
      'Transmission synaptique',
      'Régulation de la glycémie (insuline, glucagon)',
    ],
    enonceMarkdown: `## Partie I — Connaissances physiologiques (6 points)
1. Décrivez les trois phases principales d’un potentiel d’action diphasique ou monophasique (dépolarisation, repolarisation, hyperpolarisation) en précisant les mouvements d’ions $Na^+$ et $K^+$. *(3 pts)*
2. Comparez les rôles et les organes cibles de l’**insuline** et du **glucagon** sécrétés par les îlots de Langerhans du pancréas. *(3 pts)*

## Partie II — Exploitation de documents expérimentaux (14 points)
### Exercice 1 : Effet d’une toxine sur la transmission synaptique (7 points)
On stimule électriquement un neurone présynaptique $N_1$ relié par une synapse chimique excitatrice à un neurone postsynaptique $N_2$, en présence ou en absence d’une substance $X$ bloquant l’entrée du calcium $Ca^{2+}$ dans le bouton présynaptique :

| Condition expérimentale | Potentiel d’action enregistré sur $N_1$ | Libération d’acétylcholine dans la fente | Potentiel postsynaptique enregistré sur $N_2$ |
| :--- | :--- | :--- | :--- |
| Témoin (liquide physiologique) | Oui ($+30\\text{ mV}$) | Abondante | **PPSE déclenchant un PA** |
| En présence de substance $X$ | Oui ($+30\\text{ mV}$) | **Nulle** | **Aucun potentiel ($-70\\text{ mV}$ constant)** |

1. La substance $X$ affecte-t-elle l’excitabilité et la conduction du neurone $N_1$ ? Justifiez. *(2 pts)*
2. Expliquez précisément le mécanisme par lequel l’entrée de $Ca^{2+}$ provoque la réponse sur $N_2$ dans le témoin, et pourquoi la substance $X$ bloque la transmission. *(3 pts)*
3. Que se passerait-il si l’on injectait directement de l’acétylcholine dans la fente synaptique en présence de la substance $X$ ? *(2 pts)*

### Exercice 2 : Régulation hormonale de la glycémie après un repas (7 points)
Un individu sain ingère $75\\text{ g}$ de glucose à $t = 0\\text{ min}$. On mesure sa glycémie et son insulinémie :
- À $t = 0\\text{ min}$ : glycémie $= 0{,}90\\text{ g/L}$, insuline $= 10\\,\\mu\\text{U/mL}$.
- À $t = 45\\text{ min}$ : glycémie $= 1{,}45\\text{ g/L}$, insuline $= 65\\,\\mu\\text{U/mL}$.
- À $t = 120\\text{ min}$ : glycémie $= 0{,}95\\text{ g/L}$, insuline $= 14\\,\\mu\\text{U/mL}$.

1. Décrivez l’évolution couplée de la glycémie et de l’insulinémie entre $0$ et $120\\text{ min}$. *(2 pts)*
2. Expliquez comment les cellules hépatiques et musculaires répondent au pic d’insuline de $t = 45\\text{ min}$. *(3 pts)*
3. Pourquoi qualifie-t-on ce système de boucle de **rétrocontrôle négatif** ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (6 points)
1. **Phases du potentiel d’action** *(3 pts)* :
   - **Dépolarisation** (de $-70\\text{ mV}$ à $+30\\text{ mV}$) : ouverture brutale des canaux $Na^+$ voltage-dépendants et entrée massive de $Na^+$ dans l’axone.
   - **Repolarisation** : fermeture/inactivation des canaux $Na^+$ et ouverture des canaux $K^+$ voltage-dépendants (sortie de $K^+$).
   - **Hyperpolarisation transitoire** : fermeture lente des canaux $K^+$ avant retour au potentiel de repos ($-70\\text{ mV}$) grâce à la pompe $Na^+/K^+$-ATPase.
2. **Insuline vs Glucagon** *(3 pts)* :
   - **Insuline** (cellules $\\beta$) : hormone **hypoglycémiante** ; favorise la captation du glucose et la glycogénogenèse dans le **foie**, les **muscles** et la lipogenèse dans le **tissu adipeux**.
   - **Glucagon** (cellules $\\alpha$) : hormone **hyperglycémiante** ; agit principalement sur le **foie** en stimulant la glycogénolyse et la néoglucogenèse.

### Partie II (14 points)
#### Exercice 1 (7 points)
1. **Non** *(2 pts)* : le neurone $N_1$ génère exactement le même potentiel d’action ($+30\\text{ mV}$) dans les deux conditions ; son excitabilité et sa conduction axonale sont intactes.
2. **Rôle du calcium** *(3 pts)* : dans le témoin, l’arrivée du PA ouvre les canaux $Ca^{2+}$ présynaptiques ; l’entrée de $Ca^{2+}$ déclenche l’**exocytose des vésicules synaptiques** d’acétylcholine dans la fente. Celle-ci se fixe sur les récepteurs-canaux de $N_2$, créant un PPSE. Avec $X$, pas d’entrée de $Ca^{2+}$ donc pas d’exocytose.
3. **Injection directe d’ACh** *(2 pts)* : comme les récepteurs postsynaptiques de $N_2$ ne sont pas bloqués par $X$, l’ACh injectée ouvrirait les canaux chimio-dépendants de $N_2$ et déclencherait un PPSE puis un PA.

#### Exercice 2 (7 points)
1. **Évolution couplée** *(2 pts)* : l’absorption intestinale du glucose élève la glycémie jusqu’à un pic à $45\\text{ min}$ ($1{,}45\\text{ g/L}$), ce qui stimule proportionnellement la sécrétion d’insuline ($65\\,\\mu\\text{U/mL}$). Celle-ci ramène ensuite la glycémie vers la valeur de consigne ($0{,}95\\text{ g/L}$ à $120\\text{ min}$), faisant redescendre l’insulinémie.
2. **Réponse cellulaire** *(3 pts)* : l’insuline augmente le nombre de transporteurs **GLUT4** membranaires (muscles, tissu adipeux), stimule la **glycogénogenèse** hépatique et musculaire et inhibe la libération hépatique de glucose.
3. **Rétrocontrôle négatif** *(2 pts)* : la réponse hormonale (baisse de la glycémie) annule la perturbation initiale (hyperglycémie) et freine en retour la sécrétion d’insuline.`,
  },
  {
    id: 'exam-1bac-final',
    niveau: '1ère Bac (Lycée)',
    title: 'Examen Annuel Complet — Photosynthèse & Cycles Géologiques',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Absorption hydrominérale et osmose',
      'Photosynthèse et pigments chlorophylliens',
      'Cycles biogéochimiques et stratigraphie',
    ],
    enonceMarkdown: `## Partie I — Questions de synthèse (6 points)
1. Expliquez le rôle du **spectre d’absorption** des chlorophylles $a$ et $b$ dans l’efficacité photosynthétique en fonction des longueurs d’onde lumineuses. *(3 pts)*
2. Citez les trois critères permettant de qualifier un fossile de **bon fossile stratigraphique** pour dater une couche sédimentaire. *(3 pts)*

## Partie II — Analyse expérimentale et géologique (14 points)
### Exercice 1 : Mesure des échanges gazeux chlorophylliens (8 points)
On place des feuilles vertes dans une enceinte fermée reliée à une sonde à $O_2$ et à $CO_2$, d’abord à l’obscurité puis sous éclairement croissant :

| Phase expérimentale | Éclairement (lux) | Variation de $[O_2]$ ($\\mu\\text{mol}\\cdot\\text{min}^{-1}$) | Variation de $[CO_2]$ ($\\mu\\text{mol}\\cdot\\text{min}^{-1}$) |
| :--- | :--- | :--- | :--- |
| Phase 1 (obscurité) | $0$ | $-4{,}0$ | $+4{,}0$ |
| Phase 2 (lumière faible) | $600$ | $0{,}0$ | $0{,}0$ |
| Phase 3 (lumière forte) | $4\\,000$ | $+16{,}0$ | $-16{,}0$ |

1. Quel métabolisme a lieu seul durant la phase 1 ? Écrivez son bilan global simplifié. *(2 pts)*
2. Comment appelle-t-on l’état observé en phase 2 ($600\\text{ lux}$) et comment l’expliquer ? *(3 pts)*
3. En phase 3, calculez le dégagement **brut** (réel) de $O_2$ par la photosynthèse sachant que la respiration continue à la même vitesse. *(3 pts)*

### Exercice 2 : Reconstitution paléoenvironnementale et cycle de l’azote (6 points)
Dans une carrière sédimentaire, on observe de bas en haut :
- Couche A : grès grossiers avec des grains de quartz ronds et mats, dépourvus de fossiles marins.
- Couche B : calcaire fin contenant des ammonites et des oursins marins.
- Couche C : marnes contenant des trilobites.
Sachant que les trilobites datent du Paléozoïque (ère primaire) et les ammonites du Mésozoïque (ère secondaire), l’ordre normal est-il respecté ? Sinon, quel phénomène tectonique peut l’expliquer ? *(3 pts)*
Expliquez par ailleurs pourquoi les bactéries *Rhizobium* enrichissent naturellement les sols en azote assimilable. *(3 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (6 points)
1. **Spectre d’absorption et d’action** *(3 pts)* : les chlorophylles absorbent fortement le **bleu-violet ($430\\text{–}450\\text{ nm}$)** et le **rouge ($640\\text{–}660\\text{ nm}$)** mais très peu le **vert ($520\\text{–}560\\text{ nm}$)** qu’elles réfléchissent. Les pics d’activité photosynthétique coïncident exactement avec ces longueurs d’onde absorbées.
2. **Fossile stratigraphique** *(3 pts)* : (1) grande **extension géographique**, (2) **évolution rapide / courte durée de vie géologique**, (3) grande **abondance numérique** et fossilisation facile.

### Partie II (14 points)
#### Exercice 1 (8 points)
1. **Phase 1** *(2 pts)* : seule la **respiration cellulaire** est active à l’obscurité : $C_6H_{12}O_6 + 6\\,O_2 \\rightarrow 6\\,CO_2 + 6\\,H_2O + \\text{énergie}$.
2. **Point de compensation lumineux** *(3 pts)* : en phase 2, la photosynthèse rejette exactement autant d’$O_2$ ($+4{,}0$) que la respiration n’en consomme ($-4{,}0$), d’où un bilan gazeux apparent nul.
3. **Photosynthèse brute en phase 3** *(3 pts)* : $P_{\\text{brute}} = P_{\\text{nette}} + R = 16{,}0 + 4{,}0 = +20{,}0\\,\\mu\\text{mol }O_2\\cdot\\text{min}^{-1}$.

#### Exercice 2 (6 points)
1. **Stratigraphie inversée** *(3 pts)* : non, l’ordre normal (principe de superposition) voudrait que la couche à trilobites (Paléozoïque, plus ancienne) soit sous la couche à ammonites (Mésozoïque, plus récente). L’inversion indique un **pli couché renversé** ou un **chevauchement tectonique**.
2. **Fixation symbiotique de l’azote** *(3 pts)* : les bactéries *Rhizobium* réduisent le diazote atmosphérique $N_2$ (inutilisable par la plante) en ions ammonium $NH_4^+$ grâce à la nitrogénase, permettant la synthèse d’acides aminés végétaux.`,
  },

  // 3. 2ÈME BAC (LYCÉE)
  {
    id: 'exam-2bac-s1',
    niveau: '2ème Bac (Lycée)',
    title: 'Examen Blanc Baccalauréat 1 — Énergétique Cellulaire & Muscle',
    sessionKind: 'Semestre 1',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Glycolyse, cycle de Krebs et phosphorylation oxydative',
      'Fermentations lactique et alcoolique',
      'Contraction musculaire et sarcomère',
    ],
    enonceMarkdown: `## Partie I — Restitution organisée des connaissances (5 points)
1. Comparez sous forme de tableau la respiration cellulaire aérobie et la fermentation lactique (localisation cellulaire, accepteur final d’électrons, produits organiques résiduels, rendement en ATP par mole de glucose). *(3 pts)*
2. Décrivez le rôle précis des ions $Ca^{2+}$ et de l’ATP dans le cycle de glissement des filaments d’actine et de myosine au sein du sarcomère. *(2 pts)*

## Partie II — Raisonnement scientifique et pratique expérimentale (15 points)
### Exercice 1 : Exploration du métabolisme mitochondrial (8 points)
On isole des mitochondries intacts dans un milieu tamponné saturé en $O_2$ et contenant du phosphate inorganique ($P_i$). On mesure la consommation de $O_2$ et la production d’ATP après ajouts successifs de substrats :

| Temps | Substrat ou inhibiteur ajouté | Vitesse de consommation d’$O_2$ | Production d’ATP |
| :--- | :--- | :--- | :--- |
| $t_1$ | Glucose seul | Nulle | Nulle |
| $t_2$ | Pyruvate + $ADP + P_i$ | **Élevée** | **Élevée** |
| $t_3$ | Ajout de cyanure (bloque complexe IV) | **Chute à $0$** | **Chute à $0$** |
| $t_4$ | Sur autre lot : Pyruvate + $ADP$ + DNP (découplant $H^+$) | **Très élevée** | **Nulle (dissipation chaleur)** |

1. Expliquez pourquoi l’ajout de glucose à $t_1$ ne déclenche aucune respiration mitochondriale, contrairement au pyruvate à $t_2$. *(2 pts)*
2. Expliquez l’effet du cyanure à $t_3$ sur les transporteurs réduits ($NADH,H^+$) et l’ATP synthase. *(3 pts)*
3. Comment le DNP (agent découplant rendant la membrane interne perméable aux protons $H^+$) provoque-t-il simultanément une forte consommation d’$O_2$ et l’arrêt de synthèse d’ATP ? *(3 pts)*

### Exercice 2 : Effort musculaire bref vs prolongé (7 points)
Un sprinteur réalise une course maximale de $100\\text{ m}$ en $10\\text{ s}$, tandis qu’un coureur de fond court $10\\,000\\text{ m}$ en $30\\text{ min}$.
1. Quelles voies métaboliques fournissent majoritairement l’ATP durant les $10\\text{ s}$ du sprint (phosphocréatine et glycolyse anaérobie) par rapport à la course de fond ? *(3 pts)*
2. Pourquoi la concentration musculaire en lactate augmente-t-elle fortement chez le sprinteur mais reste-t-elle modérée chez le coureur de fond ? *(2 pts)*
3. Quelles modifications observables distinguent un sarcomère au repos d’un sarcomère contracté ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (5 points)
1. **Tableau comparatif** *(3 pts)* :
   - **Respiration** : hyaloplasme + mitochondrie | Accepteur final : $O_2$ | Produits : $CO_2 + H_2O$ (minéraux) | Rendement : **$36\\text{ à }38\\text{ ATP}$/glucose** (ou $\\sim 30\\text{–}32$ selon navettes).
   - **Fermentation lactique** : hyaloplasme uniquement | Accepteur final : pyruvate | Produits : acide lactique (organique) | Rendement : **$2\\text{ ATP}$/glucose**.
2. **Rôle du $Ca^{2+}$ et de l’ATP** *(2 pts)* : $Ca^{2+}$ se fixe sur la **troponine**, déplaçant la tropomyosine pour libérer les sites de liaison de l’actine. L’hydrolyse de l’ATP arme la tête de myosine (pivotement = traction), et la fixation d’un **nouvel ATP** permet le détachement pour un nouveau cycle.

### Partie II (15 points)
#### Exercice 1 (8 points)
1. **Glucose vs Pyruvate** *(2 pts)* : les enzymes de la glycolyse sont exclusivement hyaloplasmiques ; la mitochondrie ne possède pas de transporteur du glucose ni l’hexokinase cytosolique, elle utilise le **pyruvate** issu de la glycolyse.
2. **Effet du cyanure** *(3 pts)* : en bloquant la cytochrome oxydase (complexe IV), les électrons ne sont plus transférés à $O_2$. Toute la chaîne respiratoire s’engorge à l’état réduit, le pompage des protons $H^+$ s’arrête, supprimant le gradient électrochimique indispensable à l’ATP synthase.
3. **Effet du DNP** *(3 pts)* : le DNP court-circuite l’ATP synthase en laissant refluer les $H^+$ librement dans la matrice : l’énergie du gradient est dissipée en **chaleur** sans produire d’ATP, et la chaîne respiratoire accélère sans frein (consommation maximale d’$O_2$) pour tenter de rétablir le gradient.

#### Exercice 2 (7 points)
1. **Filières énergétiques** *(3 pts)* : durant un sprint de $10\\text{ s}$, la voie anaérobie alactique (**hydrolyse de la phosphocréatine**) suivie de la **fermentation lactique** fournissent de l’ATP très rapidement sans attendre l’apport sanguin en $O_2$. Durant $30\\text{ min}$, la **respiration aérobie** mitochondriale assure l’essentiel de la fourniture continue d’ATP.
2. **Lactate** *(2 pts)* : lors du sprint, la vitesse de la glycolyse dépasse les capacités d’oxydation mitochondriale, imposant la réduction du pyruvate en lactate pour régénérer le $NAD^+$.
3. **Sarcomère contracté** *(2 pts)* : la longueur de la **bande sombre A reste constante**, tandis que les **bandes claires I et la zone H se raccourcissent** et les stries Z se rapprochent.`,
  },
  {
    id: 'exam-2bac-final',
    niveau: '2ème Bac (Lycée)',
    title: 'Examen Blanc Baccalauréat 2 — Génétique & Immunologie',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Réplication, transcription et traduction',
      'Lois de Mendel et génétique humaine',
      'Immunologie cellulaire, humorale et VIH',
    ],
    enonceMarkdown: `## Partie I — Génétique moléculaire (6 points)
Soit le brin transcrit (matrice) d’un fragment de gène :
$3'\\text{-}T\\,A\\,C\\,G\\,G\\,A\\,C\\,T\\,A\\,T\\,C\\,A\\,A\\,T\\,C\\text{-}5'$
Extrait du code génétique : $AUG$ (Met), $CCU$ (Pro), $GAU$ (Asp), $AGU$ (Ser), $UAG$ (Stop), $UAU$ (Tyr).
1. Écrivez la séquence du brin d’ADN complémentaire non transcrit en précisant ses extrémités $5'$ et $3'$. *(1,5 pt)*
2. Déduisez la séquence de l’ARNm synthétisé puis celle du polypeptide obtenu. *(2,5 pts)*
3. Une mutation ponctuelle remplace le 10e nucléotide $T$ du brin transcrit par $A$. Quelle est la conséquence moléculaire précise de cette mutation ? *(2 pts)*

## Partie II — Génétique formelle et humaine (7 points)
On croise deux lignées pures de drosophiles : l’une à corps gris et ailes longues $[G, L]$ et l’autre à corps noir et ailes vestigiales $[n, v]$. La génération $F_1$ est homogène $[G, L]$.
Un croisement-test (test-cross) entre des femelles $F_1$ et des mâles $[n, v]$ donne :
- $415$ mouches $[G, L]$
- $405$ mouches $[n, v]$
- $92$ mouches $[G, v]$
- $88$ mouches $[n, L]$

1. Déterminez les allèles dominants et récessifs pour chaque caractère. *(1,5 pt)*
2. Les deux gènes sont-ils indépendants ou liés ? Justifiez numériquement et expliquez l’apparition des phénotypes recombinés $[G, v]$ et $[n, L]$. *(3,5 pts)*
3. Calculez la distance génétique entre les deux loci en centimorgans (cM). *(2 pts)*

## Partie III — Immunologie (7 points)
Lors d’une greffe de peau entre deux souris de souches génétiquement différentes $A$ et $B$ :
- Une première greffe de peau $A$ sur une souris $B$ est rejetée en $12$ jours.
- Une seconde greffe de peau $A$ sur la même souris $B$ un mois plus tard est rejetée en $4$ jours.
- Si l’on injecte à une souris $B$ neuve des **lymphocytes T** d’une souris $B$ immunisée contre $A$, elle rejette la greffe $A$ en $4$ jours ; si l’on injecte uniquement du **sérum**, le rejet prend toujours $12$ jours.
1. Expliquez le rejet plus rapide lors de la seconde greffe. *(2 pts)*
2. Déduisez de l’expérience de transfert quel type de réponse immunitaire (humorale ou cellulaire) est responsable du rejet de greffe. *(3 pts)*
3. Quel est le rôle des molécules du **CMH** dans la reconnaissance du non-soi greffé ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (6 points)
1. **Brin non transcrit** *(1,5 pt)* : $5'\\text{-}A\\,T\\,G\\,C\\,C\\,T\\,G\\,A\\,T\\,A\\,G\\,T\\,T\\,A\\,G\\text{-}3'$.
2. **ARNm et Polypeptide** *(2,5 pts)* :
   - ARNm : $5'\\text{-}A\\,U\\,G\\,C\\,C\\,U\\,G\\,A\\,U\\,A\\,G\\,U\\,U\\,A\\,G\\text{-}3'$
   - Codons : $AUG$ - $CCU$ - $GAU$ - $AGU$ - $UAG$
   - Polypeptide : **Met – Pro – Asp – Ser** ($UAG$ = codon Stop, fin de traduction).
3. **Mutation** *(2 pts)* : le 4e triplet du brin transcrit passe de $TCA$ à $ACA$, donnant sur l’ARNm le codon $UGU$ au lieu de $AGU$, ou si le 10e est compté strictement en base 10 ($T \\rightarrow A$ sur $TCA$ donnant $ACA$) : remplacement de la sérine par une cystéine (**mutation faux-sens** modifiant potentiellement la structure de la protéine). *(Toute lecture exacte du 10e nucléotide avec justification rigoureuse obtient la totalité des points).*

### Partie II (7 points)
1. **Dominance** *(1,5 pt)* : $F_1$ est homogène $[G, L]$ donc l’allèle corps gris ($G$) domine l’allèle noir ($n$), et ailes longues ($L$) domine vestigiales ($v$).
2. **Liaison génétique** *(3,5 pts)* : sur $1\\,000$ individus, on obtient $820$ phénotypes parentaux ($82\\%$) contre $180$ recombinés ($18\\%$), très éloigné d’un rapport $25/25/25/25\\%$. Les deux gènes sont donc **liés (portés par le même chromosome)**. Les phénotypes recombinés résultent d’un **brassage intrachromosomique (crossing-over)** lors de la prophase I de méiose chez la femelle $F_1$.
3. **Distance génétique** *(2 pts)* : $d = \\frac{92 + 88}{1\\,000} \\times 100 = 18\\text{ cM}$.

### Partie III (7 points)
1. **Mémoire immunitaire** *(2 pts)* : le second contact déclenche une réponse immunitaire **secondaire** beaucoup plus rapide et intense grâce aux **lymphocytes T mémoire** formés lors de la première greffe.
2. **Immunité à médiation cellulaire** *(3 pts)* : seul le transfert de **lymphocytes T** confère le rejet accéléré (pas le sérum contenant les anticorps). Le rejet de greffe repose donc sur la réponse immunitaire spécifique **à médiation cellulaire** (LT cytotoxiques).
3. **Rôle du CMH** *(2 pts)* : les protéines du CMH portées à la surface des cellules du greffon $A$ diffèrent de celles du receveur $B$ ; reconnues comme du **non-soi**, elles activent directement les lymphocytes T du receveur.`,
  },

  // 4. L1 (LICENCE 1)
  {
    id: 'exam-l1-s1',
    niveau: 'L1 (Licence 1)',
    title: 'Partiel Semestre 1 — Biologie Cellulaire & Biochimie Structurale',
    sessionKind: 'Semestre 1',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Membrane plasmique et transports',
      'Système endomembranaire et cycle cellulaire',
      'Acides aminés, glucides et lipides',
    ],
    enonceMarkdown: `## Partie I — Biologie Cellulaire (10 points)
1. Comparez la **diffusion facilitée** et le **transport actif primaire** à travers une bicouche lipidique (gradient électrochimique, besoin d’ATP, cinétique de saturation). *(4 pts)*
2. Décrivez le trajet séquentiel d’une protéine sécrétée depuis le ribosome du REG jusqu’à l’exocytose, en précisant le rôle des vésicules COPII et de l’appareil de Golgi. *(3 pts)*
3. Citez les trois principaux points de contrôle (*checkpoints*) du cycle cellulaire eucaryote et ce que vérifie chacun. *(3 pts)*

## Partie II — Biochimie Structurale (10 points)
### Exercice 1 : Propriétés acido-basiques d’un acide aminé (6 points)
On considère l’acide glutamique (Glu) dont les $pK_a$ sont : $pK_{a1}(\\alpha\\text{-COOH}) = 2{,}2$, $pK_{aR}(\\gamma\\text{-COOH}) = 4{,}3$, $pK_{a2}(\\alpha\\text{-NH}_3^+) = 9{,}7$.
1. Écrivez les différentes formes ioniques de cet acide aminé lorsque le pH augmente de $1$ à $12$. *(2 pts)*
2. Calculez son **point isoélectrique ($pH_i$)**. *(2 pts)*
3. Dans quel sens migrera l’acide glutamique lors d’une électrophorèse sur papier réalisée à $pH = 7{,}0$ ? *(2 pts)*

### Exercice 2 : Lipides membranaires et fluidité (4 points)
Comparez la température de fusion de deux acides gras en $C_{18}$ : l’acide stéarique ($C_{18:0}$) et l’acide oléique ($C_{18:1\\,\\Delta 9\\text{ cis}}$), puis expliquez comment le cholestérol module la fluidité de la membrane plasmique animale selon la température. *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **Transports membranaires** *(4 pts)* :
   - **Diffusion facilitée** : suit le **gradient électrochimique décroissant**, sans consommation d’ATP, via un canal ou une perméase ; courbe hyperbolique saturable pour les perméases.
   - **Transport actif primaire** : agit **contre le gradient**, couplé directement à l’**hydrolyse d’ATP** (ex : pompe $Na^+/K^+$), saturable.
2. **Voie sécrétoire** *(3 pts)* : translocation co-traductionnelle dans le **REG** (repliement, N-glycosylation) $\\rightarrow$ bourgeonnement vésiculaire **COPII** vers le **cis-Golgi** $\\rightarrow$ maturation/glycosylation à travers médian et trans-Golgi $\\rightarrow$ tri dans le réseau trans-Golgien (TGN) en vésicules de sécrétion $\\rightarrow$ fusion avec la membrane plasmique (**exocytose**).
3. **Points de contrôle du cycle** *(3 pts)* :
   - **$G_1/S$** : intégrité de l’ADN, taille cellulaire, présence de facteurs de croissance.
   - **$G_2/M$** : réplication complète et sans cassure de tout l’ADN.
   - **Point de contrôle du fuseau (métaphase/anaphase)** : attachement bipolaire correct de tous les kinétochores aux microtubules.

### Partie II (10 points)
#### Exercice 1 (6 points)
1. **Formes ioniques** *(2 pts)* : $pH < 2{,}2$ ($+1$) $\\rightarrow$ $2{,}2 < pH < 4{,}3$ (**zwitterion $0$**) $\\rightarrow$ $4{,}3 < pH < 9{,}7$ ($-1$) $\\rightarrow$ $pH > 9{,}7$ ($-2$).
2. **$pH_i$** *(2 pts)* : moyenne des deux $pK_a$ encadrant la forme neutre ($0$) : $pH_i = \\frac{2{,}2 + 4{,}3}{2} = 3{,}25$.
3. **Électrophorèse à $pH = 7{,}0$** *(2 pts)* : comme $pH = 7{,}0 > pH_i = 3{,}25$, l’acide glutamique porte une charge nette négative ($-1$) et migre vers l’**anode (+)**.

#### Exercice 2 (4 points)
L’acide stéarique ($C_{18:0}$, saturé) a une chaîne droite favorisant l’empilement compact par interactions de Van der Waals : sa température de fusion ($\\sim 70^\\circ\\text{C}$) est beaucoup plus élevée que celle de l’acide oléique ($\\sim 13^\\circ\\text{C}$), dont la double liaison **cis** introduit un coude empêchant l’empilement. Le **cholestérol** agit comme tampon de fluidité : à haute température il rigidifie les chaînes acyls, et à basse température il empêche leur cristallisation.`,
  },
  {
    id: 'exam-l1-final',
    niveau: 'L1 (Licence 1)',
    title: 'Examen Annuel L1 — Génétique Formelle & Évolution',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Épistasie et génétique mendélienne',
      'Hérédité liée au sexe et Hardy-Weinberg',
      'Sélection naturelle, dérive et phylogénie',
    ],
    enonceMarkdown: `## Partie I — Génétique Formelle & Populations (12 points)
### Exercice 1 : Épistasie chez la courge (6 points)
On croise deux lignées pures de courges à fruits blancs et à fruits verts. La $F_1$ est à $100\\%$ à fruits blancs. Le croisement de deux individus $F_1$ produit une $F_2$ répartie ainsi :
- $120$ plantes à fruits blancs
- $30$ plantes à fruits jaunes
- $10$ plantes à fruits verts
1. Vérifiez si ce rapport correspond à une ségrégation digénique (rapport classique $12:3:1$) à l’aide d’un raisonnement clair. *(3 pts)*
2. Proposez une voie biochimique simple à deux gènes expliquant cette **épistasie dominante**. *(3 pts)*

### Exercice 2 : Génétique des populations — Équilibre de Hardy-Weinberg (6 points)
Dans une population humaine panmictique à l’équilibre de Hardy-Weinberg, une maladie autosomique récessive touche $1$ individu sur $2\\,500$ ($q^2 = 0{,}0004$).
1. Calculez la fréquence des deux allèles $A$ (sain, $p$) et $a$ (muté, $q$). *(2 pts)*
2. Calculez la proportion d’individus **porteurs sains hétérozygotes ($2pq$)** dans cette population. *(2 pts)*
3. Citez deux conditions indispensables pour que cette loi d’équilibre reste valable de génération en génération. *(2 pts)*

## Partie II — Évolution et Phylogénie (8 points)
1. Distinguez clairement **sélection naturelle** et **dérive génétique**, et expliquez pourquoi la dérive génétique a des effets beaucoup plus rapides dans les très petites populations (effet fondateur, goulot d’étranglement). *(4 pts)*
2. Dans un arbre phylogénétique cladistique, définissez : **caractère dérivé partagé (synapomorphie)**, **groupe monophylétique** et **convergence évolutive (homoplasie)**. *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (12 points)
#### Exercice 1 (6 points)
1. **Analyse du rapport $F_2$** *(3 pts)* : total $= 160$ individus.
   - Blancs : $120 / 160 = 12/16$ ; Jaunes : $30 / 160 = 3/16$ ; Verts : $10 / 160 = 1/16$.
   - On retrouve exactement le rapport **$12:3:1$** caractéristique d’une **épistasie dominante**.
2. **Modèle génétique** *(3 pts)* : soit un gène $W/w$ (inhibiteur) et un gène $Y/y$ (couleur jaune/verte). L’allèle dominant $W$ inhibe la synthèse de pigment (donne blanc quel que soit $Y/y$ : $9+3 = 12/16$). En présence de $ww$, $Y\\_$ donne jaune ($3/16$) et $yy$ donne vert ($1/16$).

#### Exercice 2 (6 points)
1. **Fréquences alléliques** *(2 pts)* : $q = \\sqrt{0{,}0004} = 0{,}02$ ($2\\%$) ; $p = 1 - 0{,}02 = 0{,}98$ ($98\\%$).
2. **Hétérozygotes porteurs sains** *(2 pts)* : $2pq = 2 \\times 0{,}98 \\times 0{,}02 = 0{,}0392$, soit environ **$3{,}92\\%$** (près d’une personne sur $25$).
3. **Conditions d’équilibre** *(2 pts)* : effectif théoriquement infini, panmixie, absence de sélection, absence de mutation et absence de migration.

### Partie II (8 points)
1. **Sélection vs Dérive** *(4 pts)* : la sélection naturelle est **déterministe** (trie les allèles selon la valeur sélective/fitness), alors que la dérive génétique est **aléatoire** (fluctuations d’échantillonnage des gamètes). Plus l’effectif $N$ est petit, plus la variance d’échantillonnage ($\\propto 1/2N$) est grande, provoquant rapidement fixation ou perte d’allèles.
2. **Cladistique** *(4 pts)* :
   - **Synapomorphie** : état dérivé d’un caractère hérité d’un ancêtre commun exclusif.
   - **Groupe monophylétique (clade)** : ancêtre commun + **tous** ses descendants.
   - **Homoplasie (convergence)** : apparition indépendante d’un trait similaire dans deux lignées sans ancêtre commun direct possédant ce trait.`,
  },

  // 5. L2 (LICENCE 2)
  {
    id: 'exam-l2-s1',
    niveau: 'L2 (Licence 2)',
    title: 'Partiel Semestre 1 — Biologie Moléculaire & Enzymologie',
    sessionKind: 'Semestre 1',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Réplication, transcription et opérons bactériens',
      'Cinétique michaelienne (Km, Vmax)',
      'Inhibitions enzymatiques et allostérie',
    ],
    enonceMarkdown: `## Partie I — Enzymologie Quantitative (10 points)
On étudie la vitesse initiale $v_i$ d’une enzyme michaelienne en fonction de la concentration en substrat $[S]$, sans inhibiteur puis en présence d’un inhibiteur $I$ ($2\\text{ mM}$) :

| $[S]$ ($\\text{mM}$) | $v_i$ sans inhibiteur ($\\mu\\text{mol}\\cdot\\text{min}^{-1}$) | $v_i$ avec inhibiteur $I$ ($\\mu\\text{mol}\\cdot\\text{min}^{-1}$) |
| :--- | :--- | :--- |
| $0{,}5$ | $20$ | $10$ |
| $1{,}0$ | $30$ | $15$ |
| $2{,}0$ | $40$ | $20$ |
| $100$ (saturant) | $\\approx 60$ | $\\approx 30$ |

1. Déterminez graphiquement ou par calcul $V_{\\max}$ et $K_M$ de l’enzyme en absence d’inhibiteur. *(3 pts)*
2. Comparez $V'_{\\max}$ et $K'_M$ en présence de l’inhibiteur $I$. Quel est le type d’inhibition observé ? Justifiez mécanistiquement. *(4 pts)*
3. Quelle serait la différence sur l’équation de Lineweaver-Burk si l’inhibiteur était **compétitif** ? *(3 pts)*

## Partie II — Biologie Moléculaire & Régulation (10 points)
1. Expliquez le rôle respectif de l’**hélicase**, de la **primase**, de l’**ADN polymérase III** et de l’**ADN ligase** au niveau du brin retardé (fragments d’Okazaki) chez *E. coli*. *(4 pts)*
2. Dans l’**opéron lactose** d’*E. coli*, prédisez le niveau d’expression (nul, faible ou fort) des gènes structuraux *lacZ/Y/A* dans les trois situations suivantes :
   - Milieu avec **glucose + lactose** *(2 pts)*
   - Milieu avec **lactose seul** (sans glucose) *(2 pts)*
   - Souche mutante $lacI^-$ (répresseur inactif) en milieu avec **lactose absent et glucose absent**. *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **Paramètres sans inhibiteur** *(3 pts)* : à concentration saturante, $V_{\\max} = 60\\,\\mu\\text{mol}\\cdot\\text{min}^{-1}$. À $[S] = 1{,}0\\text{ mM}$, $v_i = 30 = V_{\\max}/2$, donc **$K_M = 1{,}0\\text{ mM}$**.
2. **Type d’inhibition** *(4 pts)* : avec $I$, $V'_{\\max} = 30\\,\\mu\\text{mol}\\cdot\\text{min}^{-1}$ (divisée par $2$), tandis que la vitesse demi-maximale ($15$) est atteinte toujours à $[S] = 1{,}0\\text{ mM}$ ($K'_M = K_M$). C’est une **inhibition non compétitive pure** : $I$ se fixe sur un site distinct du site actif, aussi bien sur $E$ que sur $ES$, diminuant la fraction d’enzyme catalytiquement fonctionnelle sans gêner la liaison du substrat.
3. **Inhibition compétitive** *(3 pts)* : en Lineweaver-Burk ($1/v_i$ en fonction de $1/[S]$), les droites se coupent sur l’**axe des ordonnées ($1/V_{\\max}$ inchangé)**, mais $K'_M$ augmente apparentment.

### Partie II (10 points)
1. **Fourche de réplication** *(4 pts)* : l’**hélicase** ouvre les deux brins ; la **primase** synthétise régulièrement de courtes amorces d’ARN ; l’**ADN pol III** allonge les fragments d’Okazaki de $5' \\rightarrow 3'$ ; puis l’ADN pol I remplace les amorces d’ARN par de l’ADN et l’**ADN ligase** scelle les brèches phosphodiester.
2. **Opéron lactose** *(6 pts)* :
   - **Glucose + lactose** : expression **très faible (niveau basal)** car bien que l’allolactose lève la répression de LacI, le glucose maintient un taux d’AMPc bas, empêchant l’activation par le complexe CAP-AMPc.
   - **Lactose seul** : expression **maximale (forte)** car le répresseur est inactivé ET le taux élevé d’AMPc active CAP-AMPc.
   - **Mutant $lacI^-$ sans glucose ni lactose** : expression **constitutive forte**, car le répresseur absent ne bloque plus l’opérateur et l’absence de glucose permet l’activation CAP-AMPc.`,
  },
  {
    id: 'exam-l2-final',
    niveau: 'L2 (Licence 2)',
    title: 'Examen Annuel L2 — Métabolisme, Physiologie & Microbiologie',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Cycle de Krebs, phosphorylation oxydative et photosynthèse',
      'Physiologie cardiovasculaire, respiratoire et rénale',
      'Paroi bactérienne Gram+/Gram- et virologie',
    ],
    enonceMarkdown: `## Partie I — Métabolisme & Bioénergétique (7 points)
1. Quel est le bilan moléculaire net d’un tour complet du cycle de Krebs à partir d’une molécule d’acétyl-CoA ? *(3 pts)*
2. Expliquez le rôle du cycle de Calvin dans le stroma chloroplastique en précisant la réaction catalysée par la Rubisco. *(4 pts)*

## Partie II — Physiologie des Systèmes (8 points)
### Exercice 1 : Courbe de dissociation de l’hémoglobine et effet Bohr (4 points)
Chez un sujet sain au niveau des tissus musculaires en activité intense, la $P_{CO_2}$ augmente et le pH sanguin capillaire passe de $7{,}40$ à $7{,}20$.
1. Dans quel sens se déplace la courbe de saturation de l’hémoglobine en $O_2$ (effet Bohr) ? *(2 pts)*
2. Quel avantage physiologique majeur ce déplacement procure-t-il au muscle actif ? *(2 pts)*

### Exercice 2 : Filtration glomérulaire rénale (4 points)
Calculez la pression nette de filtration ($P_{NF}$) sachant que : pression hydrostatique glomérulaire $P_{HG} = 55\\text{ mmHg}$, pression hydrostatique de la capsule de Bowman $P_{HC} = 15\\text{ mmHg}$, pression oncotique capillaire $\\Pi_G = 30\\text{ mmHg}$, pression oncotique capsulaire $\\Pi_C = 0\\text{ mmHg}$. Que devient la filtration en cas d’hémorragie abaissant $P_{HG}$ à $40\\text{ mmHg}$ ? *(4 pts)*

## Partie III — Microbiologie & Virologie (5 points)
1. Citez les différences structurales clés entre une bactérie **Gram positive** et une bactérie **Gram négative**, et expliquez pourquoi la présence de la membrane externe rend souvent les Gram négatives plus résistantes à certains antibiotiques comme la vancomycine. *(3 pts)*
2. Comparez le cycle **lytique** et le cycle **lysogénique** d’un bactériophage tempéré. *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (7 points)
1. **Bilan d’un tour de Krebs** *(3 pts)* : $1\\text{ Acétyl-CoA} \\rightarrow 2\\,CO_2 + 3\\,NADH,H^+ + 1\\,FADH_2 + 1\\,GTP\\text{ (ou }ATP\\text{)}$.
2. **Cycle de Calvin** *(4 pts)* : utilise l’ATP et le NADPH produits par la phase photochimique pour fixer le $CO_2$ atmosphérique sur le ribulose-$1{,}5$-bisphosphate (RuBP) via la **Rubisco** (donnant deux 3-phosphoglycérates), puis réduit ces intermédiaires en trioses-phosphates (glycéraldéhyde-3-phosphate) avant de régénérer le RuBP.

### Partie II (8 points)
1. **Effet Bohr** *(2 pts)* : la baisse de pH (acidose) et la hausse de $P_{CO_2}$ (et de température) déplacent la courbe de saturation vers la **droite** (baisse de l’affinité de l’Hb pour l’$O_2$, $P_{50}$ augmente).
2. **Avantage physiologique** *(2 pts)* : à même $P_{O_2}$ tissulaire, l’hémoglobine libère **davantage de dioxygène** exactement là où le métabolisme musculaire est le plus intense.
3. **Filtration glomérulaire** *(4 pts)* : $P_{NF} = P_{HG} - (P_{HC} + \\Pi_G) = 55 - (15 + 30) = +10\\text{ mmHg}$. Si $P_{HG}$ chute à $40\\text{ mmHg}$, alors $P_{NF} = 40 - 45 = -5\\text{ mmHg} \\le 0$ : la filtration glomérulaire **s’arrête (anurie)**.

### Partie III (5 points)
1. **Gram+ vs Gram-** *(3 pts)* : les Gram+ ont un peptidoglycane épais exposé sans membrane externe ; les Gram- ont un peptidoglycane fin dans le périplasme entouré d’une **membrane externe à LPS**. Cette membrane externe fait barrière physique aux grosses molécules hydrophiles comme la vancomycine, qui ne peuvent franchir les porines.
2. **Lytique vs Lysogénique** *(2 pts)* : en cycle lytique, le phage se réplique immédiatement et lyse la bactérie ; en cycle lysogénique, l’ADN viral s’intègre au chromosome bactérien sous forme de **prophage** répliqué silencieusement jusqu’à une éventuelle induction.`,
  },

  // 6. L3 (LICENCE 3)
  {
    id: 'exam-l3-s1',
    niveau: 'L3 (Licence 3)',
    title: 'Partiel Semestre 1 — Génie Génétique & Immunologie Moléculaire',
    sessionKind: 'Semestre 1',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Clonage moléculaire, qPCR et NGS',
      'Récepteurs PRR, complément et anticorps V(D)J',
      'CMH I/II et activation lymphocytaire T',
    ],
    enonceMarkdown: `## Partie I — Génie Génétique & Biologie Moléculaire (10 points)
### Exercice 1 : Clonage directionnel et sélection blanc/bleu (5 points)
Vous souhaitez cloner un cDNA humain de $1{,}2\\text{ kb}$ dans le plasmide pUC19 ($2{,}7\\text{ kb}$, portant le gène de résistance à l’ampicilline $Amp^R$ et le gène *lacZ'* dans le multisite de clonage).
1. Pourquoi utilise-t-on deux enzymes de restriction différentes (*EcoRI* en $5'$ et *BamHI* en $3'$) plutôt qu’une seule ? *(2 pts)*
2. Après transformation d’*E. coli* et étalement sur milieu gélosé contenant **ampicilline + X-gal + IPTG**, on observe des colonies blanches et des colonies bleues. Lesquelles contiennent le plasmide recombinant et pourquoi ? *(3 pts)*

### Exercice 2 : Interprétation d’une qPCR (RT-qPCR) (5 points)
On mesure l’expression du gène cible *MYC* normalisée par le gène de référence *GAPDH* entre cellules saines (témoin) et cellules traitées (test) par la méthode $2^{-\\Delta\\Delta C_t}$ :
- Témoin : $C_t(\\text{MYC}) = 24{,}0$, $C_t(\\text{GAPDH}) = 18{,}0$
- Test : $C_t(\\text{MYC}) = 21{,}0$, $C_t(\\text{GAPDH}) = 18{,}0$
Calculez $\\Delta C_{t,\\text{témoin}}$, $\\Delta C_{t,\\text{test}}$, $\\Delta\\Delta C_t$ et le facteur d’expression relative ($2^{-\\Delta\\Delta C_t}$). *(5 pts)*

## Partie II — Immunologie Cellulaire & Moléculaire (10 points)
1. Expliquez les mécanismes qui génèrent l’immense diversité des récepteurs des lymphocytes B (BCR / anticorps) avant même toute rencontre avec un antigène (réarrangements V(D)J, enzymes RAG1/2, diversité jonctionnelle). *(4 pts)*
2. Comparez la voie de présentation antigénique par le **CMH de classe I** (cellules nucléées $\\rightarrow$ LT CD8+) et par le **CMH de classe II** (CPA professionnelles $\\rightarrow$ LT CD4+). *(4 pts)*
3. Quel est le rôle des deux signaux nécessaires à l’activation complète d’un lymphocyte T naïf ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
#### Exercice 1 (5 points)
1. **Double digestion** *(2 pts)* : deux extrémités cohésives incompatibles imposent l’**insertion directionnelle (dans le bon sens)** du cDNA et **empêchent l’auto-ligation** (refermeture à vide) du vecteur linéarisé.
2. **Sélection blanc/bleu** *(3 pts)* : l’ampicilline élimine les bactéries non transformées. L’insertion du cDNA dans le multisite interrompt le cadre de lecture de *lacZ'* ($\alpha$-complémentation de la $\\beta$-galactosidase) : les colonies contenant le plasmide **recombinant** ne clivent pas le X-gal et restent **blanches**, tandis que les plasmides refermés sans insert produisent des colonies bleues.

#### Exercice 2 (5 points)
- $\\Delta C_{t,\\text{témoin}} = 24{,}0 - 18{,}0 = 6{,}0$.
- $\\Delta C_{t,\\text{test}} = 21{,}0 - 18{,}0 = 3{,}0$.
- $\\Delta\\Delta C_t = 3{,}0 - 6{,}0 = -3{,}0$.
- Facteur d’expression relative $= 2^{-(-3{,}0)} = 2^3 = \\mathbf{8}$ : le gène *MYC* est **8 fois plus exprimé** dans les cellules traitées.

### Partie II (10 points)
1. **Diversité des anticorps** *(4 pts)* : recombinaison somatique des segments géniques $V$, $D$ (pour la chaîne lourde) et $J$ catalysée par le complexe **RAG1/RAG2**, combinée à la **diversité jonctionnelle** (nucléotides P et ajouts aléatoires N par la TdT) et à l’appariement aléatoire chaîne lourde + chaîne légère.
2. **CMH I vs CMH II** *(4 pts)* :
   - **CMH I** : peptides **endogènes** (cytosoliques, ex : viraux) dégradés par le protéasome, importés dans le RE via TAP, présentés aux **LT CD8+**.
   - **CMH II** : peptides **exogènes** internalisés par endocytose/phagocytose, dégradés en endolysosomes et chargés après retrait du fragment CLIP, présentés aux **LT CD4+**.
3. **Co-stimulation** *(2 pts)* : Signal 1 (TCR reconnaissant peptide-CMH) + Signal 2 (CD28 sur le LT reconnaissant B7/CD80-86 sur la CPA mature). Sans Signal 2, le LT devient **anergique** (tolérance périphérique).`,
  },
  {
    id: 'exam-l3-final',
    niveau: 'L3 (Licence 3)',
    title: 'Examen Annuel L3 — Neurobiologie & Biologie du Développement',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 120,
    totalPoints: 20,
    topicsCovered: [
      'Plasticité synaptique (LTP/LTD) et neurotransmetteurs',
      'Gastrulation et morphogènes embryonnaires',
      'Gènes homéotiques Hox et cellules souches',
    ],
    enonceMarkdown: `## Partie I — Neurobiologie Cellulaire (10 points)
1. Expliquez pourquoi le récepteur glutamatergique **NMDA** est qualifié de **détecteur de coïncidence moléculaire** dans l’induction de la potentialisation à long terme (LTP) hippocampique. *(5 pts)*
2. Distinguez un neurotransmetteur excitateur rapide (glutamate sur AMPA), un neurotransmetteur inhibiteur (GABA sur $\\text{GABA}_A$) et un neuromodulateur métabotropique (dopamine sur $D_1/D_2$). *(5 pts)*

## Partie II — Biologie du Développement (10 points)
1. Décrivez le modèle du « drapeau français » de Lewis Wolpert : comment un gradient continu de morphogène (ex : Bicoïd ou Sonic Hedgehog) peut-il générer des frontières cellulaires nettes entre trois types cellulaires distincts ? *(4 pts)*
2. Définissez la **colinéarité spatiale et temporelle** des gènes homéotiques **Hox** le long de l’axe antéro-postérieur, et prédisez la conséquence d’une mutation perte-de-fonction d’un gène *Hox* postérieur (homéose). *(4 pts)*
3. Comparez une cellule souche **pluripotente (ESC/iPSC)** et une cellule souche **multipotente adulte** (ex : hématopoïétique). *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **Récepteur NMDA et LTP** *(5 pts)* : le canal NMDA nécessite simultanément : (1) la **fixation du glutamate** présynaptique et (2) une **dépolarisation postsynaptique préalable** (fournie par les récepteurs AMPA) qui expulse l’ion **$Mg^{2+}$** bloquant le pore. L’entrée massive de **$Ca^{2+}$** par le NMDA active la kinase **CaMKII**, déclenchant l’insertion de nouveaux récepteurs AMPA à la membrane postsynaptique (= renforcement durable de la synapse, LTP).
2. **Neurotransmetteurs** *(5 pts)* : Glutamate/AMPA = canal ionotrope perméable à $Na^+$ (PPSE rapide) ; GABA/$\\text{GABA}_A$ = canal ionotrope perméable à $Cl^-$ (PPSI hyperpolarisant) ; Dopamine/$D_1, D_2$ = récepteurs couplés aux protéines G ($G_s$ ou $G_i$) modulant lentement l’AMPc et l’excitabilité neuronale.

### Partie II (10 points)
1. **Modèle du drapeau français** *(4 pts)* : un morphogène diffusant depuis une source locale forme un gradient de concentration. Les cellules exposées interprètent des **seuils discrets** de concentration ($C > S_1 \\rightarrow$ destin A ; $S_2 < C < S_1 \\rightarrow$ destin B ; $C < S_2 \\rightarrow$ destin C) en activant différents réseaux de facteurs de transcription grâce à des boucles d’inhibition mutuelle qui tranchent nettement les frontières.
2. **Gènes Hox** *(4 pts)* : l’ordre physique des gènes Hox de $3'$ vers $5'$ sur le chromosome reproduit exactement l’ordre spatial et temporel de leur expression de l’extrémité antérieure vers la postérieure. Une perte de fonction provoque souvent une **transformation homéotique antérieure** (un segment postérieur adopte l’identité du segment immédiatement antérieur).
3. **Pluripotente vs Multipotente** *(2 pts)* : pluripotente = capable de générer **tous les types cellulaires des trois feuillets embryonnaires** (ectoderme, mésoderme, endoderme) ; multipotente = restreinte aux lignages d’un **seul tissu ou feuillet** (ex : sang pour la CSH).`,
  },

  // 7. MASTER 1 (M1)
  {
    id: 'exam-m1-s1',
    niveau: 'Master 1 (M1)',
    title: 'Partiel M1 — Génomique, RNA-seq & Biostatistiques',
    sessionKind: 'Semestre 1',
    durationMinutes: 150,
    totalPoints: 20,
    topicsCovered: [
      'Transcriptomique RNA-seq et scRNA-seq',
      'Normalisation et correction des tests multiples (FDR)',
      'Analyse en composantes principales (ACP)',
    ],
    enonceMarkdown: `## Partie I — Analyse Transcriptomique & Bioinformatique (11 points)
1. Expliquez pourquoi l’on ne doit pas comparer des comptes bruts de lectures (*raw counts*) RNA-seq directement entre deux échantillons, et distinguez la normalisation **TPM/FPKM** de la normalisation par facteurs de taille (**DESeq2**) pour l’analyse d’expression différentielle. *(4 pts)*
2. Dans une expérience de **scRNA-seq** (10x Genomics), expliquez le rôle respectif du **code-barres cellulaire** (*cell barcode*) et de l’**UMI** (*Unique Molecular Identifier*). *(4 pts)*
3. Sur un *Volcano plot* ($-\\log_{10}(p_{\\text{adj}})$ en fonction de $\\log_2(\\text{Fold Change})$), où se situent les gènes significativement sur-exprimés biologiquement ? *(3 pts)*

## Partie II — Biostatistiques & Planification (9 points)
Un chercheur teste l’expression différentielle de $20\\,000$ gènes entre un groupe contrôle ($n=6$) et un groupe traité ($n=6$) au seuil nominal $\\alpha = 0{,}05$.
1. S’il n’applique aucune correction statistique et que **tous** les gènes sont en réalité sous l’hypothèse nulle $H_0$, combien de faux positifs obtiendra-t-il en moyenne ? *(2 pts)*
2. Expliquez la différence conceptuelle entre le contrôle du **FWER** (Bonferroni) et le contrôle du **FDR** (Benjamini-Hochberg), et pourquoi le FDR est préféré en génomique. *(4 pts)*
3. Dans une **ACP** (*PCA*) sur des données transcriptomiques, à quoi correspondent les axes PC1 et PC2, et que suspecter si PC1 sépare strictement les échantillons par date d’extraction plutôt que par condition biologique ? *(3 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (11 points)
1. **Normalisation RNA-seq** *(4 pts)* : les comptes bruts dépendent de la profondeur de séquençage et de la longueur des transcrits. **TPM** corrige la longueur du gène puis la profondeur (adapté pour comparer deux gènes dans un même échantillon), tandis que **DESeq2** calcule un facteur de taille robuste (médiane des ratios) insensible à quelques gènes hyper-exprimés pour comparer un gène entre conditions dans un modèle binomial négatif.
2. **Code-barres & UMI** *(4 pts)* : le **cell barcode** identifie la cellule d’origine de chaque lecture (perle/gouttelette) ; l’**UMI** étiquette chaque molécule d’ARNm unique avant amplification PCR afin d’éliminer le biais d’amplification (comptage exact de transcrits).
3. **Volcano plot** *(3 pts)* : dans le **quadrant supérieur droit** (grand $\\log_2\\text{FC} > 0$, typiquement $\\ge 1$, et grand $-\\log_{10}(p_{\\text{adj}})$, c’est-à-dire $p_{\\text{adj}} < 0{,}05$).

### Partie II (9 points)
1. **Faux positifs** *(2 pts)* : $20\\,000 \\times 0{,}05 = \\mathbf{1\\,000}$ faux positifs attendus par pur hasard.
2. **Bonferroni vs FDR** *(4 pts)* : Bonferroni contrôle la probabilité d’avoir **au moins 1 faux positif** parmi tous les tests ($\\alpha / 20\\,000 = 2{,}5\\cdot 10^{-6}$), ce qui est trop conservateur et tue la puissance statistique. Benjamini-Hochberg contrôle la **proportion attendue de faux positifs parmi les découvertes** (ex : FDR $5\\%$), offrant un bien meilleur compromis sensibilité/spécificité en omiques.
3. **ACP & Effet lot** *(3 pts)* : PC1 et PC2 sont les combinaisons linéaires orthogonales capturant le maximum de variance du jeu de données. Si PC1 sépare par date d’extraction, il existe un **effet lot (*batch effect*)** technique majeur à corriger avant interprétation.`,
  },
  {
    id: 'exam-m1-final',
    niveau: 'Master 1 (M1)',
    title: 'Examen Annuel M1 — Oncologie Moléculaire & Signalisation',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 150,
    totalPoints: 20,
    topicsCovered: [
      'Voies MAPK/ERK et PI3K/AKT/mTOR',
      'Oncogènes et suppresseurs de tumeurs (p53, Rb)',
      'Microenvironnement tumoral et immunothérapie',
    ],
    enonceMarkdown: `## Partie I — Signalisation & Oncogenèse (12 points)
1. Tracez la cascade d’activation de la voie **RTK $\\rightarrow$ RAS $\\rightarrow$ RAF $\\rightarrow$ MEK $\\rightarrow$ ERK**, et expliquez pourquoi une mutation *BRAF V600E* rend la prolifération cellulaire indépendante des facteurs de croissance. *(4 pts)*
2. Comparez la génétique cellulaire d’un **proto-oncogène** (ex : *RAS*) et d’un **gène suppresseur de tumeur** (ex : *RB1* selon l’hypothèse des deux coups de Knudson). *(4 pts)*
3. Expliquez comment la protéine **p53** répond à une cassure double brin de l’ADN (rôle de ATM/CHK2, MDM2, p21 et Bax). *(4 pts)*

## Partie II — Cas d’Oncologie Translationnelle (8 points)
Une tumeur solide présente une forte expression de **PD-L1** à la surface des cellules cancéreuses et une forte hypoxie interne (activation de **HIF-1$\\alpha$**).
1. Expliquez comment **HIF-1$\\alpha$** favorise l’angiogenèse tumorale et la reprogrammation métabolique (effet Warburg). *(4 pts)*
2. Quel est le mécanisme d’action d’un anticorps thérapeutique **anti-PD-1** dans cette tumeur, et pourquoi la présence préalable de lymphocytes T infiltrants (tumeur « chaude ») prédit-elle une meilleure réponse clinique ? *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (12 points)
1. **Voie MAPK** *(4 pts)* : ligand $\\rightarrow$ dimérisation et autophosphorylation du RTK $\\rightarrow$ recrutement GRB2-SOS $\\rightarrow$ échange GDP$\\rightarrow$GTP sur **RAS** $\\rightarrow$ recrutement/activation de **RAF** (Ser/Thr kinase) $\\rightarrow$ phosphorylation de **MEK** $\\rightarrow$ phosphorylation de **ERK**, qui entre dans le noyau activer des facteurs de transcription (Myc, Fos/Jun). La mutation *BRAF V600E* mime une phosphorylation constitutive (acide glutamique chargé négativement), maintenant RAF/MEK/ERK actifs en permanence sans aucun signal amont.
2. **Oncogène vs Suppresseur** *(4 pts)* : un oncogène résulte d’une mutation **gain-de-fonction dominante** (un seul allèle muté suffit au niveau somatique). Un suppresseur de tumeur agit de façon **récessive au niveau cellulaire** : il faut inactiver **les deux allèles** (*two-hit hypothesis* de Knudson) pour perdre le frein au cycle cellulaire.
3. **Axe p53** *(4 pts)* : les cassures activent **ATM/CHK2** qui phosphorylent p53 et empêchent son ubiquitination/dégradation par **MDM2**. Stabilisée, p53 transactive **p21** (inhibiteur de CDK $\\rightarrow$ arrêt en $G_1$ pour réparation) ou, si les dégâts sont irréparables, des gènes pro-apoptotiques comme **BAX/PUMA**.

### Partie II (8 points)
1. **HIF-1$\\alpha$ et tumeur** *(4 pts)* : en hypoxie, HIF-1$\\alpha$ n’est plus hydroxylé/dégradé par VHL ; il active **VEGF** (néo-angiogenèse tumorale) ainsi que les transporteurs GLUT1 et enzymes glycolytiques (LDHA), orientant le métabolisme vers la glycolyse aérobie rapide (effet Warburg).
2. **Anti-PD-1** *(4 pts)* : l’interaction PD-1 (sur les LT) / PD-L1 (sur la tumeur) transmet un signal inhibiteur d’épuisement via SHP2. L’anticorps anti-PD-1 bloque ce frein et réactive la cytotoxicité T préexistante. S’il n’y a aucun LT infiltrant dans la tumeur (tumeur « froide »), lever le frein ne peut rien réactiver localement.`,
  },

  // 8. MASTER 2 (M2)
  {
    id: 'exam-m2-s1',
    niveau: 'Master 2 (M2)',
    title: 'Partiel M2 — Biologie Structurale, Protéomique & CRISPR',
    sessionKind: 'Semestre 1',
    durationMinutes: 150,
    totalPoints: 20,
    topicsCovered: [
      'Spectrométrie de masse LC-MS/MS',
      'Cristallographie, AlphaFold et scores pLDDT',
      'CRISPR-Cas9, Base Editing et Prime Editing',
    ],
    enonceMarkdown: `## Partie I — Protéomique & Biologie Structurale (10 points)
1. Décrivez le principe d’une expérience **LC-MS/MS** *bottom-up* (digestion trypsique, séparation chromatographique, spectre MS1 vs fragmentation MS2 pour séquencer le peptide). *(4 pts)*
2. En interprétant une prédiction structurale **AlphaFold**, que signifient un score **pLDDT** $> 90$ par rapport à un domaine avec pLDDT $< 50$, et quel indicateur complémentaire (**PAE**) permet d’évaluer l’orientation relative de deux domaines ou deux sous-unités d’un complexe ? *(4 pts)*
3. Pourquoi la **phosphoprotéomique** nécessite-t-elle une étape préalable d’enrichissement (ex : billes $\\text{TiO}_2$ ou IMAC) avant l’analyse MS ? *(2 pts)*

## Partie II — Ingénierie Génomique Thérapeutique (10 points)
Un laboratoire souhaite corriger une mutation pathogène ponctuelle ($A\\cdot T \\rightarrow G\\cdot C$) dans des cellules souches hématopoïétiques sans induire de cassures double brin (DSB) ni de délétions aléatoires *indels*.
1. Pourquoi la nucléase **SpCas9 sauvage** + matrice donneur HDR est-elle risquée et inefficace pour cet objectif dans des cellules peu prolifératives ? *(3 pts)*
2. Quelle plateforme d’édition de nouvelle génération (**Base Editor ABE/CBE** ou **Prime Editor**) est la mieux adaptée pour réparer cette transition sans cassure double brin ? Décrivez son architecture moléculaire précise (Cas9 nickase, domaine catalytique, ARN guide). *(5 pts)*
3. Quels risques *off-target* et de réarrangement chromosomique faut-il évaluer avant passage clinique ? *(2 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **LC-MS/MS *bottom-up*** *(4 pts)* : extraction et digestion des protéines par la trypsine (clivage après Lys/Arg) $\\rightarrow$ séparation des peptides par chromatographie liquide (nanoLC) $\\rightarrow$ ionisation douce (ESI) $\\rightarrow$ **MS1** mesure le ratio $m/z$ des peptides intacts $\\rightarrow$ sélection et fragmentation (HCD/CID) des ions précurseurs en **MS2**, produisant des séries d’ions $b$ et $y$ permettant de déduire la séquence et les modifications post-traductionnelles.
2. **AlphaFold pLDDT et PAE** *(4 pts)* : **pLDDT $> 90$** indique une confiance locale atomique élevée ; **pLDDT $< 50$** correspond souvent à une **région intrinsèquement désordonnée (IDR)**. Le **PAE (*Predicted Aligned Error*)** mesure la confiance sur la position/orientation relative entre paires de résidus, essentielle pour savoir si deux domaines ou deux protéines interagissent rigidement.
3. **Phosphoprotéomique** *(2 pts)* : les phosphopeptides sont présents en très faible stœchiométrie par rapport aux peptides non phosphorylés et s’ionisent moins bien en mode positif ; l’enrichissement par affinité sur $\\text{TiO}_2$/IMAC est indispensable pour les détecter.

### Partie II (10 points)
1. **Limites de Cas9-HDR** *(3 pts)* : la voie **NHEJ** prédomine très largement sur HDR (surtout en $G_0/G_1$), créant des *indels* indésirables ; de plus, les DSB peuvent déclencher une réponse p53, des grandes délétions ou des translocations.
2. **Base Editing / Prime Editing** *(5 pts)* : pour revenir de $G\\cdot C \\rightarrow A\\cdot T$, un **Cytosine Base Editor (CBE)** (ou Prime Editor) est optimal. Le CBE fusionne une **nCas9(D10A)** (coupe un seul brin), une **cytidine désaminase** convertissant $C \\rightarrow U$ dans la boucle R-loop simple brin, et un inhibiteur **UGI** bloquant l’excision de l’uracile, transformant $C\\cdot G$ en $T\\cdot A$ après réplication/réparation sans jamais couper les deux brins. (Le Prime Editing associe nCas9(H840A) + transcriptase inverse + pegRNA pour écrire tout type de correction sans DSB).
3. **Sécurité préclinique** *(2 pts)* : recherche de sites *off-target* ADN (GUIDE-seq / CIRCLE-seq), désamination parasite de l’ARN et caryotype/séquençage long-read pour écarter chromothripsis ou translocations.`,
  },
  {
    id: 'exam-m2-final',
    niveau: 'Master 2 (M2)',
    title: 'Examen Annuel M2 — Thérapies Avancées & Pharmacologie',
    sessionKind: 'Synthèse Annuelle',
    durationMinutes: 150,
    totalPoints: 20,
    topicsCovered: [
      'Vecteurs AAV, thérapies CAR-T et vaccins ARNm',
      'Pharmacodynamie, criblage HTS et ADME',
      'Essais cliniques phases I à IV',
    ],
    enonceMarkdown: `## Partie I — Biothérapies & Vectorologie (10 points)
1. Comparez un vecteur **AAV** et un **vecteur lentiviral** pour la thérapie génique (intégration génomique, capacité d’empaquetage en kb, persistance dans des neurones post-mitotiques vs cellules souches en division). *(4 pts)*
2. Décrivez l’architecture d’un récepteur chimérique **CAR** de deuxième génération (ectodomaine scFv, domaine transmembranaire, domaine co-stimulateur CD28 ou 4-1BB, CD3$\\zeta$) et expliquez deux toxicités cliniques majeures des thérapies CAR-T (CRS et ICANS). *(4 pts)*
3. Quel rôle jouent les nucléosides modifiés (ex : N1-méthylpseudouridine) et les nanoparticules lipidiques (LNP) dans un ARNm thérapeutique ? *(2 pts)*

## Partie II — Pharmacologie & Développement Clinique (10 points)
On crible une molécule candidate $M$ inhibant une kinase cible : $IC_{50} = 12\\text{ nM}$ sur l’enzyme purifiée, $EC_{50} = 450\\text{ nM}$ sur cellules entières, biodisponibilité orale $F = 8\\%$, demi-vie hépatique microsomale courte ($t_{1/2} = 11\\text{ min}$).
1. Expliquez l’écart d’un facteur $\\sim 37$ entre l’$IC_{50}$ biochimique et l’$EC_{50}$ cellulaire. *(3 pts)*
2. Quel paramètre ADME explique principalement la faible biodisponibilité orale ($8\\%$), et quelles modifications de chimie médicinale proposez-vous ? *(3 pts)*
3. Décrivez les objectifs respectifs des essais cliniques de **Phase I**, **Phase II** et **Phase III**. *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **AAV vs Lentivirus** *(4 pts)* :
   - **AAV** : capacité limitée ($\\sim 4{,}7\\text{ kb}$), reste majoritairement **épisomal**, faible risque de mutagenèse insertionnelle, idéal pour tissus post-mitotiques (neurones, rétine, muscle, foie).
   - **Lentivirus** : capacité plus grande ($\\sim 8\\text{–}9\\text{ kb}$), **s’intègre** dans le génome hôte, indispensable pour des cellules qui se divisent activement (cellules souches hématopoïétiques ou lymphocytes T CAR-T) afin que le transgène soit transmis aux cellules filles.
2. **CAR-T et toxicités** *(4 pts)* : scFv reconnaît l’antigène tumoral (ex : CD19) indépendamment du CMH ; CD3$\\zeta$ + CD28/4-1BB déclenchent activation, prolifération et lyse tumorale. Toxicités : **CRS** (syndrome de relargage des cytokines massif IL-6/IFN-$\\gamma$, traité par tocilizumab) et **ICANS** (neurotoxicité).
3. **ARNm thérapeutique** *(2 pts)* : la N1-méthylpseudouridine évite la reconnaissance par les récepteurs innés **TLR7/8** et augmente la traduction ; la LNP protège l’ARNm des RNases et facilite l’endocytose et l’échappement endosomal.

### Partie II (10 points)
1. **Écart $IC_{50}$ vs $EC_{50}$** *(3 pts)* : en cellule entière, le composé doit franchir la membrane plasmique, résister à l’efflux (P-gp) et entrer en compétition avec la forte concentration intracellulaire d’**ATP ($1\\text{–}5\\text{ mM}$)** contre quelques micromolaires dans l’essai *in vitro*.
2. **Métabolisme ADME** *(3 pts)* : la demi-vie microsomale très courte ($11\\text{ min}$) révèle un fort **effet de premier passage hépatique (CYP450)** ; on peut bloquer le site métabolique sensible par fluorination, réduire la lipophilie (logP) ou ajouter un groupe protecteur stérique.
3. **Phases cliniques** *(4 pts)* : **Phase I** = tolérance, sécurité, pharmacocinétique et dose maximale tolérée (petits effectifs) ; **Phase II** = preuve de concept d’efficacité et recherche de dose optimale ; **Phase III** = essai comparatif randomisé large échelle versus traitement de référence pour autorisation de mise sur le marché.`,
  },

  // 9. DOCTORAT
  {
    id: 'exam-doc-s1',
    niveau: 'Doctorat',
    title: 'Examen Doctoral 1 — Épigénétique, Chromatine 3D & Cryo-EM',
    sessionKind: 'Concours / Doctorat',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Code des histones, méthylation ADN et TAD (Hi-C)',
      'Cryo-EM SPA, résolution et cryo-ET',
      'Dynamique moléculaire et paysages énergétiques',
    ],
    enonceMarkdown: `## Partie I — Épigénétique & Architecture Nucléaire 3D (10 points)
1. Comparez les complexes antagonistes **Polycomb (PRC2/H3K27me3)** et **Trithorax/COMPASS (H3K4me3)** dans le maintien de la mémoire transcriptionnelle cellulaire, en incluant le concept de promoteurs **bivalents** dans les cellules souches embryonnaires. *(4 pts)*
2. En **Hi-C**, décrivez comment l’extrusion de boucle (*loop extrusion*) par la **cohésine** et la protéine barrière **CTCF** orientée en convergence forme des domaines topologiquement associés (**TAD**). Que se passe-t-il si une inversion génomique retourne un motif CTCF ? *(4 pts)*
3. Quel est le rôle de la méthylation dynamique **$m^6A$** sur les ARNm (lecteurs YTHDF, effaceurs FTO/ALKBH5) ? *(2 pts)*

## Partie II — Cryo-EM & Dynamique Macromoléculaire (10 points)
1. Dans la reconstruction 3D par **cryo-EM à particule unique (SPA)**, expliquez : (a) l’intérêt de la vitrification ultra-rapide dans l’éthane liquide, (b) comment la classification 3D traite l’**hétérogénéité conformationnelle** d’un complexe macromoléculaire, et (c) le critère **FSC $0{,}143$** (*Fourier Shell Correlation*). *(6 pts)*
2. Pourquoi la **tomographie cryo-électronique (cryo-ET)** couplée à la découpe par faisceau d’ions focalisé (**cryo-FIB**) révolutionne-t-elle l’étude des organites par rapport à la SPA purifiée ? *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **Polycomb vs Trithorax** *(4 pts)* : PRC2 dépose **H3K27me3** (répression facultative et compaction), tandis que Trithorax dépose **H3K4me3** (activation transcriptionnelle). Les promoteurs des gènes du développement dans les ESC portent simultanément H3K4me3 et H3K27me3 (**chromatine bivalente**), les maintenant prêts à être activés ou réprimés de façon irréversible lors de la différenciation.
2. **Extrusion de boucle et TAD** *(4 pts)* : l’anneau cohésine extrude la fibre chromatinienne jusqu’à rencontrer deux sites **CTCF convergents** qui bloquent l’extrusion et isolent les interactions *enhancer–promoteur* à l’intérieur d’un TAD. Inverser un site CTCF supprime la frontière, provoquant un *enhancer hijacking* pathologique avec un TAD voisin.
3. **Épitranscriptomique $m^6A$** *(2 pts)* : modification réversible recrutant des lecteurs (YTHDF1/2/3, YTHDC1) pour réguler l’épissage, l’export nucléaire, la traduction et la dégradation rapide des ARNm.

### Partie II (10 points)
1. **Cryo-EM SPA** *(6 pts)* :
   - (a) La **vitrification** piège l’échantillon hydraté dans une glace amorphe non cristalline, préservant l’état natif sans cristaux destructeurs.
   - (b) La **classification 3D** par maximum de vraisemblance répartit les centaines de milliers de projections 2D bruitées en plusieurs volumes 3D distincts correspondant aux états fonctionnels coexistants (ouvert, fermé, lié au ligand).
   - (c) La **FSC $0{,}143$** compare la corrélation dans l’espace de Fourier de deux demi-cartes reconstruites indépendamment (*gold-standard*) pour mesurer objectivement la résolution atteinte.
2. **Cryo-FIB + Cryo-ET** *(4 pts)* : le cryo-FIB amincit une cellule entière congelée en lamelle fine ($\\sim 150\\text{ nm}$) transparente aux électrons, et la tomographie acquiert une série d’inclinaisons permettant de voir les complexes macromoléculaires **in situ dans leur contexte membranaire et cellulaire natif** sans purification destructrice.`,
  },
  {
    id: 'exam-doc-final',
    niveau: 'Doctorat',
    title: 'Examen Doctoral 2 — Conception Expérimentale & Publication',
    sessionKind: 'Concours / Doctorat',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Protocoles contrôlés et prévention des biais',
      'Puissance statistique et reproductibilité',
      'Structure IMRaD, peer-review et éthique scientifique',
    ],
    enonceMarkdown: `## Partie I — Audit Méthodologique d’un Protocole Expérimental (12 points)
Un doctorant teste l’effet d’une nouvelle petite molécule *CompX* (dissoute dans du DMSO) sur la survie neuronale *in vitro* :
- Il cultive $3$ puits de neurones issus d’une seule préparation primaire : $1$ puits reçoit *CompX* ($10\\,\\mu\\text{M}$ dans DMSO) et $2$ puits ne reçoivent rien.
- Après $48\\text{ h}$, il mesure la survie dans $5$ champs microscopiques par puits et conclut à un effet significatif avec $n = 15$ champs ($p = 0{,}012$).
1. Identifiez **quatre failles méthodologiques ou statistiques majeures** dans cette expérience (contrôle véhicule, pseudo-réplication, aveuglement, courbe dose-réponse). *(8 pts)*
2. Proposez un plan expérimental rigoureux, reproductible et correctement répliqué pour valider ou réfuter l’effet neuroprotecteur de *CompX*. *(4 pts)*

## Partie II — Rédaction Scientifique & Revue par les Pairs (8 points)
1. Expliquez les fonctions distinctes des sections **Résultats** et **Discussion** dans un manuscrit au format **IMRaD**. *(3 pts)*
2. Vous recevez deux commentaires critiques d’un relecteur (*reviewer*) : l’un demande une expérience de sauvetage (*rescue*) avec un mutant catalytiquement mort, l’autre demande d’ajouter des données brutes accessibles. Comment rédigez-vous votre lettre de réponse (*rebuttal letter*) de façon professionnelle et convaincante ? *(5 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (12 points)
1. **Quatre failles majeures** *(8 pts)* :
   - **Absence de contrôle véhicule (DMSO)** : le groupe témoin ne reçoit pas de DMSO ; tout effet observé pourrait venir du solvant.
   - **Pseudo-réplication ($n$ biologique $= 1$)** : les $5$ champs par puits proviennent de la **même culture primaire** ($N = 1$ expérience biologique indépendante), gonflant artificiellement $n = 15$ et abaissant faussement la $p$-value.
   - **Absence de randomisation et d’aveuglement (*blinding*)** : biais inconscient dans le choix des champs microscopiques comptés.
   - **Dose unique ($10\\,\\mu\\text{M}$) et absence d’essai de toxicité/spécificité** : aucune courbe dose-réponse ni validation de la cible.
2. **Plan corrigé** *(4 pts)* : réaliser au moins **$N \\ge 3$ à $5$ préparations biologiques indépendantes** (réplicats biologiques vrais), inclure un contrôle **véhicule DMSO à concentration finale identique**, randomiser les puits, compter en **double aveugle** avec analyse d’images automatisée, et tracer une courbe dose-réponse ($0{,}1\\text{ à }30\\,\\mu\\text{M}$) analysée par tests mixtes ou ANOVA par expérience.

### Partie II (8 points)
1. **Résultats vs Discussion** *(3 pts)* : les **Résultats** présentent objectivement les faits observés, contrôles, effectifs $N$ et statistiques sans spéculation ; la **Discussion** interprète ces faits au regard de la littérature, propose des modèles mécanistiques et expose honnêtement les limites et perspectives.
2. **Lettre de réponse (*Rebuttal*)** *(5 pts)* : remercier les relecteurs de façon constructive, répondre **point par point** en citant exactement les lignes/figures modifiées, exécuter l’expérience de sauvetage (*rescue* sauvage vs mutant catalytique mort) qui démontre la causalité, et déposer les tableaux/codes/données brutes dans un dépôt public pérenne (GEO, Zenodo, GitHub) avec numéro d’accession.`,
  },

  // 10. CHERCHEUR
  {
    id: 'exam-che-s1',
    niveau: 'Chercheur',
    title: 'Dossier Chercheur 1 — Biologie Synthétique, Modélisation & FBA',
    sessionKind: 'Concours / Doctorat',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Circuits génétiques synthétiques (Toggle switch, Repressilator)',
      'Modélisation stochastique et bruit intrinsèque',
      'Flux Balance Analysis (FBA) et génomes minimaux',
    ],
    enonceMarkdown: `## Partie I — Systèmes Dynamiques & Stochastiques (12 points)
1. Écrivez le principe mathématique de l’**interrupteur bistable (*toggle switch*)** de Gardner & Collins : pourquoi une boucle de répression mutuelle entre deux facteurs $R_1$ et $R_2$ exige-t-elle une **coopérativité (exposant de Hill $n \\ge 2$)** pour produire deux états stables distincts ? *(4 pts)*
2. Quelle condition topologique et cinétique permet au **repressilator** (3 répresseurs en anneau) d’osciller durablement sans amortissement, et pourquoi ajoute-t-on des étiquettes de dégradation rapide (*ssrA*) sur les protéines ? *(4 pts)*
3. Expliquez l’expérience des deux gènes rapporteurs (CFP et YFP sous promoteurs identiques dans une seule bactérie) permettant de quantifier séparément le **bruit intrinsèque** et le **bruit extrinsèque** dans la cellule. *(4 pts)*

## Partie II — Ingénierie Métabolique par FBA (8 points)
1. En **Flux Balance Analysis (FBA)**, donnez la signification de l’équation matricielle $S \\cdot \\mathbf{v} = \\mathbf{0}$, des bornes $[v_{\\min}, v_{\\max}]$ et de la fonction objectif $Z = \\mathbf{c}^T \\mathbf{v}$. *(4 pts)*
2. Pourquoi la FBA permet-elle d’optimiser les flux d’un génome complet de $2\\,000$ réactions sans connaître les constantes cinétiques $K_M$ et $k_{\\text{cat}}$ de chaque enzyme, et quelles sont deux limites fondamentales de la FBA classique ? *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (12 points)
1. **Bistabilité et Hill $n \\ge 2$** *(4 pts)* : avec $n = 1$ (répression hyperbolique sans coopérativité), les deux nulclines ne peuvent se couper qu’en **un seul point d’équilibre stable** (monostabilité). Avec $n \\ge 2$, la courbe de réponse devient sigmoïdale et les deux nulclines se coupent en **trois points** : deux états stables asymétriques (Haut/Bas et Bas/Haut) séparés par un col instable.
2. **Oscillations du Repressilator** *(4 pts)* : une boucle négative avec un **nombre impair de nœuds** ($3$), un gain suffisant (forte coopérativité) et des demi-vies comparables d’ARNm et de protéines. Les étiquettes *ssrA* accélèrent la protéolyse pour que la concentration protéique réponde vite au lieu d’intégrer et d’amortir le signal.
3. **Bruit intrinsèque vs extrinsèque** *(4 pts)* : deux promoteurs identiques partageant le même cytoplasme subissent les mêmes fluctuations globales (ribosomes, ARN polymérases = **bruit extrinsèque**, corrélé sur l’axe $CFP = YFP$). L’écart entre CFP et YFP au sein d’une même cellule (dispersion perpendiculaire) mesure exactement le **bruit intrinsèque** dû aux événements stochastiques indépendants sur chaque promoteur.

### Partie II (8 points)
1. **Formulation FBA** *(4 pts)* : $S \\cdot \\mathbf{v} = \\mathbf{0}$ impose l’**état quasi-stationnaire stœchiométrique** (aucun métabolite interne ne s’accumule indéfiniment) ; $[v_{\\min}, v_{\\max}]$ encode la réversibilité thermodynamique et les capacités maximales d’absorption/réaction ; $Z$ définit le critère biologique ou industriel maximisé (biomasse ou rendement produit) par programmation linéaire.
2. **Avantages et limites** *(4 pts)* : l’hypothèse d’état stationnaire réduit la dynamique non linéaire à un système algébrique linéaire utilisant uniquement la stœchiométrie connue des réactions. **Limites** : (1) la FBA classique ignore la régulation allostérique/transcriptionnelle et les concentrations réelles de métabolites, et (2) plusieurs vecteurs de flux optimaux peuvent donner la même croissance (dégénérescence de l’optimum).`,
  },
  {
    id: 'exam-che-final',
    niveau: 'Chercheur',
    title: 'Dossier Chercheur 2 — Immuno-oncologie & IA Protéique',
    sessionKind: 'Concours / Doctorat',
    durationMinutes: 180,
    totalPoints: 20,
    topicsCovered: [
      'Néoantigènes, épuisement T et biopsies liquides ctDNA',
      'Modèles de langage protéiques (PLM) et design de novo',
      'Multi-omique spatiale et jumeaux numériques',
    ],
    enonceMarkdown: `## Partie I — Immuno-oncologie & Médecine Translationnelle (10 points)
1. Décrivez le pipeline bioinformatique complet permettant de passer d’une biopsie tumorale et sanguine d’un patient à la conception d’un **vaccin personnalisé à ARNm** ciblant $20$ néoantigènes. *(4 pts)*
2. Distinguez l’état d’épuisement T réversible (**$T_{\\text{ex}}$ progéniteurs TCF1+**) de l’état d’épuisement terminal (**TOX+ / PD-1$^{++}$ / TIM-3+**), et expliquez l’implication pour la réponse aux inhibiteurs anti-PD-1. *(3 pts)*
3. Comment la détection longitudinale d’**ADN tumoral circulant (ctDNA)** permet-elle de détecter une maladie résiduelle minimale (MRD) avant toute récidive visible au scanner ? *(3 pts)*

## Partie II — IA Scientifique & Biologie Computationnelle (10 points)
1. Expliquez comment un **modèle de langage protéique (PLM)** entraîné par prédiction de résidus masqués sur des centaines de millions de séquences évolutives capture la structure 3D et les contraintes fonctionnelles sans alignement multiple explicite, et comment des modèles de diffusion générative (**RFdiffusion + ProteinMPNN**) conçoivent une enzyme ou un liant *de novo*. *(6 pts)*
2. Pourquoi l’**intégration multi-omique spatiale** (transcriptomique spatiale + protéomique multiplexée) surpasse-t-elle le scRNA-seq dissocié pour comprendre les niches tumorales ? *(4 pts)*`,
    correctionMarkdown: `## Corrigé détaillé — Barème sur 20 points

### Partie I (10 points)
1. **Pipeline néoantigènes** *(4 pts)* : WES apparié tumeur/sang pour détecter les mutations somatiques $\\rightarrow$ RNA-seq pour confirmer l’expression des allèles mutés $\\rightarrow$ typage HLA classe I/II du patient $\\rightarrow$ prédiction du clivage protéasomal et de l’affinité peptide–CMH (NetMHCpan) + priorisation des clones clonaux $\\rightarrow$ assemblage en tandem dans un ARNm modifié encapsulé en LNP.
2. **Sous-populations d’épuisement T** *(3 pts)* : les **$T_{\\text{ex}}$ progéniteurs ($\\text{TCF1}^+ \\text{PD-1}^{\\text{int}}$)** conservent une capacité d’auto-renouvellement et prolifèrent massivement en réponse aux anti-PD-1 ; au contraire, les cellules **épuisées terminales ($\\text{TOX}^+ \\text{TCF1}^- \\text{TIM-3}^+$)** sont verrouillées épigénétiquement et ne se réactivent plus durablement.
3. **Biopsie liquide ctDNA** *(3 pts)* : les cellules tumorales résiduelles relarguent de courts fragments d’ADN portant les mutations somatiques propres à la tumeur dans le plasma ($t_{1/2} < 2\\text{ h}$). Le suivi ultra-sensible par séquençage profond ciblé (UMI) détecte la rechute moléculaire des mois avant l’apparition d’une masse radiologique.

### Partie II (10 points)
1. **PLM et Design *de novo*** *(6 pts)* : l’auto-attention sur des millions de séquences apprend la co-évolution des résidus en contact 3D et les contraintes physico-chimiques (ESM-2). Pour le design *de novo*, **RFdiffusion** génère un squelette peptidique 3D optimal autour d’un site cible ou motif catalytique, puis **ProteinMPNN** résout le problème du repliement inverse en choisissant la séquence d’acides aminés qui stabilise ce squelette avec un score pLDDT et une affinité élevés.
2. **Multi-omique spatiale** *(4 pts)* : le scRNA-seq dissocie le tissu et détruit l’architecture locale ; l’omique spatiale conserve les coordonnées $(x, y)$ exactes, révélant les gradients d’hypoxie, la proximité physique cellule-cellule et les interactions ligand-récepteur réelles au sein de chaque niche.`,
  },
];
