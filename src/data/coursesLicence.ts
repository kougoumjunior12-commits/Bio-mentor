export const COURSES_LICENCE: Record<string, string> = {
  // === L1 (LICENCE 1) ===
  'L1 (Licence 1)::Biologie Cellulaire::Organisation structurale de la cellule procaryote et eucaryote': `## 1. Définition complète et objectifs pédagogiques
L'organisation cellulaire oppose deux grands plans d'architecture du vivant : les **procaryotes** (Bactéries et Archées), cellules sans noyau vrai ni réseau membranaire interne, et les **eucaryotes** (Animaux, Végétaux, Champignons, Protistes), dotés d'un noyau enveloppé d'une double membrane et d'un système sophistiqué d'organites compartimentés.

## 2. Explication étape par étape
1. **Cellule procaryote ($1\\text{ à }5\\,\\mu\\text{m}$)** : chromosome circulaire unique localisé dans le **nucléoïde** (sans membrane nucléaire), plasmides accessoires, ribosomes **70S**, membrane plasmique entourée généralement d'une paroi (peptidoglycane chez les bactéries) et parfois d'une capsule ou de flagelles.
2. **Cellule eucaryote ($10\\text{ à }100\\,\\mu\\text{m}$)** :
   - **Noyau** : enveloppe nucléaire percée de pores nucléaires, chromatine (ADN + histones) et nucléole (assemblage des ribosomes **80S**).
   - **Système endomembranaire** : réticulum endoplasmique rugueux/lisse, appareil de Golgi, endosomes, lysosomes.
   - **Organites bioénergétiques semi-autonomes** : mitochondries (et chloroplastes chez les végétaux) possédant leur propre ADN circulaire et ribosomes 70S (origine **endosymbiotique**).
3. **Intérêt évolutif de la compartimentation** : séparer des réactions incompatibles (synthèse protéique vs dégradation acide lysosomale), concentrer les enzymes et augmenter considérablement la surface membranaire active.

## 3. Exemples concrets et généraux
- ***Escherichia coli* (procaryote)** : peut se diviser toutes les 20 minutes par scissiparité grâce à la transcription couplée directement à la traduction dans le même compartiment cytosolique.
- **Hépatocyte de mammifère (eucaryote)** : possède un abondant réticulum lisse pour la détoxification, des milliers de mitochondries et un appareil de Golgi développé pour sécréter l'albumine.

## 4. Tableau comparatif Procaryotes vs Eucaryotes

| Critère | Procaryotes | Eucaryotes |
| :--- | :--- | :--- |
| Taille typique | $0{,}5\\text{ à }5\\,\\mu\\text{m}$ | $10\\text{ à }100\\,\\mu\\text{m}$ |
| Enveloppe nucléaire | Absente (nucléoïde) | Double membrane + pores nucléaires |
| Ribosomes | 70S (50S + 30S) | 80S cytosoliques (et 70S mitochondriaux) |
| Division cellulaire | Scissiparité (fission binaire) | Mitose / Méiose via fuseau mitotique |

## 5. Résumé clé & Question de vérification
**À retenir :** La compartimentation par des membranes internes distingue fondamentalement les eucaryotes des procaryotes et permet la spécialisation métabolique des organites.
**Question :** Quel indice structural présent à l'intérieur des mitochondries témoigne de leur origine bactérienne endosymbiotique ?`,

  'L1 (Licence 1)::Biologie Cellulaire::Membrane plasmique, bicouche lipidique et transports membranaires': `## 1. Définition complète et objectifs pédagogiques
La **membrane plasmique** ($\\approx 7{,}5\\,\\text{nm}$ d'épaisseur) suit le modèle de la **mosaïque fluide** (Singer et Nicolson) : une bicouche asymétrique de phospholipides dans laquelle s'insèrent cholestérol, glycolipides et protéines transmembranaires assurant échanges sélectifs, adhérence et signalisation.

## 2. Explication étape par étape
1. **Architecture de la bicouche** : les phospholipides amphiphiles orientent leurs têtes polaires hydrophiles vers l'eau et leurs queues acides gras hydrophobes vers l'intérieur. Le cholestérol module la fluidité membranaire.
2. **Transports passifs (sans dépense d'ATP, selon le gradient)** :
   - **Diffusion simple** : petites molécules hydrophobes ($O_2, CO_2$, hormones stéroïdes) ou très petites polaires non chargées.
   - **Diffusion facilitée** : via **canaux ioniques** (très rapides, sélectifs) ou **perméases/transporteurs** (ex : GLUT pour le glucose, saturables).
3. **Transports actifs (contre le gradient, avec énergie)** :
   - **Primaire** : hydrolyse directe d'ATP (ex : pompe $Na^+/K^+$ ATPase exportant $3\\,Na^+$ pour $2\\,K^+$ importés).
   - **Secondaire (cotransport)** : utilise le gradient électrochimique de $Na^+$ ou $H^+$ créé par une pompe primaire (ex : symport $Na^+$/glucose SGLT1).
4. **Transports vésiculaires (macromolécules)** : endocytose (phagocytose, pinocytose, endocytose par récepteur/clathrine) et exocytose.

## 3. Exemples concrets et généraux
- **Absorption intestinale du glucose** : la pompe $Na^+/K^+$ basolatérale maintient une faible concentration intracellulaire de $Na^+$, permettant au symport SGLT1 apical d'importer activement le glucose même contre son gradient.
- **Aquaporines rénales** : canaux hydriques permettant un passage massif d'eau par osmose dans les néphrons.

## 4. Tableau des modes de transport membranaire

| Mode de transport | Sens par rapport au gradient | Consommation d'ATP | Saturation |
| :--- | :--- | :--- | :--- |
| Diffusion simple | Descendant ($+ \\rightarrow -$) | Non | Non |
| Diffusion facilitée | Descendant ($+ \\rightarrow -$) | Non | Oui (pour perméases) |
| Transport actif primaire | Ascendant ($- \\rightarrow +$) | **Oui (directe)** | Oui |
| Transport actif secondaire | Ascendant (couplé à un ion) | **Oui (indirecte)** | Oui |

## 5. Résumé clé & Question de vérification
**À retenir :** Imperméable aux ions et grosses molécules polaires, la bicouche lipidique délègue à ses protéines membranaires le contrôle précis de chaque flux entrant et sortant.
**Question :** Que se passe-t-il pour l'importation de glucose via le symport SGLT1 si l'on inhibe la pompe $Na^+/K^+$ ATPase avec de l'ouabaïne ?`,

  'L1 (Licence 1)::Biologie Cellulaire::Système endomembranaire, réticulum endoplasmique et appareil de Golgi': `## 1. Définition complète et objectifs pédagogiques
Le **système endomembranaire** regroupe un ensemble de compartiments communiquant par continuité ou par **trafic vésiculaire** : enveloppe nucléaire, réticulum endoplasmique (RE), appareil de Golgi, endosomes, lysosomes et vacuoles. Il orchestre la synthèse, la maturation et l'adressage des protéines et lipides.

## 2. Explication étape par étape
1. **Réticulum endoplasmique rugueux (RER)** : couvert de ribosomes, il assure la **translocation co-traductionnelle** des protéines sécrétées, membranaires ou lysosomales (grâce au peptide signal et à la particule SRP), le repliement assisté par chaperonnes et la **N-glycosylation** initiale.
2. **Réticulum endoplasmique lisse (REL)** : dépourvu de ribosomes, il synthétise les phospholipides et stéroïdes, stocke les ions $Ca^{2+}$ et assure la détoxification cellulaire.
3. **Appareil de Golgi (polarité *cis* $\\rightarrow$ *médian* $\\rightarrow$ *trans*)** : reçoit les vésicules COPII du RE sur sa face *cis*, modifie les chaînes glucidiques (maturation des glycanes, O-glycosylation) et trie les molécules dans le réseau *trans*-Golgien (TGN).
4. **Adressage final et dégradation** :
   - Vers les **lysosomes** (enzymes étiquetées par le **mannose-6-phosphate**).
   - Vers la **membrane plasmique** ou l'**exocytose** (constitutive ou régulée).
   - Recyclage rétrograde vers le RE via des vésicules **COPI**.

## 3. Exemples concrets et généraux
- **Cellule acineuse pancréatique** : fabrique des enzymes digestives dans le RER, les concentre en grains de zymogène au niveau du Golgi et les libère par exocytose régulée après un repas.
- **Maladie lysosomale de surcharge** : l'absence de marquage mannose-6-phosphate empêche l'adressage des hydrolases au lysosome, provoquant l'accumulation de déchets cellulaires.

## 4. Tableau du trafic vésiculaire intracellulaire

| Manteau protéique | Trajet principal | Rôle clé |
| :--- | :--- | :--- |
| COPII | RE $\\rightarrow$ Face *cis* du Golgi | Export antérograde des protéines repliées |
| COPI | Golgi $\\rightarrow$ RE (et intra-Golgi) | Retour des protéines résidentes du RE |
| Clathrine | TGN / Membrane $\\rightarrow$ Endosomes | Endocytose sélective et adressage lysosomal |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque protéine destinée à l'extérieur, à la membrane ou au lysosome suit la voie de sécrétion RER $\\rightarrow$ Golgi $\\rightarrow$ vésicules de tri grâce à des étiquettes moléculaires précises.
**Question :** Quelle étiquette glucidique ajoutée dans le Golgi dirige spécifiquement les hydrolases acides vers les lysosomes ?`,

  'L1 (Licence 1)::Biologie Cellulaire::Mitochondries, chloroplastes et bioénergétique cellulaire': `## 1. Définition complète et objectifs pédagogiques
Les **mitochondries** (présentes chez presque tous les eucaryotes) et les **chloroplastes** (végétaux et algues) sont les centrales énergétiques semi-autonomes de la cellule. Tous deux convertissent de l'énergie en **ATP** grâce à un **gradient électrochimique de protons ($\\Delta\\mu H^+$)** établi de part et d'autre d'une membrane interne imperméable aux ions (théorie chimio-osmotique de Peter Mitchell).

## 2. Explication étape par étape
1. **Ultrastructure de la mitochondrie** : membrane externe poreuse (porines), espace intermembranaire, **membrane interne** très repliée en **crêtes** (riche en cardiolipine, complexes I–IV et ATP synthase) et **matrice** (ADN circulaire, ribosomes 70S, enzymes du cycle de Krebs et de la $\\beta$-oxydation).
2. **Couplage chimio-osmotique mitochondrial** : les électrons du $NADH$ et $FADH_2$ circulent dans la chaîne respiratoire ; l'énergie libre sert à pomper des protons $H^+$ de la matrice vers l'espace intermembranaire. La force proton-motrice entraîne la rotation de l'ATP synthase ($F_0F_1$) synthétisant l'ATP.
3. **Ultrastructure du chloroplaste** : double enveloppe externe/interne, **stroma** (ADN, ribosomes 70S, cycle de Calvin) et réseau de **thylakoïdes** empilés en **grana**, où les photosystèmes II et I créent un gradient de $H^+$ vers le *lumen* (espace intrathylakoïdien).

## 3. Exemples concrets et généraux
- **Tissu adipeux brun des mammifères** : possède une protéine découplante (UCP1 / thermogénine) qui laisse revenir les protons $H^+$ dans la matrice sans passer par l'ATP synthase, dissipant l'énergie directement en **chaleur**.
- **Preuves de la théorie endosymbiotique** : double membrane, génome circulaire dépourvu d'histones, division par fission binaire et sensibilité de leurs ribosomes 70S à certains antibiotiques bactériens.

## 4. Tableau comparatif Mitochondrie vs Chloroplaste

| Caractéristique | Mitochondrie | Chloroplaste |
| :--- | :--- | :--- |
| Source d'énergie | Oxydation des substrats organiques | Photons lumineux |
| Sens du pompage de $H^+$ | Matrice $\\rightarrow$ Espace intermembranaire | Stroma $\\rightarrow$ Lumen des thylakoïdes |
| Lieu de synthèse de l'ATP | Vers la matrice mitochondriale | Vers le stroma |

## 5. Résumé clé & Question de vérification
**À retenir :** Mitochondries et chloroplastes partagent la même logique bioénergétique : utiliser une chaîne de transport d'électrons pour créer un gradient de protons qui fait tourner l'ATP synthase.
**Question :** Pourquoi l'ajout d'un ionophore perméable aux protons (comme le DNP) bloque-t-il la synthèse d'ATP tout en maintenant une forte consommation d'$O_2$ ?`,

  'L1 (Licence 1)::Biologie Cellulaire::Cytosquelette, motilité cellulaire et jonctions intercellulaires': `## 1. Définition complète et objectifs pédagogiques
Le **cytosquelette** est un réseau tridimensionnel dynamique de polymères protéiques qui confère à la cellule eucaryote sa forme, sa résistance mécanique, l'organisation de ses organites et sa capacité de mouvement. Les **jonctions intercellulaires** relient mécaniquement et fonctionnellement les cellules au sein des tissus.

## 2. Explication étape par étape
1. **Trois réseaux du cytosquelette** :
   - **Microfilaments d'actine ($\\varnothing \\approx 7\\,\\text{nm}$)** : polymères polarisés dépendants de l'ATP ; cortex cellulaire, microvillosités, lamellipodes, anneau contractile de cytodiérèse et contraction avec la **myosine**.
   - **Microtubules ($\\varnothing \\approx 25\\,\\text{nm}$)** : cylindres creux d'$\\alpha/\\beta$-tubuline polymérisés avec GTP depuis le **centrosome (MTOC)** ; rails de transport intracellulaire pour les moteurs **kinésine** ($\\rightarrow +$) et **dynéine** ($\\rightarrow -$), cils/flagelles et fuseau mitotique.
   - **Filaments intermédiaires ($\\varnothing \\approx 10\\,\\text{nm}$)** : apolaires, sans nucléotide, très résistants aux tensions (kératines dans les épithéliums, lamines nucléaires).
2. **Jonctions intercellulaires** :
   - **Serrées (tight junctions)** : soudent les membranes apicales pour empêcher les fuites paracellulaires.
   - **D'ancrage (adhérentes & desmosomes)** : lient les cytosquelettes d'actine ou de kératine entre cellules voisines via les cadhérines.
   - **Communicantes (gap junctions)** : canaux de connexines permettant le passage direct d'ions et de petits métabolites.

## 3. Exemples concrets et généraux
- **Action du taxol ou de la colchicine** : ces molécules perturbent la dynamique des microtubules, bloquant l'assemblage du fuseau mitotique et arrêtant la division des cellules tumorales en métaphase.
- **Épithélium intestinal** : les jonctions serrées obligent les nutriments à traverser les cellules absorbantes de manière contrôlée sans fuir entre deux cellules.

## 4. Tableau comparatif des filaments du cytosquelette

| Polymère | Sous-unité | Diamètre | Moteurs associés | Fonctions majeures |
| :--- | :--- | :--- | :--- | :--- |
| Microfilaments | Actine G (ATP) | $7\\,\\text{nm}$ | Myosines | Forme corticale, migration, cytodiérèse |
| Filaments intermédiaires | Kératines, lamines... | $10\\,\\text{nm}$ | Aucun | Résistance mécanique, intégrité du noyau |
| Microtubules | Dimères $\\alpha/\\beta$-tubuline (GTP) | $25\\,\\text{nm}$ | Kinésines, Dynéines | Trafic vésiculaire, mitose, cils/flagelles |

## 5. Résumé clé & Question de vérification
**À retenir :** L'actine et les microtubules forment des rails polarisés dynamiques utilisés par des moteurs moléculaires, tandis que les filaments intermédiaires et les jonctions assurent la cohésion mécanique des tissus.
**Question :** Quel type de jonction intercellulaire assure le couplage électrique rapide entre les cellules musculaires cardiaques ?`,

  'L1 (Licence 1)::Biologie Cellulaire::Cycle cellulaire, mitose et points de contrôle': `## 1. Définition complète et objectifs pédagogiques
Le **cycle cellulaire** est la suite ordonnée d'événements menant une cellule mère à répliquer fidèlement son ADN et à se diviser en deux cellules filles génétiquement identiques. Il alterne **interphase** ($G_1, S, G_2$) et **phase M** (**mitose** + **cytodiérèse**), sous le contrôle strict des complexes **Cycline–Cdk**.

## 2. Explication étape par étape
1. **Interphase** :
   - **$G_1$** : croissance cellulaire, synthèse d'ARN et de protéines (ou sortie en quiescence $G_0$).
   - **$S$** : réplication semi-conservative de l'ADN (quantité $2C \\rightarrow 4C$) et duplication du centrosome.
   - **$G_2$** : préparation ultime à la division et vérification de l'ADN répliqué.
2. **Étapes de la mitose** :
   - **Prophase** : condensation des chromatides sœurs, disparition du nucléole, formation du fuseau.
   - **Prométaphase / Métaphase** : rupture de l'enveloppe nucléaire, capture des kinétochores et alignement des chromosomes sur la **plaque équatoriale**.
   - **Anaphase** : séparation synchrone des chromatides sœurs vers les pôles opposés grâce à la dégradation des cohésines (séparase).
   - **Télophase & Cytodiérèse** : décondensation, reformation des noyaux et étranglement par l'anneau d'actine-myosine (ou formation du phragmoplaste végétal).
3. **Trois points de contrôle majeurs** : $G_1/S$ (point de restriction : intégrité de l'ADN via **p53**, signaux mitogènes), $G_2/M$ (réplication complète), et point de contrôle du fuseau en métaphase (tous les kinétochores attachés avant d'activer l'**APC/C**).

## 3. Exemples concrets et généraux
- **Réparation avant division** : en cas de cassure double-brin de l'ADN en $G_1$, la protéine **p53** s'accumule et active l'inhibiteur **p21**, bloquant les complexes Cdk pour laisser le temps aux enzymes de réparation d'agir.
- **Cytodiérèse animale vs végétale** : une cellule animale se divise par un sillon de constriction centripète, tandis qu'une cellule végétale à paroi rigide construit une nouvelle paroi centrifuge à partir de vésicules golgiennes.

## 4. Tableau de suivi de l'ADN et des chromosomes

| Phase | Quantité d'ADN (cellule diploïde) | Aspect des chromosomes | Événement clé |
| :--- | :--- | :--- | :--- |
| $G_1$ | $2n$ chromosomes à 1 chromatide ($2C$) | Chromatine décondensée | Croissance et décision de division |
| Fin de $S$ / $G_2$ | $2n$ chromosomes à **2 chromatides** ($4C$) | Chromatine décondensée | ADN entièrement répliqué |
| Métaphase | $2n$ à 2 chromatides ($4C$) | Condensation maximale | Alignement à l'équateur |
| Fin de Télophase (par cellule) | $2n$ à 1 chromatide ($2C$) | Décondensation | Deux noyaux identiques |

## 5. Résumé clé & Question de vérification
**À retenir :** Les complexes Cycline–Cdk propulsent le cycle cellulaire d'une phase à l'autre, mais des points de contrôle rigoureux bloquent la mitose dès qu'une anomalie d'ADN ou d'attachement chromosomique est détectée.
**Question :** Que risquerait-il de se produire pour les cellules filles si une cellule passait en anaphase alors qu'un chromosome n'est attaché qu'à un seul pôle du fuseau ?`,

  'L1 (Licence 1)::Biochimie Structurale::Acides aminés, liaison peptidique et structure des protéines': `## 1. Définition complète et objectifs pédagogiques
Les **protéines** sont des polymères linéaires d'**acides $\\alpha$-aminés** reliés par des **liaisons peptidiques** covalentes, qui adoptent spontanément une architecture tridimensionnelle précise indispensable à leur fonction biologique (enzyme, récepteur, anticorps, transporteur).

## 2. Explication étape par étape
1. **Structure générale d'un acide aminé** : un carbone $\\alpha$ asymétrique (sauf la Glycine) lié à un groupement amine ($-NH_2$), un groupement carboxyle ($-COOH$), un atome $H$ et une **chaîne latérale $R$** variable. Selon $R$, on classe les 20 acides aminés protéinogènes en apolaires hydrophobes, polaires neutres, acides ($-$) ou basiques ($+$).
2. **Propriétés acido-basiques (zwitterion et $pH_i$)** : en solution, les groupements ionisables prennent la forme $NH_3^+$ ou $COO^-$. Au **point isoélectrique ($pH_i$)**, la charge nette globale est nulle.
3. **Liaison peptidique** : condensation entre le $-COOH$ d'un acide aminé et le $-NH_2$ du suivant avec élimination d'eau. Elle est **plane et rigide** (caractère de double liaison partielle) et majoritairement en configuration *trans*.
4. **Quatre niveaux de structure** :
   - **Primaire** : séquence linéaire $N\\text{-term} \\rightarrow C\\text{-term}$.
   - **Secondaire** : repliements locaux stabilisés par liaisons hydrogène entre atomes du squelette (**hélice $\\alpha$**, **feuillet $\\beta$** parallèle/antiparallèle).
   - **Tertiaire** : repliement 3D global de la chaîne stabilisé par effet hydrophobe, liaisons ioniques, liaisons H et **ponts disulfure ($S\\text{-}S$)** entre cystéines.
   - **Quaternaire** : assemblage de plusieurs sous-unités (protomères).

## 3. Exemples concrets et généraux
- **Hémoglobine (structure quaternaire)** : tétramère $\\alpha_2\\beta_2$ dont chaque sous-unité porte un hème ; une seule substitution d'un acide aminé polaire (Glu) par un apolaire (Val) en position 6 de la chaîne $\\beta$ provoque la polymérisation anormale dans la drépanocytose.
- **Dénaturation par la chaleur ou le pH extrême** : rompt les liaisons faibles des structures secondaire, tertiaire et quaternaire sans couper les liaisons peptidiques, faisant perdre la fonction biologique.

## 4. Tableau des niveaux structuraux des protéines

| Niveau structural | Stabilisation principale | Exemple ou motif |
| :--- | :--- | :--- |
| Primaire | Liaisons peptidiques covalentes | Séquence d'acides aminés |
| Secondaire | Liaisons H du squelette peptidique | Hélice $\\alpha$, feuillet $\\beta$ |
| Tertiaire | Interactions hydrophobes, ponts disulfure, ioniques | Domaine globulaire de la myoglobine |
| Quaternaire | Liaisons faibles (et parfois S-S) inter-chaînes | Hémoglobine $\\alpha_2\\beta_2$ |

## 5. Résumé clé & Question de vérification
**À retenir :** La séquence primaire dicte le repliement 3D d'une protéine : les acides aminés hydrophobes s'enfouissent au cœur, les résidus chargés interagissent en surface et la forme finale détermine l'activité.
**Question :** À un pH nettement supérieur à son point isoélectrique ($pH > pH_i$), quelle est la charge nette globale d'un acide aminé ou d'une protéine ?`,

  'L1 (Licence 1)::Biochimie Structurale::Glucides simples, polysaccharides et glycoconjugués': `## 1. Définition complète et objectifs pédagogiques
Les **glucides** (hydrates de carbone, formule générale $(CH_2O)_n$) regroupent les **oses simples** (monosaccharides) et les **osides** (oligo- et polysaccharides). Ils jouent un triple rôle : énergétique (glucose, amidon, glycogène), structural (cellulose, chitine) et de reconnaissance cellulaire (glycoconjugués).

## 2. Explication étape par étape
1. **Classification des oses** : selon la fonction carbonyle (**aldoses** à fonction aldéhyde comme le D-glucose, **cétoses** à fonction cétone comme le D-fructose) et le nombre de carbones (trioses, pentoses comme le ribose, hexoses).
2. **Cyclisation (représentation de Haworth)** : en solution aqueuse, les pentoses et hexoses se cyclisent en hémiacétals (pyranose à 6 sommets ou furanose à 5 sommets), faisant apparaître un carbone anomérique en configuration **$\\alpha$** ou **$\\beta$**.
3. **Liaison osidique et disaccharides** : condensation entre deux oses (ex : saccharose $= \\alpha\\text{-D-Glu }(1\\rightarrow 2)\\,\\beta\\text{-D-Fru}$ non réducteur ; lactose $= \\beta\\text{-D-Gal }(1\\rightarrow 4)\\,\\text{D-Glu}$ réducteur).
4. **Polysaccharides** :
   - **Réserve énergétique** : **amidon** (amylose $\\alpha(1\\rightarrow 4)$ + amylopectine ramifiée $\\alpha(1\\rightarrow 6)$ chez les plantes) et **glycogène** (très ramifié $\\alpha(1\\rightarrow 4)$ et $\\alpha(1\\rightarrow 6)$ chez les animaux).
   - **Structuraux** : **cellulose** (chaînes linéaires $\\beta(1\\rightarrow 4)$ formant des fibres rigides indigestes par les enzymes humaines).

## 3. Exemples concrets et généraux
- **Pourquoi digère-t-on l'amidon et pas la cellulose ?** Bien que tous deux soient des polymères de glucose, nos amylases reconnaissent exclusivement la géométrie **$\\alpha(1\\rightarrow 4)$** et sont incapables d'hydrolyser la liaison **$\\beta(1\\rightarrow 4)$** de la cellulose.
- **Glycocalyx et groupes sanguins** : les chaînes oligosaccharidiques des glycoprotéines et glycolipides membranaires constituent des signaux d'identité cellulaire reconnus par les anticorps ou les virus.

## 4. Tableau comparatif des grands polysaccharides

| Polysaccharide | Monomère | Type de liaisons | Rôle biologique |
| :--- | :--- | :--- | :--- |
| Amidon (amylopectine) | D-Glucose | $\\alpha(1\\rightarrow 4)$ et $\\alpha(1\\rightarrow 6)$ | Réserve énergétique végétale |
| Glycogène | D-Glucose | $\\alpha(1\\rightarrow 4)$ et $\\alpha(1\\rightarrow 6)$ très ramifié | Réserve animale (foie, muscle) |
| Cellulose | D-Glucose | $\\beta(1\\rightarrow 4)$ linéaire | Paroi végétale (structure) |

## 5. Résumé clé & Question de vérification
**À retenir :** Une simple inversion d'orientation ($\\alpha$ vs $\\beta$) au niveau du carbone anomérique suffit à transformer un sucre de réserve souple (amidon) en fibre structurale résistante (cellulose).
**Question :** Pourquoi le saccharose est-il un sucre non réducteur contrairement au maltose ou au lactose ?`,

  'L1 (Licence 1)::Biochimie Structurale::Lipides membranaires, acides gras et triglycérides': `## 1. Définition complète et objectifs pédagogiques
Les **lipides** forment une famille chimiquement hétérogène de molécules biologiques caractérisées par leur **insolubilité dans l'eau** (hydrophobie ou caractère amphiphile) et leur solubilité dans les solvants organiques apolaires. Ils assurent le stockage énergétique maximal, l'isolation et l'architecture des membranes.

## 2. Explication étape par étape
1. **Acides gras** : acides carboxyliques à longue chaîne hydrocarbonée ($C_4$ à $C_{24}$).
   - **Saturés** (aucune double liaison, chaînes droites, point de fusion élevé, ex : acide palmitique $C16:0$).
   - **Insaturés** (une ou plusieurs doubles liaisons généralement *cis*, créant un coude qui augmente la fluidité, ex : acide oléique $C18:1\\,(\\omega\\text{-}9)$, acide linoléique $\\omega\\text{-}6$ essentiel).
2. **Triglycérides (triacylglycérols)** : esters d'un glycérol et de trois acides gras. Purement hydrophobes, ils forment des gouttelettes lipidiques anhydres très rentables en énergie ($\\approx 38\\,\\text{kJ/g}$, soit plus du double des glucides).
3. **Lipides membranaires amphiphiles** :
   - **Glycérophospholipides** : glycérol + 2 acides gras + phosphate + alcool polaire (choline, sérine, éthanolamine).
   - **Sphingolipides** : basés sur la sphingosine (sphingomyéline, cérébrosides, gangliosides).
   - **Stérols (Cholestérol)** : noyau stéroïde rigide à 4 cycles s'intercalant entre les phospholipides pour stabiliser et tamponner la fluidité membranaire.

## 3. Exemples concrets et généraux
- **Adaptation au froid des membranes** : à basse température, les poissons polaires et les plantes enrichissent leurs membranes en acides gras polyinsaturés *cis* pour éviter que la bicouche ne se fige en gel rigide.
- **Émulsification par les sels biliaires** : dans l'intestin, les sels biliaires amphiphiles fragmentent les gros globules de triglycérides en fines micelles accessibles aux lipases pancréatiques.

## 4. Tableau comparatif des classes lipidiques

| Classe de lipide | Polarité | Localisation principale | Fonction majeure |
| :--- | :--- | :--- | :--- |
| Triglycérides | Apolaire (neutre) | Tissu adipeux (gouttelettes) | Stockage énergétique à long terme |
| Phospholipides | **Amphiphile** | Membranes cellulaires | Formation spontanée de bicouches |
| Cholestérol | Légèrement amphiphile | Membranes animales | Régulation de la fluidité, précurseur hormonal |

## 5. Résumé clé & Question de vérification
**À retenir :** Les triglycérides apolaires stockent l'énergie sous forme compacte, tandis que les phospholipides et le cholestérol amphiphiles s'auto-assemblent dans l'eau pour bâtir des membranes fluides et sélectives.
**Question :** Comment la présence de doubles liaisons *cis* dans les chaînes d'acides gras modifie-t-elle la fluidité et la température de fusion d'une membrane ?`,

  'L1 (Licence 1)::Biochimie Structurale::Nucléotides et structure tridimensionnelle des acides nucléiques': `## 1. Définition complète et objectifs pédagogiques
Les **acides nucléiques** (ADN et ARN) sont des polymères linéaires de **nucléotides** chargés négativement qui stockent, transmettent et exécutent l'information génétique. Certains nucléotides libres (ATP, GTP, NAD+) jouent également un rôle central dans les transferts d'énergie et d'électrons.

## 2. Explication étape par étape
1. **Composition d'un nucléotide** : un **pentose** (désoxyribose sans $-OH$ en $2'$ pour l'ADN, ribose avec $-OH$ en $2'$ pour l'ARN) + une **base azotée** (purines à double cycle : $A, G$ ; pyrimidines à simple cycle : $C, T, U$) + $1\\text{ à }3$ **groupements phosphate** en $5'$. (Base + sucre seul = **nucléoside**).
2. **Squelette phosphodiester** : les nucléotides s'enchaînent par des liaisons phosphodiester $3' \\rightarrow 5'$, conférant à chaque brin une polarité orientée ($5'\\text{-phosphate} \\rightarrow 3'\\text{-hydroxyle}$).
3. **Double hélice d'ADN (forme B de Watson et Crick)** : deux brins **antiparallèles** enroulés à droite, squelettes sucre-phosphate hydrophiles à l'extérieur, paires de bases complémentaires empilées à l'intérieur ($A=T$, $G\\equiv C$), pas de $3{,}4\\,\\text{nm}$ ($10{,}5\\,\\text{pb/tour}$), grand sillon et petit sillon permettant la lecture par les protéines.
4. **Dénaturation / Hybridation** : la chaleur sépare les deux brins à la **température de fusion ($T_m$)**, d'autant plus élevée que la teneur en paires $G\\equiv C$ (3 liaisons H) est forte.

## 3. Exemples concrets et généraux
- **Stabilité chimique de l'ADN vs fragilité de l'ARN** : l'absence de groupement $-OH$ en $2'$ sur le désoxyribose protège l'ADN de l'hydrolyse alcaline, en faisant un support d'archivage idéal, tandis que l'ARN simple brin se replie en tiges-boucles catalytiques (ribozymes).
- **Mesure spectrophotométrique à $260\\,\\text{nm}$** : la séparation des deux brins augmente l'absorbance UV à $260\\,\\text{nm}$ (**effet hyperchrome**), permettant de suivre la dénaturation thermique.

## 4. Tableau comparatif ADN vs ARN

| Critère | ADN | ARN |
| :--- | :--- | :--- |
| Sucre | 2'-Désoxyribose | Ribose (présence de $2'\\text{-}OH$) |
| Bases azotées | A, G, C, **Thymine (T)** | A, G, C, **Uracile (U)** |
| Structure habituelle | Double hélice bicaténaire antiparallèle | Simple brin replié (ARNm, ARNt, ARNr) |

## 5. Résumé clé & Question de vérification
**À retenir :** La structure en double hélice antiparallèle et complémentaire de l'ADN allie stabilité chimique, protection des bases à l'intérieur et accessibilité via les sillons pour la réplication et la transcription.
**Question :** Entre deux fragments d'ADN de même longueur, pourquoi celui contenant 65 % de paires G-C a-t-il une température de fusion ($T_m$) plus élevée que celui n'en contenant que 35 % ?`,

  'L1 (Licence 1)::Génétique Fondamentale::Lois de Mendel, mono- et dihybridisme': `## 1. Définition complète et objectifs pédagogiques
La **génétique mendélienne** formalise la transmission probabiliste des gènes portés par des chromosomes homologues chez les organismes diploïdes. Elle s'appuie sur la distinction entre **génotype** (combinaison d'allèles) et **phénotype** (caractère observable) et utilise le **test du $\\chi^2$** pour vérifier si des résultats expérimentaux suivent un modèle théorique.

## 2. Explication étape par étape
1. **Principes fondamentaux** :
   - **Uniformité en $F_1$** : le croisement de deux homozygotes purs ($AA \\times aa$) donne 100 % d'hétérozygotes ($Aa$).
   - **Ségrégation pure des allèles** : les allèles $A$ et $a$ se séparent lors de la formation des gamètes ($50\\,\\%\\, A, 50\\,\\%\\, a$), donnant $1/4\\, AA : 2/4\\, Aa : 1/4\\, aa$ en $F_2$.
   - **Assortiment indépendant** : pour deux gènes situés sur des chromosomes différents ($AaBb$), les quatre gamètes ($AB, Ab, aB, ab$) sont équiprobables ($1/4$ chacun), générant le rapport phénotypique $9:3:3:1$ en $F_2$.
2. **Exceptions apparentes aux rapports classiques** : dominance incomplète ($1:2:1$), codominance (groupes $ABO$), allèles multiples, pléiotropie et allèles létaux ($2:1$).
3. **Validation statistique par test du $\\chi^2$** : $\\chi^2 = \\sum \\frac{(O_i - C_i)^2}{C_i}$ comparé à la table critique pour $k - 1$ degrés de liberté.

## 3. Exemples concrets et généraux
- **Groupes sanguins $ABO$** : illustrent à la fois le multi-allélisme ($I^A, I^B, i$), la dominance complète ($I^A > i$, $I^B > i$) et la codominance ($I^A = I^B$ donnant le groupe $AB$).
- **Couleur de fleurs (dominance incomplète)** : croiser une lignée pure rouge avec une lignée pure blanche donne des $F_1$ roses, puis $25\\,\\%$ rouges, $50\\,\\%$ roses et $25\\,\\%$ blancs en $F_2$.

## 4. Tableau des rapports phénotypiques en $F_2$ ($F_1 \\times F_1$)

| Situation génétique | Rapports phénotypiques en $F_2$ | Interprétation |
| :--- | :--- | :--- |
| Monohybridisme dominance complète | $3 : 1$ | Un gène à 2 allèles, un dominant |
| Monohybridisme codominance / incomplète | $1 : 2 : 1$ | L'hétérozygote se distingue |
| Dihybridisme gènes indépendants | $9 : 3 : 3 : 1$ | 2 gènes sur paires différentes |

## 5. Résumé clé & Question de vérification
**À retenir :** Les rapports mendéliens découlent directement de la ségrégation indépendante des paires de chromosomes homologues à la méiose ; tout écart significatif détecté par $\\chi^2$ révèle une interaction génique ou une liaison chromosomique.
**Question :** Quelle probabilité a un couple de génotypes $AaBb \\times AaBb$ (gènes indépendants) d'avoir un descendant de génotype $aabb$ ?`,

  'L1 (Licence 1)::Génétique Fondamentale::Méiose, brassage génétique et recombinaison homologue': `## 1. Définition complète et objectifs pédagogiques
La **méiose** est une division cellulaire spécialisée comportant une seule réplication d'ADN suivie de deux divisions successives (méiose I réductionnelle et méiose II équationnelle), réduisant de moitié la ploïdie ($2n \\rightarrow n$) pour former des gamètes ou spores tout en générant une immense diversité génétique.

## 2. Explication étape par étape
1. **Méiose I (séparation des chromosomes homologues)** :
   - **Prophase I** (leptotène, zygotène, pachytène, diplotène, diacinèse) : appariement étroit des chromosomes homologues en **bivalents / tétrades** et formation de **chiasmas** où se produit le **crossing-over** (recombinaison réciproque entre chromatides non sœurs).
   - **Métaphase I & Anaphase I** : disposition aléatoire des bivalents de part et d'autre de la plaque équatoriale (**brassage interchromosomique**, $2^n$ combinaisons possibles) suivie de la séparation des homologues entiers (encore à 2 chromatides).
2. **Méiose II (séparation des chromatides sœurs)** : comparable à une mitose, elle sépare les deux chromatides (désormais génétiquement différentes grâce au crossing-over) et aboutit à 4 cellules haploïdes ($n$).
3. **Amplification par la fécondation** : la rencontre aléatoire de deux gamètes multiplie encore les génotypes possibles ($2^n \\times 2^n$ avant même de compter les recombinaisons).

## 3. Exemples concrets et généraux
- **Diversité humaine** : avec $n = 23$ paires de chromosomes, le seul brassage interchromosomique produit déjà $2^{23} \\approx 8{,}4\\text{ millions}$ de gamètes différents par individu, sans même compter les 2 à 3 crossing-overs par bivalent.
- **Non-disjonction méiotique** : si deux homologues ne se séparent pas en anaphase I (ou deux chromatides en anaphase II), il en résulte des gamètes aneuploïdes ($n+1$ ou $n-1$), source de trisomies ou monosomies.

## 4. Tableau comparatif Mitose vs Méiose

| Critère | Mitose | Méiose |
| :--- | :--- | :--- |
| Nombre de divisions | 1 | 2 successives (I et II) |
| Cellules obtenues | 2 cellules diploïdes ($2n$) identiques | 4 cellules haploïdes ($n$) différentes |
| Appariement des homologues | Non | **Oui** en Prophase I (crossing-over) |

## 5. Résumé clé & Question de vérification
**À retenir :** Grâce aux crossing-overs en prophase I (brassage intrachromosomique) et à l'orientation aléatoire des bivalents en métaphase I (brassage interchromosomique), chaque gamète produit est virtuellement unique.
**Question :** À quelle phase précise de la méiose se produisent respectivement le brassage intrachromosomique et le brassage interchromosomique ?`,

  'L1 (Licence 1)::Génétique Fondamentale::Liaison génétique, cartes factorielles et épistasie': `## 1. Définition complète et objectifs pédagogiques
Lorsque deux gènes sont situés sur le même chromosome (**liaison génétique / linkage**), ils ne ségrègent pas indépendamment ; seule la fréquence de crossing-over entre eux permet d'obtenir des gamètes recombinés et de tracer une **carte factorielle** (exprimée en centimorgans, $\\text{cM}$). Par ailleurs, l'**épistasie** décrit la situation où un gène masque ou modifie l'expression phénotypique d'un autre gène.

## 2. Explication étape par étape
1. **Calcul de la distance génétique** :
   - Sur un test-cross dihybride ($AaBb \\times aabb$), la fraction de recombinaison vaut $r = \\frac{\\text{Nombre de recombinés}}{\\text{Total}}$.
   - $1\\,\\%$ de recombinaison correspond à $1\\,\\text{centimorgan (cM)}$. Plus deux loci sont éloignés, plus $r$ augmente, en saturant vers $50\\,\\%$ (dû aux doubles crossing-overs).
2. **Cartographie à trois points ($A\\text{-}B\\text{-}C$)** : l'ordre des gènes sur le chromosome se déduit en comparant les classes parentales (les plus fréquentes) et les doubles recombinés (les plus rares), où c'est le gène du milieu qui change par rapport aux parentaux.
3. **Interactions épistatiques (deux gènes gouvernant un même caractère)** :
   - **Épistasie récessive** ($9:3:4$) : l'homozygote récessif $aa$ bloque une étape précoce et masque l'effet du gène $B$.
   - **Épistasie dominante** ($12:3:1$) ou **complémentarité** ($9:7$).

## 3. Exemples concrets et généraux
- **Carte factorielle chez la drosophile** : si les gènes *b* (corps noir) et *vg* (ailes vestigiales) donnent $17\\,\\%$ de recombinés au test-cross, ils sont séparés de $17\\,\\text{cM}$ sur le chromosome 2.
- **Épistasie de la couleur du pelage chez le labrador ($9:3:4$)** : le gène $E/e$ contrôle le dépôt de pigment dans le poil ; un chien $ee$ est toujours jaune/doré quel que soit son génotype au locus $B/b$ (noir ou chocolat).

## 4. Tableau des rapports modifiés en $F_2$ par épistasie

| Type d'interaction | Rapport $F_2$ classique modifié | Mécanisme biochimique fréquent |
| :--- | :--- | :--- |
| Indépendance sans épistasie | $9 : 3 : 3 : 1$ | Deux caractères ou étapes séparées |
| Épistasie récessive | $9 : 3 : 4$ | Voie linéaire bloquée à l'étape 1 ($aa$) |
| Épistasie récessive double (complémentarité) | $9 : 7$ | Deux enzymes requises pour un seul produit final |
| Épistasie dominante | $12 : 3 : 1$ | Un inhibiteur dominant masque le 2e gène |

## 5. Résumé clé & Question de vérification
**À retenir :** Le pourcentage de gamètes recombinés mesure la distance physique relative entre deux gènes liés (jusqu'à $50\\,\\text{cM}$), et des rapports $F_2$ comme $9:3:4$ ou $9:7$ signalent une interaction métabolique entre deux gènes.
**Question :** Dans une analyse à trois points, comment reconnaît-on facilement la classe correspondant aux doubles crossing-overs ?`,

  'L1 (Licence 1)::Génétique Fondamentale::Hérédité liée au sexe et génétique des populations (Hardy-Weinberg)': `## 1. Définition complète et objectifs pédagogiques
L'**hérédité liée au sexe** concerne les gènes portés par les hétérochromosomes ($X$ et $Y$ chez les mammifères, $Z$ et $W$ chez les oiseaux), caractérisée par des résultats différents selon le sens des croisements réciproques. À l'échelle d'une population, la **loi de Hardy-Weinberg** modélise l'équilibre des fréquences alléliques et génotypiques en l'absence de forces évolutives.

## 2. Explication étape par étape
1. **Croisements liés à $X$** : les mâles ($XY$) sont **hémizygotes** (un seul allèle sur $X$ suffit à s'exprimer). Un croisement réciproque entre mâle muté et femelle sauvage donne une $F_1$ différente du croisement femelle mutée par mâle sauvage (*hérédité en zigzag / criss-cross*).
2. **Modèle de Hardy-Weinberg (2 allèles $A$ et $a$ de fréquences $p$ et $q$, avec $p + q = 1$)** :
   - Sous 5 conditions (grande population panmictique, absence de mutation, de migration, de sélection et de dérive), les fréquences génotypiques atteignent en une génération l'équilibre :
     $$p^2\\,(AA) + 2pq\\,(Aa) + q^2\\,(aa) = 1$$
   - Et les fréquences alléliques $p$ et $q$ restent constantes au fil des générations.

## 3. Exemples concrets et généraux
- **Estimation des porteurs sains dans une population** : si une maladie autosomique récessive touche $1$ naissance sur $10\\,000$ ($q^2 = 0{,}0001$), alors $q = \\sqrt{0{,}0001} = 0{,}01$ ($1\\,\\%$), $p = 0{,}99$, et la fréquence des porteurs hétérozygotes $2pq$ vaut environ $2 \\times 0{,}99 \\times 0{,}01 \\approx 2\\,\\%$ (soit $1$ personne sur $50$ !).
- **Écart à l'équilibre** : un excès d'homozygotes par rapport à $2pq$ signale souvent de la consanguinité ou une structuration géographique (effet Wahlund).

## 4. Tableau récapitulatif des fréquences de Hardy-Weinberg

| Paramètre | Symbole / Formule | Signification |
| :--- | :--- | :--- |
| Fréquence allèle dominant | $p = f(A) = f(AA) + \\frac{1}{2}f(Aa)$ | Proportion d'allèles $A$ dans le pool génique |
| Fréquence allèle récessif | $q = 1 - p$ | Proportion d'allèles $a$ |
| Porteurs hétérozygotes | $2pq$ | Fréquence attendue des individus $Aa$ |

## 5. Résumé clé & Question de vérification
**À retenir :** Les maladies récessives sont majoritairement portées silencieusement par les hétérozygotes ($2pq$), et la loi de Hardy-Weinberg sert de référence nulle pour détecter l'évolution dans une population.
**Question :** Si la fréquence d'un allèle récessif $a$ dans une population à l'équilibre est $q = 0{,}1$, quelle proportion d'individus sont hétérozygotes ($Aa$) ?`,

  'L1 (Licence 1)::Biologie des Organismes & Évolution::Grands plans d’organisation du règne animal et végétal': `## 1. Définition complète et objectifs pédagogiques
La diversité des organismes multicellulaires s'organise autour d'un nombre limité de **plans d'organisation** (bauplan) définis chez les animaux par la symétrie, le nombre de feuillets embryonnaires et les cavités corporelles, et chez les végétaux par l'adaptation à la vie fixée (tissus vasculaires, graines, fleurs).

## 2. Explication étape par étape
1. **Critères du plan d'organisation animal (Métazoaires)** :
   - **Symétrie** : radiaire (Cnidaires) vs **bilatérale** (Bilatériens, associée à la céphalisation).
   - **Feuillets embryonnaires** : diploblastiques (ectoderme + endoderme) vs **triploblastiques** (+ mésoderme donnant muscles, squelette, appareil circulatoire).
   - **Protostomiens vs Deutérostomiens** : devenir du blastopore et position du système nerveux (ventral chez les Arthropodes/Annélides, **dorsal** chez les Cordés/Vertébrés).
2. **Grandes innovations végétales (Embryophytes)** : acquisition de la cuticule et des stomates (Mousses), des tissus conducteurs lignifiés xylème/phloème (Fougères), de la graine (Gymnospermes) et enfin de la fleur et du fruit (Angiospermes).

## 3. Exemples concrets et généraux
- **Arthropodes vs Vertébrés** : les deux groupes ont conquis la terre ferme grâce à des solutions convergentes : exosquelette de chitine et trachées chez l'insecte, endosquelette osseux et poumons chez le vertébré.
- **Plantes vasculaires vs Bryophytes** : les mousses restent petites et liées à l'humidité car elles n'ont ni vraies racines ni xylème lignifié, contrairement aux fougères et aux arbres.

## 4. Tableau comparatif de grands groupes du vivant

| Groupe | Symétrie / Structure | Innovation évolutive clé | Exemple |
| :--- | :--- | :--- | :--- |
| Cnidaires | Radiaire, diploblastique | Cellules urticantes (cnidocytes) | Méduse, corail |
| Arthropodes | Bilatérale, protostomien | Exosquelette articulé et mue | Abeille, crabe |
| Vertébrés (Cordés) | Bilatérale, deutérostomien | Chorde puis colonne vertébrale | Poisson, oiseau, mammifère |
| Angiospermes | Cormus vascularisé | Fleur, fruit, double fécondation | Blé, pommier, chêne |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque grand embranchement repose sur un plan architectural ancestral modifié au cours de l'évolution pour conquérir de nouveaux milieux.
**Question :** Quelle est la différence principale de position du système nerveux central entre un Arthropode (protostomien) et un Vertébré (deutérostomien) ?`,

  'L1 (Licence 1)::Biologie des Organismes & Évolution::Théorie synthétique de l’évolution, sélection naturelle et dérive génétique': `## 1. Définition complète et objectifs pédagogiques
La **théorie synthétique de l'évolution** unit le darwinisme (sélection naturelle) et la génétique des populations. L'évolution correspond au changement des fréquences alléliques au sein des populations sous l'action conjuguée des **mutations**, de la **sélection naturelle**, de la **dérive génétique** et des **flux géniques (migrations)**.

## 2. Explication étape par étape
1. **Source primaire de variation** : les **mutations** aléatoires et la recombinaison génèrent de nouveaux allèles sans finalité adaptative préalable.
2. **Sélection naturelle (tri déterministe)** : les individus portant des allèles augmentant leur survie et leur succès reproducteur (**valeur sélective / fitness**) transmettent davantage ces allèles à la génération suivante.
3. **Dérive génétique (effet du hasard)** : fluctuation aléatoire des fréquences alléliques d'une génération à l'autre, d'autant plus forte que l'**effectif de la population est petit** (goulot d'étranglement ou effet fondateur). Peut fixer ou perdre un allèle indépendamment de son utilité.
4. **Spéciation** : isolement reproducteur entre populations (souvent après séparation géographique, *spéciation allopatrique*) conduisant à l'émergence de nouvelles espèces.

## 3. Exemples concrets et généraux
- **Résistance bactérienne aux antibiotiques** : dans une population bactérienne, quelques mutants résistants préexistent par hasard ; l'antibiotique exerce une pression de sélection intense qui élimine les bactéries sensibles et laisse proliférer les résistantes.
- **Effet fondateur sur une île** : quelques individus isolés sur une île forment une nouvelle population dont les fréquences alléliques diffèrent fortement de la population continentale d'origine par pur hasard d'échantillonnage.

## 4. Tableau comparatif Sélection naturelle vs Dérive génétique

| Mécanisme évolutif | Nature du processus | Effet de la taille de population | Résultat typique |
| :--- | :--- | :--- | :--- |
| Sélection naturelle | **Déterministe** (lié à la fitness) | Plus efficace dans les grandes populations | Adaptation au milieu |
| Dérive génétique | **Aléatoire** (échantillonnage) | **Très forte dans les petites populations** | Perte de diversité génétique |

## 5. Résumé clé & Question de vérification
**À retenir :** Les mutations créent la diversité au hasard, la sélection naturelle trie les caractères avantageux dans un milieu donné et la dérive génétique brasse les fréquences par chance dans les petites populations.
**Question :** Pourquoi une espèce menacée réduite à quelques dizaines d'individus perd-elle très vite sa diversité génétique même si aucun prédateur ne la chasse ?`,

  'L1 (Licence 1)::Biologie des Organismes & Évolution::Phylogénie moléculaire et classification cladistique du vivant': `## 1. Définition complète et objectifs pédagogiques
La **classification phylogénétique (cladistique)** regroupe les espèces selon leur degré réel de parenté évolutive, c'est-à-dire le partage exclusif d'un **ancêtre commun** et d'**innovations évolutives dérivées (synapomorphies)**. L'arbre du vivant se divise aujourd'hui en trois grands domaines : **Bactéries**, **Archées** et **Eucaryotes**.

## 2. Explication étape par étape
1. **Homologie vs Homoplasie (convergence)** :
   - **Homologie** : similitude héritée d'un ancêtre commun (ex : membre antérieur pentadactyle de la baleine, de la chauve-souris et de l'humain). Seuls les caractères homologues dérivés servent à construire les arbres.
   - **Convergence évolutive** : ressemblance indépendante due à une même contrainte (ex : aile de l'oiseau et aile de l'insecte).
2. **Groupes monophylétiques (clades) vs paraphylétiques** : un groupe valide en cladistique doit contenir un ancêtre commun et **tous** ses descendants (ex : Oiseaux et Crocodiles forment un clade ; « Reptiles » sans les oiseaux est paraphylétique).
3. **Phylogénie moléculaire** : comparaison d'alignements de séquences conservées (ARN ribosomique 16S/18S, gènes mitochondriaux) ; le principe d'**horloge moléculaire** relie le nombre de substitutions neutres au temps de divergence.

## 3. Exemples concrets et généraux
- **Les Oiseaux sont des dinosaures théropodes** : ils partagent avec les crocodiliens et les dinosaures disparus des caractères dérivés communs (fenêtre mandibulaire, gésier) ; le crocodile est plus proche parent de l'oiseau que du lézard.
- **Arbre universel de Carl Woese** : le séquençage des ARNr 16S a démontré que les Archées forment un domaine distinct des Bactéries et partagent plusieurs traits moléculaires fondamentaux avec les Eucaryotes.

## 4. Tableau des notions clés de phylogénie

| Terme cladistique | Définition précise | Exemple concret |
| :--- | :--- | :--- |
| État ancestral (plésiomorphie) | Caractère déjà présent chez l'ancêtre lointain | Présence de 4 membres chez les Mammifères |
| État dérivé partagé (synapomorphie) | Innovation apparue chez l'ancêtre propre d'un clade | Poils et glandes mammaires chez les Mammifères |
| Groupe monophylétique | Ancêtre + totalité de ses descendants | Vertébrés, Angiospermes |

## 5. Résumé clé & Question de vérification
**À retenir :** Un arbre phylogénétique se lit par les nœuds (ancêtres communs), jamais par l'ordre de droite à gauche des branches terminales, et s'appuie sur le partage d'innovations évolutives ou de séquences homologues.
**Question :** Pourquoi les ailes des papillons et les ailes des chauves-souris ne prouvent-elles pas une parenté évolutive étroite entre ces deux groupes ?`,

  // === L2 (LICENCE 2) ===
  'L2 (Licence 2)::Biologie Moléculaire::Réplication de l’ADN chez les procaryotes et les eucaryotes': `## 1. Définition complète et objectifs pédagogiques
La **réplication de l'ADN** est la duplication fidèle et bidirectionnelle de la totalité du génome cellulaire avant la division. Elle mobilise un complexe enzymatique coordonné appelé **réplisome**, qui résout deux contraintes géométriques majeures : l'antiparallélisme des brins face à une polymérisation strictement $5' \\rightarrow 3'$ et le raccourcissement des extrémités linéaires chez les eucaryotes.

## 2. Explication étape par étape
1. **Initiation** : reconnaissance des origines de réplication (unique *oriC* chez *E. coli*, multiples origines *ARS/ORC* chez les eucaryotes), ouverture par l'**hélicase** (DnaB / complexe MCM) et relâchement des supertours par les **topoisomérases** (ADN gyrase). Les protéines **SSB / RPA** maintiennent les brins ouverts.
2. **Élongation asymétrique à la fourche** :
   - **Brin avancé (précoce / leading)** : synthétisé de façon **continue** dans le sens de l'ouverture par l'ADN polymérase III (procaryote) ou Pol $\\delta$/$\\varepsilon$ (eucaryote).
   - **Brin retardé (tardif / lagging)** : synthétisé par **fragments d'Okazaki** discontinus initiés chacun par une amorce d'ARN (primase), puis les amorces sont remplacées par de l'ADN (Pol I / RNase H + FEN1) et les brèches soudées par l'**ADN ligase**.
3. **Fidélité et Télomères** : activité exonucléasique $3' \\rightarrow 5'$ de relecture (*proofreading*) réduisant le taux d'erreur à $\\approx 10^{-9}$. Aux extrémités des chromosomes linéaires eucaryotes, la **télomérase** (ribonucléoprotéine à activité transcriptase inverse) prévient l'érosion des **télomères** dans les cellules souches et germinales.

## 3. Exemples concrets et généraux
- **Ciblage thérapeutique des topoisomérases** : les fluoroquinolones inhibent spécifiquement l'ADN gyrase bactérienne, bloquant la réplication bactérienne sans toucher les cellules humaines.
- **Horloge télomérique** : dans les cellules somatiques dépourvues de télomérase, chaque réplication raccourcit les télomères jusqu'à déclencher la sénescence cellulaire.

## 4. Tableau comparatif Réplication Procaryote vs Eucaryote

| Paramètre | Procaryotes (*E. coli*) | Eucaryotes |
| :--- | :--- | :--- |
| Origines de réplication | 1 origine unique (*oriC*) | Milliers d'origines simultanées |
| Polymérases principales | Pol III (élongation), Pol I (amorces) | Pol $\\alpha$ (primase), Pol $\\varepsilon$ / Pol $\\delta$ |
| Extrémités du génome | Chromosome circulaire (pas de télomères) | Chromosomes linéaires + Télomères |

## 5. Résumé clé & Question de vérification
**À retenir :** Parce que toutes les ADN polymérases n'allongent l'ADN que de $5'$ vers $3'$ et exigent une extrémité $3'\\text{-}OH$ amorce, un brin est synthétisé en continu et l'autre par fragments d'Okazaki.
**Question :** Quel rôle joue l'ADN ligase à la toute fin de la maturation des fragments d'Okazaki ?`,

  'L2 (Licence 2)::Biologie Moléculaire::Transcription, promoteurs et maturation des ARNm': `## 1. Définition complète et objectifs pédagogiques
La **transcription** synthétise un brin d'ARN complémentaire d'un brin matrice d'ADN ($3' \\rightarrow 5'$ lu pour allonger l'ARN de $5' \\rightarrow 3'$). Chez les eucaryotes, elle se déroule en trois phases (initiation, élongation, terminaison) et s'accompagne de trois étapes essentielles de **maturation nucléaire** du pré-ARNm.

## 2. Explication étape par étape
1. **Promoteurs et initiation** :
   - Chez les procaryotes : une seule **ARN polymérase** guidée par le facteur **$\\sigma$** reconnaît les boîtes $-35$ et $-10$ (Pribnow).
   - Chez les eucaryotes : l'**ARN polymérase II** (pour les ARNm) nécessite les facteurs généraux de transcription (**TFIID/TBP** sur la boîte **TATA**, TFIIB, TFIIH...) et des séquences régulatrices distantes (**enhancers / silencers**).
2. **Maturation co-transcriptionnelle des pré-ARNm eucaryotes** :
   - **Coiffe en $5'$ ($7$-méthylguanosine)** : protège de la dégradation par les exonucléases et permet le recrutement du ribosome.
   - **Queue poly(A) en $3'$** : clivage puis ajout de $150\\text{–}250$ résidus Adénine, favorisant l'export nucléaire et la stabilité.
   - **Épissage** : élimination des **introns** par le **splicéosome** (snRNP U1, U2, U4/5/6) et jonction des **exons**. L'**épissage alternatif** permet à un seul gène de coder plusieurs isoformes protéiques selon les tissus.

## 3. Exemples concrets et généraux
- **Épissage alternatif de la tropomyosine ou des anticorps** : un même gène produit différentes protéines adaptées au muscle strié, au muscle lisse ou au cerveau en retenant ou excluant certains exons.
- **Toxine $\\alpha$-amanitine** : bloque spécifiquement l'ARN polymérase II eucaryote, arrêtant toute synthèse d'ARNm.

## 4. Tableau comparatif Transcription Procaryote vs Eucaryote

| Caractéristique | Procaryotes | Eucaryotes (ARNm) |
| :--- | :--- | :--- |
| Polymérase | 1 seule ARN polymérase ($+\\sigma$) | ARN polymérase II (+ TFII) |
| Maturation (Coiffe / Poly(A) / Épissage) | **Absente** (ARNm directement traduit) | **Oui** (3 modifications nucléaires) |
| Organisation des gènes | Souvent polycistroniques (opérons) | Monocistroniques |

## 5. Résumé clé & Question de vérification
**À retenir :** Chez les eucaryotes, le pré-ARNm n'est pas immédiatement traduisible : il doit recevoir sa coiffe $5'$, sa queue poly(A) $3'$ et être épissé par le splicéosome avant de quitter le noyau.
**Question :** Comment un génome humain ne comptant qu'environ 20 000 gènes codants parvient-il à produire plus de 100 000 protéines différentes ?`,

  'L2 (Licence 2)::Biologie Moléculaire::Code génétique, ribosomes et mécanismes de la traduction': `## 1. Définition complète et objectifs pédagogiques
La **traduction** décode la séquence nucléotidique d'un ARNm mature en une chaîne polypeptidique ordonnée. Elle repose sur la fidélité de deux adaptateurs : les **aminoacyl-ARNt synthétases** (qui chargent chaque ARNt avec son acide aminé exact) et le **ribosome** (ribozyme catalysant la formation des liaisons peptidiques).

## 2. Explication étape par étape
1. **Propriétés du code génétique** : universel (à de rares exceptions mitochondriales près), **dégénéré/redondant** (plusieurs codons pour un même acide aminé, grâce à la flexibilité *wobble* de la 3e base), non chevauchant et sans ponctuation.
2. **Activation des acides aminés** : les 20 aminoacyl-ARNt synthétases consomment de l'ATP pour estérifier l'acide aminé en $3'\\text{-}CCA$ de son ARNt correspondant.
3. **Cycle ribosomal (sites A, P, E)** :
   - **Initiation** : la petite sous-unité repère la séquence *Shine-Dalgarno* (procaryotes) ou la coiffe $5'$ (eucaryotes, balayage jusqu'au codon $AUG$ de Kozak) avec l'ARNt initiateur au **site P**, puis la grande sous-unité s'assemble.
   - **Élongation** : arrivée du nouvel aminoacyl-ARNt au **site A** (facteur EF-Tu/eEF1A + GTP), formation de la **liaison peptidique** catalysée par l'ARNr 23S/28S (**peptidyl-transférase**), puis translocation d'un codon ($P \\rightarrow E$) via EF-G/eEF2.
   - **Terminaison** : reconnaissance des codons stop ($UAA, UAG, UGA$) par des facteurs de terminaison (*release factors*).

## 3. Exemples concrets et généraux
- **Polyribosomes (polysomes)** : plusieurs ribosomes traduisent simultanément le même ARNm à la file, multipliant le rendement de synthèse protéique.
- **Mode d'action d'antibiotiques ciblant le ribosome 70S** : les tétracyclines bloquent l'accès au site A, le chloramphénicol inhibe la peptidyl-transférase, épargnant les ribosomes 80S humains.

## 4. Tableau des trois sites du ribosome en élongation

| Site du ribosome | Signification | Occupation pendant l'élongation |
| :--- | :--- | :--- |
| **Site A** (Aminoacyl) | Entrée | Reçoit l'ARNt portant le prochain acide aminé |
| **Site P** (Peptidyl) | Croissance | Porte l'ARNt attaché au polypeptide en cours |
| **Site E** (Exit) | Sortie | Libère l'ARNt déchargé |

## 5. Résumé clé & Question de vérification
**À retenir :** La précision de la traduction dépend autant de la reconnaissance codon-anticodon dans le ribosome que du chargement préalable exact des ARNt par les aminoacyl-ARNt synthétases.
**Question :** Quelle macromolécule au sein de la grande sous-unité du ribosome porte réellement l'activité catalytique peptidyl-transférase ?`,

  'L2 (Licence 2)::Biologie Moléculaire::Régulation de l’expression génique : opérons bactériens': `## 1. Définition complète et objectifs pédagogiques
Pour économiser leur énergie, les bactéries adaptent instantanément l'expression de leurs gènes à leur environnement métabolique grâce au modèle de l'**opéron** (Jacob et Monod, 1961) : un groupe de gènes structuraux fonctionnellement liés placés sous le contrôle d'un **promoteur** et d'un **opérateur** uniques, transcrits en un seul ARNm polycistronique.

## 2. Explication étape par étape
1. **Opéron Lactose (*lac*) — Système inductible (catabolique)** :
   - Gènes *lacZ* ($\beta$-galactosidase), *lacY* (perméase) et *lacA*.
   - **Contrôle négatif** : en absence de lactose, le répresseur **LacI** se fixe sur l'opérateur et bloque l'ARN polymérase. En présence de lactose, l'**allolactose** (inducteur) inactive LacI et libère la transcription.
   - **Contrôle positif (répression catabolique)** : si le glucose est absent, l'**AMPc** augmente et active la protéine **CAP/CRP**, qui se fixe en amont du promoteur et stimule fortement l'ARN polymérase. Expression maximale = *Lactose présent + Glucose absent*.
2. **Opéron Tryptophane (*trp*) — Système répressible (anabolique)** :
   - 5 gènes de biosynthèse du tryptophane.
   - Le tryptophane agit comme **corépresseur** : en excès, il se lie à l'aporépresseur TrpR, active sa fixation à l'opérateur et coupe la synthèse. Complété par un contrôle fin par **atténuation** transcriptionnelle.

## 3. Exemples concrets et généraux
- **Courbe de croissance diauxique de Monod** : cultivée en présence de glucose et de lactose, *E. coli* consomme d'abord tout le glucose (croissance exponentielle 1), fait une courte pause pour induire l'opéron *lac* lorsque l'AMPc grimpe, puis reprend sa croissance sur le lactose.
- **Utilisation de l'IPTG en laboratoire** : l'IPTG est un inducteur synthétique non métabolisable qui mime l'allolactose pour induire à volonté l'expression de protéines recombinantes sous promoteur *lac/T7*.

## 4. Tableau comparatif Opéron *lac* vs Opéron *trp*

| Critère | Opéron Lactose (*lac*) | Opéron Tryptophane (*trp*) |
| :--- | :--- | :--- |
| Voie métabolique | Catabolisme (dégradation du lactose) | Anabolisme (synthèse du tryptophane) |
| Type de régulation | **Inductible** par le substrat | **Répressible** par le produit final |
| Rôle du métabolite effecteur | Allolactose inactive le répresseur | Tryptophane active le répresseur |

## 5. Résumé clé & Question de vérification
**À retenir :** Les opérons bactériens coordonnent en un seul interrupteur transcriptionnel l'expression de toutes les enzymes d'une même voie, combinant contrôle négatif (répresseur) et contrôle positif (CAP-AMPc).
**Question :** Quel est le niveau de transcription de l'opéron *lac* lorsque la bactérie dispose simultanément de beaucoup de glucose ET de beaucoup de lactose ?`,

  'L2 (Licence 2)::Biologie Moléculaire::Systèmes de réparation de l’ADN et mutagenèse': `## 1. Définition complète et objectifs pédagogiques
L'ADN subit quotidiennement des milliers de lésions spontanées (désamination, dépurination, radicaux libres) ou induites (UV, agents alkylants, radiations ionisantes). Les cellules maintiennent l'intégrité du génome grâce à des **systèmes de réparation spécialisés** ; lorsqu'une lésion échappe à la réparation, elle devient une **mutation** transmissible.

## 2. Explication étape par étape
1. **Types de lésions fréquentes** : erreurs d'appariement de réplication, **dimères de pyrimidines ($T=T$)** induits par les UV, cassures simple-brin et cassures double-brin.
2. **Principales voies de réparation** :
   - **Réparation des mésappariements (MMR)** : reconnaît l'erreur juste après la réplication sur le brin néoformé (non méthylé chez *E. coli* via MutS/MutL/MutH), excise le fragment fautif et le resynthétise.
   - **Réparation par excision de base (BER)** : des ADN glycosylases retirent une base isolée oxydée ou désaminée (ex : uracile issu de cytosine).
   - **Réparation par excision de nucléotides (NER)** : retire un bloc d'environ 12 à 30 nucléotides portant une lésion volumineuse déformant l'hélice (ex : dimères de thymine UV).
   - **Cassures double-brin** : réparées fidèlement par **recombinaison homologue (HR)** en phases $S/G_2$ (impliquant BRCA1/BRCA2/Rad51) ou par jonction d'extrémités non homologues (**NHEJ**, rapide mais mutagène).

## 3. Exemples concrets et généraux
- ***Xeroderma pigmentosum*** : maladie génétique due à une mutation des gènes du système **NER** ; incapables d'exciser les dimères de thymine causés par les UV solaires, les patients développent des lésions cutanées graves dès l'exposition lumineuse.
- **Syndrome de Lynch** : prédisposition aux cancers liée à un déficit du système **MMR**, repérable par une instabilité des microsatellites dans les tumeurs.

## 4. Tableau récapitulatif des systèmes de réparation

| Voie | Lésion ciblée | Fidélité | Exemple de pathologie si déficit |
| :--- | :--- | :--- | :--- |
| MMR | Mésappariements post-réplication | Très haute | Syndrome de Lynch |
| BER | Base altérée isolée (oxydation, désamination) | Très haute | Prédisposition aux mutations G:C $\\rightarrow$ T:A |
| NER | Dimères UV, adduits volumineux | Haute | *Xeroderma pigmentosum* |
| HR vs NHEJ | Cassures double-brin | HR haute / NHEJ sujette aux indels | Cancers liés à BRCA1/2 (déficit HR) |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque type d'endommagement de l'ADN mobilise une machinerie de réparation dédiée utilisant presque toujours le brin opposé sain (ou la chromatide sœur) comme copie de secours.
**Question :** Pourquoi la recombinaison homologue est-elle plus fidèle que le NHEJ pour réparer une cassure double-brin, mais uniquement disponible en phases $S$ et $G_2$ ?`,

  'L2 (Licence 2)::Enzymologie & Métabolisme::Cinétique enzymatique michaelienne (Km, Vmax, Lineweaver-Burk)': `## 1. Définition complète et objectifs pédagogiques
Une **enzyme** est un catalyseur biologique (généralement protéique) qui accélère considérablement une réaction thermodynamiquement possible en abaissant son **énergie d'activation ($\\Delta G^\\ddagger$)**, sans être consommée ni modifier l'équilibre final. Le modèle de **Michaelis-Menten** relie la vitesse initiale $v_0$ à la concentration en substrat $[S]$.

## 2. Explication étape par étape
1. **Hypothèse de l'état quasi-stationnaire** ($E + S \\rightleftharpoons ES \\xrightarrow{k_{\\text{cat}}} E + P$) : la vitesse initiale $v_0$ suit une courbe hyperbolique saturable :
   $$v_0 = \\frac{V_{\\max} \\cdot [S]}{K_m + [S]}$$
2. **Paramètres cinétiques clés** :
   - **$V_{\\max} = k_{\\text{cat}}[E]_T$** : vitesse maximale atteinte à saturation complète de l'enzyme par le substrat.
   - **$K_m$ (constante de Michaelis)** : concentration en substrat donnant exactement $v_0 = V_{\\max}/2$. Un **faible $K_m$** traduit généralement une forte affinité apparente de l'enzyme pour son substrat.
   - **$k_{\\text{cat}}/K_m$** : efficacité catalytique mesurant la performance aux faibles $[S]$.
3. **Linéarisation de Lineweaver-Burk (double inverse)** :
   $$\\frac{1}{v_0} = \\frac{K_m}{V_{\\max}} \\cdot \\frac{1}{[S]} + \\frac{1}{V_{\\max}}$$
   L'intersection avec l'axe vertical vaut $1/V_{\\max}$ et celle avec l'axe horizontal vaut $-1/K_m$.

## 3. Exemples concrets et généraux
- **Hexokinase vs Glucokinase sur le glucose** : l'hexokinase musculaire a un $K_m$ très bas ($\\approx 0{,}05\\,\\text{mM}$) et fonctionne toujours à saturation maximale ; la glucokinase hépatique a un $K_m$ élevé ($\\approx 10\\,\\text{mM}$), ce qui lui permet d'accélérer proportionnellement après un repas riche en sucre.
- **Mesure clinique des transaminases** : en laboratoire médical, on dose les enzymes en excès saturant de substrat ($[S] \\gg K_m$) afin que $v_0 \\approx V_{\\max}$ soit strictement proportionnelle à la quantité d'enzyme $[E]_T$.

## 4. Tableau d'interprétation des paramètres cinétiques

| Paramètre | Unité usuelle | Ce qu'il traduit | Dépendance à $[E]_T$ |
| :--- | :--- | :--- | :--- |
| $K_m$ | $\\text{mol/L}$ ($\\text{mM}, \\mu\\text{M}$) | Concentration pour demi-saturation (affinité inverse) | **Indépendant** |
| $V_{\\max}$ | $\\mu\\text{mol/min}$ | Capacité catalytique à saturation | Proportionnel à $[E]_T$ |
| $k_{\\text{cat}}$ | $\\text{s}^{-1}$ (turnover) | Molécules de S transformées par site/sec | Indépendant |

## 5. Résumé clé & Question de vérification
**À retenir :** Une enzyme suit une cinétique hyperbolique caractérisée par $V_{\\max}$ (capacité maximale) et $K_m$ (concentration de substrat à demi-vitesse), facilement lisibles sur la droite de Lineweaver-Burk.
**Question :** Si vous doublez la concentration totale d'enzyme $[E]_T$ dans un tube réactionnel, comment évoluent $V_{\\max}$ et $K_m$ ?`,

  'L2 (Licence 2)::Enzymologie & Métabolisme::Inhibitions réversibles, irréversibles et régulation allostérique': `## 1. Définition complète et objectifs pédagogiques
L'activité enzymatique est modulée soit de l'extérieur par des **inhibiteurs** (médicaments, toxines), soit physiologiquement au sein de la cellule par la **régulation allostérique** et les **modifications covalentes** (phosphorylation), permettant d'ajuster les flux métaboliques aux besoins cellulaires.

## 2. Explication étape par étape
1. **Inhibitions réversibles** :
   - **Compétitive** : l'inhibiteur ($I$) ressemble au substrat et entre en compétition au **site actif**. $V_{\\max}$ reste **inchangé** (un grand excès de $[S]$ déplace $I$), mais le **$K_m$ apparent augmente**.
   - **Non compétitive pure** : $I$ se fixe sur un site distinct sans gêner l'accès de $S$, diminuant la fraction d'enzyme active. $K_m$ reste **inchangé**, mais **$V_{\\max}$ apparent diminue**.
   - **Incompétitive** : $I$ ne se lie qu'au complexe $ES$ ; $V_{\\max}$ et $K_m$ diminuent dans le même rapport (droites parallèles en Lineweaver-Burk).
2. **Inhibiteurs irréversibles** : liaison covalente détruisant définitivement le site actif (ex : aspirine acétylant la cyclo-oxygénase).
3. **Enzymes allostériques** : enzymes oligomériques présentant une courbe sigmoïde ($S$ en abscisse) due aux transitions coopératives entre état **T** (tendu, faible affinité) et état **R** (relâché, haute affinité), modulées par des effecteurs allostériques (activateurs ou rétro-inhibiteurs).

## 3. Exemples concrets et généraux
- **Statines et méthotrexate (inhibition compétitive)** : le méthotrexate mime le dihydrofolate au site actif de la DHFR ; les statines bloquent compétitivement l'HMG-CoA réductase pour réduire la synthèse de cholestérol.
- **Rétro-inhibition allostérique de la PFK-1** : dans la glycolyse, un excès d'ATP et de citrate inhibe allostériquement la phosphofructokinase-1, tandis que l'AMP l'active.

## 4. Tableau diagnostique des inhibitions réversibles

| Type d'inhibition | Site de fixation de $I$ | Effet sur $V_{\\max}$ apparent | Effet sur $K_m$ apparent |
| :--- | :--- | :--- | :--- |
| Compétitive | Site actif (avec $E$ seul) | **Inchangé** | **Augmente** |
| Non compétitive pure | Site distinct (sur $E$ et $ES$) | **Diminue** | **Inchangé** |
| Incompétitive | Complexe $ES$ uniquement | **Diminue** | **Diminue** |

## 5. Résumé clé & Question de vérification
**À retenir :** L'analyse des variations de $K_m$ et $V_{\\max}$ permet d'identifier le mode d'action d'un inhibiteur, tandis que les enzymes allostériques sigmoïdes servent de vannes régulatrices aux carrefours métaboliques.
**Question :** Pourquoi l'administration d'éthanol permet-elle de traiter en urgence une intoxication au méthanol ou à l'éthylène glycol ?`,

  'L2 (Licence 2)::Enzymologie & Métabolisme::Glycolyse, fermentation et régulation énergétique': `## 1. Définition complète et objectifs pédagogiques
La **glycolyse** (voie d'Embden-Meyerhof) est la voie cytoplasmique universelle en 10 réactions qui oxyde 1 molécule de glucose ($C_6$) en 2 molécules de pyruvate ($C_3$), avec un gain net de $2\\,ATP$ (phosphorylation au niveau du substrat) et $2\\,NADH,H^+$. Trois étapes irréversibles gouvernent son débit.

## 2. Explication étape par étape
1. **Phase d'investissement énergétique (réactions 1–5)** : phosphorylation du glucose par l'hexokinase ($-1\\,ATP$), isomérisation, puis phosphorylation clé par la **PFK-1** ($-1\\,ATP$) donnant le fructose-1,6-bisphosphate, clivé par l'aldolase en deux trioses-phosphates (GAP et DHAP).
2. **Phase de récupération énergétique (réactions 6–10)** : pour chaque triose (donc $\\times 2$ par glucose), la GAP déshydrogénase génère $1\\,NADH$ et couple à la synthèse de $2\\,ATP$ (phosphoglycérate kinase puis **pyruvate kinase**), produisant 2 pyruvates.
3. **Régulation coordonnée aux 3 points irréversibles** : Hexokinase (inhibée par G6P), **PFK-1** (étape limitante majeure : activée par AMP et Fructose-2,6-bisphosphate ; inhibée par ATP et citrate), Pyruvate kinase (activée par F1,6BP ; inhibée par ATP/alanine/glucagon dans le foie).
4. **Devenir du pyruvate** : décarboxylation oxydative en acétyl-CoA en aérobiose, ou réduction en lactate/éthanol pour régénérer $NAD^+$ en anaérobiose.

## 3. Exemples concrets et généraux
- **Effet Pasteur** : lorsque des levures passent de l'anaérobiose à l'aérobiose, leur consommation de glucose chute nettement car l'ATP produit par les mitochondries inhibe la PFK-1.
- **Effet Warburg en oncologie** : de nombreuses cellules cancéreuses consomment avidement du glucose par glycolyse aérobie pour produire rapidement des précurseurs biosynthétiques.

## 4. Tableau des trois enzymes régulatrices de la glycolyse

| Enzyme clé | Réaction catalysée | Activateurs majeurs | Inhibiteurs majeurs |
| :--- | :--- | :--- | :--- |
| Hexokinase | Glucose $\\rightarrow$ G6P | — | G6P |
| **PFK-1** | F6P $\\rightarrow$ F1,6BP | **AMP, Fructose-2,6-BP** | **ATP, Citrate, $H^+$** |
| Pyruvate kinase | PEP $\\rightarrow$ Pyruvate | F1,6BP | ATP, Alanine, Phosphorylation (foie) |

## 5. Résumé clé & Question de vérification
**À retenir :** La glycolyse investit 2 ATP pour en récupérer 4 (bilan net +2 ATP et +2 NADH) ; la PFK-1 constitue son principal capteur énergétique.
**Question :** Que devient le flux glycolytique dans une cellule si la réoxydation du $NADH,H^+$ en $NAD^+$ est totalement bloquée ?`,

  'L2 (Licence 2)::Enzymologie & Métabolisme::Cycle de Krebs et chaîne respiratoire mitochondriale': `## 1. Définition complète et objectifs pédagogiques
Le **cycle de Krebs** (cycle de l'acide citrique) dans la matrice mitochondriale est la plaque tournante du métabolisme aérobie : il oxyde complètement les groupements acétyle (issus des glucides, lipides et acides aminés) en $CO_2$ tout en chargeant les coenzymes $NAD^+$ et $FAD$ qui alimenteront la **chaîne respiratoire** pour produire l'ATP.

## 2. Explication étape par étape
1. **Entrée via la pyruvate déshydrogénase (PDH)** : $1\\,\\text{Pyruvate} + \\text{CoA} + NAD^+ \\rightarrow \\text{Acétyl-CoA} + CO_2 + NADH,H^+$.
2. **Huit réactions du cycle de Krebs (par Acétyl-CoA entrant)** : condensation avec l'oxaloacétate ($C_4$) en citrate ($C_6$) par la citrate synthase ; deux décarboxylations oxydatives (isocitrate DH, $\\alpha$-cétoglutarate DH) libérant $2\\,CO_2$ ; synthèse de $1\\,GTP$ (équivalent ATP) ; oxydations produisant au total **$3\\,NADH,H^+$ et $1\\,FADH_2$** et régénérant l'oxaloacétate.
3. **Chaîne respiratoire mitochondriale** :
   - **Complexe I** ($NADH$ déshydrogénase, pompe $4\\,H^+$) et **Complexe II** ($FADH_2$/succinate DH, ne pompe pas de $H^+$) transfèrent les électrons à l'**ubiquinone (Q)**.
   - **Complexe III** (cytochrome $bc_1$, pompe $4\\,H^+$) $\\rightarrow$ **cytochrome c** $\\rightarrow$ **Complexe IV** (cytochrome c oxydase, réduit $O_2$ en $H_2O$ et pompe $2\\,H^+$).
   - **Complexe V (ATP synthase)** : utilise le retour des $H^+$ pour synthétiser $\\approx 2{,}5\\,ATP$ par $NADH$ et $\\approx 1{,}5\\,ATP$ par $FADH_2$.

## 3. Exemples concrets et généraux
- **Inhibition par le cyanure ou le CO** : en bloquant le Complexe IV, le transfert d'électrons s'arrête instantanément jusqu'au Complexe I et stoppe la phosphorylation oxydative.
- **Rôle amphibolique du cycle de Krebs** : en plus de fournir de l'énergie, ses intermédiaires servent de précurseurs (citrate pour les acides gras, $\\alpha$-cétoglutarate et oxaloacétate pour les acides aminés).

## 4. Tableau bilan d'un tour complet du cycle de Krebs

| Entrant par Acétyl-CoA | Sortants | Bilan ATP équivalent |
| :--- | :--- | :--- |
| 1 Acétyl-CoA ($C_2$) | $2\\,CO_2$ | — |
| $3\\,NAD^+ + 1\\,FAD$ | $3\\,NADH,H^+ + 1\\,FADH_2$ | $\\approx 9\\,ATP$ via chaîne respiratoire |
| $1\\,GDP + P_i$ | $1\\,GTP$ | $1\\,ATP$ direct (total $\\approx 10\\,ATP$/acétyl-CoA) |

## 5. Résumé clé & Question de vérification
**À retenir :** Le cycle de Krebs extrait les électrons riches en énergie sous forme de $NADH$ et $FADH_2$, dont l'oxydation finale par l'$O_2$ dans la chaîne respiratoire génère la force proton-motrice motrice de l'ATP synthase.
**Question :** Pourquoi l'oxydation d'une molécule de $NADH,H^+$ génère-t-elle plus d'ATP que celle d'une molécule de $FADH_2$ ?`,

  'L2 (Licence 2)::Enzymologie & Métabolisme::Photosynthèse : phase photochimique et cycle de Calvin': `## 1. Définition complète et objectifs pédagogiques
La **photosynthèse** des plantes et cyanobactéries couple deux phases spatialement distinctes dans le chloroplaste : la **phase photochimique** (membranes des thylakoïdes), qui oxyde l'eau pour produire $O_2, ATP$ et $NADPH$, et le **cycle de Calvin-Benson** (stroma), qui réduit le $CO_2$ en trioses-phosphates.

## 2. Explication étape par étape
1. **Schéma en Z (phase claire)** :
   - Le **Photosystème II (P680)** excité par la lumière arrache des électrons à l'eau ($2\\,H_2O \\rightarrow O_2 + 4\\,H^+ + 4\\,e^-$) via le complexe d'oxydation de l'eau (manganèse).
   - Les électrons passent par la plastoquinone, le **cytochrome $b_6f$** (pompant des protons $H^+$ dans le lumen) et la plastocyanine jusqu'au **Photosystème I (P700)**.
   - Ré-excité par un photon, le PSI réduit le $NADP^+$ en **$NADPH$** via la ferrédoxine. L'ATP synthase chloroplastique produit l'ATP dans le stroma.
2. **Cycle de Calvin-Benson (3 phases par $3\\,CO_2$ fixés)** :
   - **Carboxylation** : la **RuBisCO** fixe le $CO_2$ sur le ribulose-1,5-bisphosphate ($C_5$) $\\rightarrow$ deux 3-phosphoglycérates ($C_3$).
   - **Réduction** : consommation d'$ATP$ et de $NADPH$ $\\rightarrow$ glycéraldéhyde-3-phosphate (G3P). Un G3P sort vers la synthèse de glucose/saccharose/amidon.
   - **Régénération** : réarrangement de 5 G3P avec $ATP$ pour régénérer 3 RuBP.

## 3. Exemples concrets et généraux
- **Adaptations $C_4$ et CAM (maïs, plantes succulentes)** : par forte chaleur et sécheresse, les stomates se ferment et la RuBisCO risque la **photorespiration** (fixation parasite d'$O_2$) ; les plantes $C_4$ et CAM concentrent préalablement le $CO_2$ sous forme de malate pour optimiser le rendement.
- **Herbicide paraquat ou DCMU** : ces molécules bloquent respectivement le transfert d'électrons au PSI ou au PSII, arrêtant immédiatement la production de $NADPH$ et la fixation de carbone.

## 4. Tableau bilan énergétique de la fixation de carbone

| Paramètre | Pour $1\\,CO_2$ fixé | Pour 1 glucose ($6\\,CO_2$) |
| :--- | :--- | :--- |
| Consommation d'ATP | $3\\,ATP$ | $18\\,ATP$ |
| Consommation de NADPH | $2\\,NADPH$ | $12\\,NADPH$ |
| Enzyme de fixation initiale | RuBisCO | RuBisCO |

## 5. Résumé clé & Question de vérification
**À retenir :** L'énergie des photons sert à casser la molécule d'eau et à recharger $ATP$ et $NADPH$, qui sont les seuls intrants énergétiques nécessaires au cycle de Calvin pour fabriquer les glucides.
**Question :** D'où provient exactement le dioxygène ($O_2$) libéré par les plantes vertes lors de la photosynthèse : de l'eau ou du $CO_2$ ?`,

  'L2 (Licence 2)::Physiologie Animale::Potentiel de repos, potentiel d’action et transmission synaptique': `## 1. Définition complète et objectifs pédagogiques
L'excitabilité cellulaire repose sur des gradients ioniques maintenus à travers la membrane plasmique et modélisés par l'**équation de Nernst** (équilibre d'un ion) et l'**équation de Goldman-Hodgkin-Katz** (potentiel de repos résultant de plusieurs perméabilités).

## 2. Explication étape par étape
1. **Équilibre ionique et potentiel de repos ($E_m \\approx -70\\,\\text{mV}$)** : à $37\\,^\\circ\\text{C}$, le potentiel d'équilibre d'un ion est donné par $E_{\\text{ion}} = \\frac{61{,}5}{z} \\log_{10} \\frac{[\\text{ion}]_{\\text{ext}}}{[\\text{ion}]_{\\text{int}}}$. Comme la membrane au repos est beaucoup plus perméable au $K^+$ ($E_K \\approx -90\\,\\text{mV}$) qu'au $Na^+$ ($E_{Na} \\approx +60\\,\\text{mV}$), $E_m$ reste proche de $E_K$.
2. **Cinétique du potentiel d'action (modèle de Hodgkin-Huxley)** : boucle rétroactive positive d'activation des canaux $Na_v$ suivie de leur inactivation rapide (période réfractaire absolue) et de l'ouverture retardée des canaux $K_v$ (période réfractaire relative).
3. **Synapses électriques vs chimiques** : les synapses électriques (jonctions communicantes) assurent une transmission instantanée bidirectionnelle ; les synapses chimiques permettent amplification, inhibition, sommation spatio-temporelle et plasticité synaptique.

## 3. Exemples concrets et généraux
- **Hyperkaliémie sévère** : une hausse du $K^+$ extracellulaire rapproche $E_K$ de $0\\,\\text{mV}$, dépolarise durablement les cellules cardiaques et risque d'inactiver les canaux $Na_v$ (arrêt cardiaque).
- **Tétrodotoxine (TTX)** : bloque spécifiquement le pore des canaux $Na_v$, supprimant la phase ascendante du potentiel d'action sans modifier le potentiel de repos.

## 4. Tableau des potentiels d'équilibre ioniques typiques (neurone mammifère)

| Ion | Concentration intracellulaire | Concentration extracellulaire | Potentiel de Nernst ($E_{\\text{ion}}$) |
| :--- | :--- | :--- | :--- |
| $K^+$ | $\\approx 140\\,\\text{mM}$ | $\\approx 4\\,\\text{mM}$ | $-95\\,\\text{mV}$ |
| $Na^+$ | $\\approx 12\\,\\text{mM}$ | $\\approx 145\\,\\text{mM}$ | $+66\\,\\text{mV}$ |
| $Cl^-$ | $\\approx 5\\,\\text{mM}$ | $\\approx 110\\,\\text{mM}$ | $-82\\,\\text{mV}$ |

## 5. Résumé clé & Question de vérification
**À retenir :** Le potentiel de repos suit la perméabilité dominante au $K^+$, tandis que le potentiel d'action inverse transitoirement cette dominance vers le $Na^+$ avant le retour à l'équilibre.
**Question :** Pourquoi l'augmentation brutale de la perméabilité membranaire au $Na^+$ fait-elle monter le potentiel de membrane vers $+30\\,\\text{mV}$ plutôt que vers $-90\\,\\text{mV}$ ?`,

  'L2 (Licence 2)::Physiologie Animale::Physiologie cardiovasculaire et régulation de la pression artérielle': `## 1. Définition complète et objectifs pédagogiques
Le système cardiovasculaire assure la perfusion continue de tous les tissus. La **pression artérielle moyenne ($PAM$)** obéit à l'équivalent hémodynamique de la loi d'Ohm : $PAM = \\text{Débit cardiaque }(DC) \\times \\text{Résistance périphérique totale }(RPT)$, avec $DC = FC \\times VES$ (fréquence cardiaque $\\times$ volume d'éjection systolique).

## 2. Explication étape par étape
1. **Cycle cardiaque et automatisme** : le **nœud sinusal** génère spontanément le rythme électrique propagé au nœud auriculo-ventriculaire puis au faisceau de His et réseau de Purkinje. La contraction (systole) éjecte le sang quand la pression ventriculaire dépasse la pression aortique.
2. **Régulation nerveuse rapide (Baroréflexe)** : des barorécepteurs (sinus carotidien, crosse aortique) détectent l'étirement vasculaire. Si $PA$ chute, le centre bulbaire réduit le tonus **parasympathique** (nerf vague, acétylcholine) et augmente le tonus **sympathique** (noradrénaline : augmente $FC$, force contractile et vasoconstriction artériolaire).
3. **Régulation hormonale à moyen/long terme** : le système **Rénine–Angiotensine–Aldostérone (SRAA)** restaure la volémie et provoque une vasoconstriction ; l'ADH (vasopressine) retient l'eau ; le facteur natriurétique auriculaire (ANP) a l'effet inverse.

## 3. Exemples concrets et généraux
- **Passage rapide à la station debout (orthostatisme)** : le sang s'accumule brièvement dans les membres inférieurs, le retour veineux baisse ; en moins de 2 secondes, le baroréflexe accélère le cœur et contracte les artérioles pour éviter le malaise.
- **Loi de Frank-Starling** : plus le cœur se remplit pendant la diastole (retour veineux élevé), plus les fibres myocardiques s'étirent et se contractent vigoureusement au battement suivant.

## 4. Tableau des principaux régulateurs de la pression artérielle

| Système régulateur | Vitesse d'action | Effet sur $DC$ et $RPT$ | Effet net sur $PAM$ |
| :--- | :--- | :--- | :--- |
| Sympathique (Noradrénaline) | Secondes | $\\uparrow FC$, $\\uparrow VES$, vasoconstriction | **Augmentation rapide** |
| Parasympathique (Vague) | Secondes | $\\downarrow FC$ (frein vagal) | **Diminution rapide** |
| SRAA (Angiotensine II + Aldostérone) | Heures à jours | Vasoconstriction + rétention $Na^+/H_2O$ | **Maintien durable** |

## 5. Résumé clé & Question de vérification
**À retenir :** À court terme, le baroréflexe ajuste fréquence cardiaque et calibre des artérioles ; à long terme, les reins et le SRAA régulent le volume sanguin.
**Question :** Par quel double mécanisme un médicament bêta-bloquant réduit-il la pression artérielle ?`,

  'L2 (Licence 2)::Physiologie Animale::Échanges gazeux respiratoires et transport de l’O2 (effet Bohr)': `## 1. Définition complète et objectifs pédagogiques
La fonction respiratoire assure l'hématose (oxygénation du sang et élimination du $CO_2$). Les échanges alvéolo-capillaires suivent la **loi de diffusion de Fick**, et le transport massif d'$O_2$ est assuré par l'**hémoglobine ($Hb$)** selon une courbe de saturation sigmoïde modulée par l'**effet Bohr**.

## 2. Explication étape par étape
1. **Diffusion alvéolo-capillaire** : favorisée par une surface immense ($\approx 70\\text{–}100\\,\\text{m}^2$), une membrane très mince ($< 1\\,\\mu\\text{m}$) et les gradients de pression partielle ($PO_2$ alvéolaire $\\approx 100\\,\\text{mmHg}$ vs sang veineux $40\\,\\text{mmHg}$).
2. **Courbe sigmoïde de dissociation de l'$Hb$** : la fixation coopérative des $4\\,O_2$ assure une saturation quasi totale ($98\\,\\%$) dans les poumons (plateau protecteur entre $70$ et $100\\,\\text{mmHg}$) et une libération massive dans la pente raide entre $40$ et $20\\,\\text{mmHg}$ au niveau des tissus actifs.
3. **Effet Bohr** : une baisse de **pH** (acidification due au $CO_2$/acide lactique) ou une hausse de **$PCO_2$**, de température ou de **2,3-BPG** déplace la courbe vers la **droite** : l'affinité de l'$Hb$ pour l'$O_2$ diminue, favorisant la libération d'$O_2$ précisément là où les tissus travaillent le plus.
4. **Transport du $CO_2$** : majoritairement sous forme d'ions **bicarbonate ($HCO_3^-$)** grâce à l'anhydrase carbonique érythrocytaire ($CO_2 + H_2O \\rightleftharpoons H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-$).

## 3. Exemples concrets et généraux
- **Muscle en plein exercice** : produit beaucoup de $CO_2$, d'acide lactique et de chaleur ; l'effet Bohr décale localement la courbe vers la droite et libère bien plus d'$O_2$ qu'au repos pour une même $PO_2$ capillaire.
- **Hémoglobine fœtale ($HbF$)** : décalée vers la gauche par rapport à l'$HbA$ maternelle (moins sensible au 2,3-BPG), permettant au fœtus de capter efficacement l'$O_2$ à travers le placenta.

## 4. Tableau des facteurs modulant la courbe de Barcroft ($Hb$-$O_2$)

| Facteur physiologique | Sens de déplacement de la courbe | Conséquence sur l'affinité $Hb$-$O_2$ | Effet tissulaire |
| :--- | :--- | :--- | :--- |
| $\\downarrow pH$ / $\\uparrow PCO_2$ (Effet Bohr) | **Droite** | Diminue | **Libère davantage d'$O_2$** |
| $\\uparrow$ Température / $\\uparrow$ 2,3-BPG | **Droite** | Diminue | Libère davantage d'$O_2$ |
| $\\uparrow pH$ (alcalose) ou $HbF$ | **Gauche** | Augmente | Retient / capte davantage l'$O_2$ |

## 5. Résumé clé & Question de vérification
**À retenir :** La coopérativité allostérique de l'hémoglobine garantit le chargement maximal d'$O_2$ au poumon et sa délivrance ciblée aux tissus actifs grâce à l'effet Bohr.
**Question :** Pourquoi l'élévation de la température corporelle dans un muscle actif améliore-t-elle la délivrance locale d'oxygène ?`,

  'L2 (Licence 2)::Physiologie Animale::Fonction rénale, filtration glomérulaire et homéostasie hydrominérale': `## 1. Définition complète et objectifs pédagogiques
Le **rein** maintient la constance du milieu intérieur (volume plasmatique, osmolarité, équilibre ionique et pH) grâce à ses millions d'unités fonctionnelles appelées **néphrons**. L'urine définitive résulte de trois processus successifs : **filtration glomérulaire**, **réabsorption tubulaire** et **sécrétion tubulaire**.

## 2. Explication étape par étape
1. **Filtration glomérulaire** : passage passif non sélectif de l'eau et des petits solutés du capillaire glomérulaire vers la capsule de Bowman (poussé par la pression hydrostatique sanguine, bloquant cellules et grosses protéines). Débit de filtration glomérulaire ($DFG$) $\\approx 125\\,\\text{mL/min}$ ($180\\,\\text{L/jour}$!).
2. **Réabsorption tubulaire massive** :
   - **Tube contourné proximal (TCP)** : réabsorbe $\\approx 65\\,\\%$ de l'eau et du $Na^+$, et $100\\,\\%$ du glucose et des acides aminés.
   - **Anse de Henle** : mécanisme à contre-courant créant un gradient osmotique médullaire hypertonique indispensable à la concentration de l'urine.
   - **Tube distal et canal collecteur** : ajustement fin sous contrôle hormonal.
3. **Contrôle hormonal** : l'**aldostérone** augmente la réabsorption de $Na^+$ (et excrétion de $K^+$) ; l'**ADH (vasopressine)** insère des **aquaporines-2** dans le canal collecteur pour réabsorber l'eau sans sel et concentrer l'urine.

## 3. Exemples concrets et généraux
- **Glycosurie diabétique** : si la glycémie dépasse la capacité maximale de réabsorption des transporteurs SGLT du TCP ($\approx 1{,}8\\,\\text{g/L}$), le glucose déborde dans les urines et entraîne de l'eau par effet osmotique (polyurie).
- **Déshydratation** : l'augmentation de l'osmolarité plasmatique déclenche la sécrétion d'ADH, rendant le canal collecteur perméable à l'eau et produisant un faible volume d'urine très concentrée.

## 4. Tableau des segments du néphron et de leurs fonctions

| Segment du néphron | Phénomène dominant | Régulation hormonale |
| :--- | :--- | :--- |
| Glomérule | Ultrafiltration du plasma ($180\\,\\text{L/j}$) | Autorégulation + Angiotensine II |
| Tube proximal (TCP) | Réabsorption massive obligatoire (eau, $Na^+$, glucose $100\\,\\%$) | Constante |
| Anse de Henle | Création du gradient médullaire ($NaCl$ sans eau en branche ascendante) | — |
| Tube distal & Collecteur | Ajustement fin de l'eau, du $Na^+$, du $K^+$ et du $pH$ | **Aldostérone** ($Na^+$) et **ADH** ($H_2O$) |

## 5. Résumé clé & Question de vérification
**À retenir :** Le rein filtre 180 L de plasma par jour et en réabsorbe 99 %, n'ajustant avec précision que le dernier pourcent selon les signaux de l'aldostérone et de l'ADH.
**Question :** Quel effet a une baisse brutale de la sécrétion d'ADH (diabète insipide) sur le volume et la concentration des urines ?`,

  'L2 (Licence 2)::Microbiologie Générale::Structure bactérienne, paroi Gram+ / Gram- et croissance microbienne': `## 1. Définition complète et objectifs pédagogiques
Les **bactéries** sont des micro-organismes procaryotes unicellulaires dont l'enveloppe et la vitesse de multiplication conditionnent à la fois leur écologie et notre capacité à les combattre. La **coloration de Gram** reste la base de l'identification bactérienne en distinguant deux architectures pariétales majeures.

## 2. Explication étape par étape
1. **Paroi de peptidoglycane (muréine)** : maillage rigide de glycanes (NAG-NAM) reliés par des ponts peptidiques protégeant la bactérie contre la lyse osmotique.
   - **Bactéries Gram positif** (violettes) : couche très épaisse de peptidoglycane + acides téichoïques, pas de membrane externe.
   - **Bactéries Gram négatif** (roses) : fine couche de peptidoglycane dans le périplasme recouverte d'une **membrane externe** riche en **lipopolysaccharide (LPS / endotoxine)** et en porines.
2. **Cinétique de croissance en milieu fermé (batch)** :
   - **Phase de latence** : adaptation enzymatique au nouveau milieu (division nulle).
   - **Phase exponentielle** : taux de croissance maximal constant ($N = N_0 \\cdot 2^{t/G}$), sensibilité maximale aux antibiotiques.
   - **Phase stationnaire** : épuisement des nutriments et accumulation de déchets ($\mu = 0$).
   - **Phase de déclin** : mort cellulaire dépassant les divisions.

## 3. Exemples concrets et généraux
- **Calcul du temps de génération ($G$)** : si une culture d'*E. coli* passe de $10^5$ à $8 \\times 10^5$ bactéries/mL en $60\\,\\text{min}$, elle a réalisé 3 doublements ($2^3 = 8$), soit un temps de génération $G = 60 / 3 = 20\\,\\text{min}$.
- **Pourquoi la pénicilline agit mieux en phase exponentielle** : elle bloque les enzymes de réticulation du peptidoglycane (PLP) au moment même où la bactérie synthétise activement de nouvelles parois pour se diviser.

## 4. Tableau comparatif Bactéries Gram+ vs Gram-

| Critère | Gram positif (Gram+) | Gram négatif (Gram-) |
| :--- | :--- | :--- |
| Couleur après Gram | **Violet** (retient le cristal violet) | **Rose** (décolorée puis recolorée par safranine) |
| Peptidoglycane | Très épais ($20\\text{–}80\\,\\text{nm}$) | Fin ($2\\text{–}7\\,\\text{nm}$) |
| Membrane externe + LPS | Absente | **Présente** (barrière supplémentaire aux molécules) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'architecture Gram+ ou Gram- détermine la vulnérabilité aux antibiotiques et au lysozyme, tandis que la croissance suit quatre phases prévisibles en culture fermée.
**Question :** Pourquoi la membrane externe des bactéries Gram négatif les rend-elle naturellement plus tolérantes à certains antibiotiques hydrophobes ou de grande taille ?`,

  'L2 (Licence 2)::Microbiologie Générale::Métabolismes bactériens, antibiotiques et mécanismes de résistance': `## 1. Définition complète et objectifs pédagogiques
Les bactéries présentent une plasticité métabolique inégalée (aérobies stricts, anaérobies stricts, aéro-anaérobies facultatifs, chimio-lithotrophes). Les **antibiotiques** sont des molécules ciblant sélectivement des structures ou enzymes bactériennes absentes chez l'eucaryote ; l'exposition répétée sélectionne des **mécanismes de résistance** transmissibles.

## 2. Explication étape par étape
1. **Cibles principales des antibiotiques** :
   - **Paroi** : $\\beta$-lactamines (pénicillines, céphalosporines), glycopeptides (vancomycine).
   - **Ribosome 70S** : aminosides (30S), tétracyclines, macrolides (50S).
   - **Acides nucléiques** : quinolones (ADN gyrase), rifampicine (ARN polymérase).
   - **Métabolisme folique** : sulfamides et triméthoprime.
2. **Quatre mécanismes biochimiques de résistance** :
   - **Inactivation enzymatique** (ex : $\\beta$-lactamases coupant le cycle des pénicillines).
   - **Modification de la cible** (ex : mutation des PLP ou des ribosomes).
   - **Imperméabilité** (perte de porines) ou **pompes à efflux** expulsant l'antibiotique.
3. **Transfert horizontal de gènes** : conjugaison (plasmide via pilus), transformation (ADN libre) et transduction (bactériophage).

## 3. Exemples concrets et généraux
- **Antibiogramme sur gélose** : le diamètre de la zone d'inhibition autour de chaque disque d'antibiotique permet de classer la souche comme Sensible ($S$), Intermédiaire ($I$) ou Résistante ($R$) par rapport aux seuils cliniques.
- **Association Amoxicilline + Acide clavulanique** : l'acide clavulanique inhibe les $\\beta$-lactamases bactériennes pour protéger l'amoxicilline de la destruction.

## 4. Tableau des grandes familles d'antibiotiques

| Famille | Cible moléculaire | Effet (bactéricide / bactériostatique) | Mécanisme de résistance courant |
| :--- | :--- | :--- | :--- |
| $\\beta$-lactamines | Synthèse du peptidoglycane | Bactéricide | $\\beta$-lactamases, modification PLP |
| Aminosides | Sous-unité 30S du ribosome | Bactéricide | Enzymes modificatrices, efflux |
| Fluoroquinolones | ADN gyrase / Topoisomérase IV | Bactéricide | Mutations de la gyrase, efflux |

## 5. Résumé clé & Question de vérification
**À retenir :** Les bactéries acquièrent et échangent rapidement des gènes de résistance sur plasmides ; seul l'usage ciblé basé sur l'antibiogramme limite la sélection de souches multirésistantes.
**Question :** Par quel mécanisme génétique une bactérie sensible peut-elle devenir résistante en quelques heures au contact d'une bactérie voisine d'une autre espèce déjà résistante ?`,

  'L2 (Licence 2)::Microbiologie Générale::Virologie fondamentale : cycles lytique, lysogénique et rétrovirus': `## 1. Définition complète et objectifs pédagogiques
Un **virus** est une entité biologique acellulaire parasite intracellulaire obligatoire, composée d'un génome (ADN ou ARN, jamais les deux) protégé par une **capside** protéique (et parfois une **enveloppe** lipidique dérivée de l'hôte). Il détourne la machinerie de la cellule infectée pour se répliquer.

## 2. Explication étape par étape
1. **Étapes générales d'un cycle viral** : Attachement (spécificité récepteur-ligand) $\\rightarrow$ Pénétration / Décapsidation $\\rightarrow$ Réplication du génome et synthèse des protéines virales $\\rightarrow$ Assemblage $\\rightarrow$ Libération (lyse ou bourgeonnement).
2. **Cycle lytique vs cycle lysogénique (bactériophages tempérés comme $\\lambda$)** :
   - **Lytique** : multiplication immédiate, lyse de la bactérie et libération de centaines de virions.
   - **Lysogénique** : intégration du génome viral dans le chromosome bactérien (**prophage**), répliqué passivement à chaque division jusqu'à ce qu'un stress (UV) déclenche l'induction vers le cycle lytique.
3. **Cycle d'un rétrovirus (ex : VIH, virus à ARN+)** : grâce à sa **transcriptase inverse**, l'ARN viral est rétro-transcrit en ADN double brin puis intégré dans le génome de la cellule hôte par l'**intégrase** (**provirus**).

## 3. Exemples concrets et généraux
- **Virus enveloppés vs virus nus** : les virus enveloppés (grippe, coronavirus, VIH) sont sensibles au savon et aux solvants alcooliques qui dissolvent leur bicouche lipidique, contrairement aux virus nus plus résistants dans l'environnement.
- **Phagothérapie** : utilisation ciblée de bactériophages strictement lytiques pour détruire des bactéries multirésistantes aux antibiotiques.

## 4. Tableau comparatif des cycles viraux

| Type de cycle | Intégration dans l'ADN hôte | Sort de la cellule hôte à court terme | Exemple |
| :--- | :--- | :--- | :--- |
| Cycle lytique | Non | Lyse cellulaire rapide | Phage T4, Poliovirus |
| Cycle lysogénique | **Oui (prophage)** | Survie + division latente | Phage $\\lambda$ |
| Rétrovirus | **Oui (provirus via RT)** | Production continue par bourgeonnement | VIH-1 |

## 5. Résumé clé & Question de vérification
**À retenir :** Dépourvus de ribosomes et de métabolisme propre, les virus détournent la cellule hôte selon des cycles lytiques destructeurs ou des cycles intégratifs latents (prophage / provirus).
**Question :** Pourquoi les antibiotiques antibactériens classiques (comme la pénicilline) sont-ils totalement inefficaces contre les infections virales ?`,

  // === L3 (LICENCE 3) ===
  'L3 (Licence 3)::Génie Génétique & Biotechnologies::Enzymes de restriction, clonage moléculaire et vecteurs plasmidiques': `## 1. Définition complète et objectifs pédagogiques
Le **clonage moléculaire** consiste à isoler un fragment d'ADN d'intérêt (insert) et à l'insérer dans un **vecteur plasmidique** autonome afin de l'amplifier dans des bactéries hôtes et, le cas échéant, d'en exprimer la protéine recombinante.

## 2. Explication étape par étape
1. **Enzymes de restriction (type II)** : endonucléases bactériennes coupant l'ADN au niveau de **séquences palindromiques** spécifiques (4 à 8 pb), produisant soit des **extrémités cohésives** ($5'$ ou $3'$ sortantes facilitant la ligation, ex : EcoRI, BamHI), soit des **extrémités franches** (EcoRV).
2. **Anatomie d'un plasmide de clonage** : origine de réplication (*ori*), gène de sélection (résistance à un antibiotique, ex : *AmpR*), site de clonage multiple (**MCS / polylinker**) souvent placé dans le gène *lacZ'* pour la sélection blanc/bleu.
3. **Assemblage et transformation** : digestion du vecteur et de l'insert par les mêmes enzymes (deux enzymes différentes empêchent l'auto-ligation et orientent l'insert), ligation par la **T4 ADN ligase**, puis transformation dans *E. coli* compétentes et criblage des colonies recombinantes.

## 3. Exemples concrets et généraux
- **Sélection blanc/bleu (complémentation $\\alpha$)** : sur milieu contenant ampicilline + X-Gal + IPTG, seules les bactéries transformées poussent ; celles ayant un plasmide vide restent bleues (LacZ fonctionnel), tandis que celles contenant un insert interrompant *lacZ'* forment des colonies **blanches**.
- **Clonage directionnel** : couper un cDNA et un plasmide avec BamHI en $5'$ et EcoRI en $3'$ garantit que le gène est inséré dans le bon sens de lecture face au promoteur.

## 4. Tableau des outils clés du clonage classique

| Outil enzymatique ou génétique | Rôle dans le protocole | Particularité pratique |
| :--- | :--- | :--- |
| Endonucléase de restriction | Coupe l'ADN à un site palindromique précis | Génère bouts cohésifs ou francs |
| T4 ADN Ligase | Crée la liaison phosphodiester entre insert et vecteur | Exige de l'ATP et un $5'\\text{-}P$ |
| Marqueur de sélection (*AmpR*) | Permet la survie des bactéries ayant capté le plasmide | Élimine les bactéries non transformées |

## 5. Résumé clé & Question de vérification
**À retenir :** Le clonage repose sur la coupure spécifique par enzymes de restriction, la soudure par ADN ligase, la transformation bactérienne et une double sélection (présence du plasmide + présence de l'insert).
**Question :** Quel avantage technique majeur offre l'utilisation de deux enzymes de restriction différentes (double digestion) plutôt qu'une seule enzyme pour cloner un gène dans un plasmide d'expression ?`,

  'L3 (Licence 3)::Génie Génétique & Biotechnologies::PCR quantitative (qPCR), RT-PCR et électrophorèse capillaire': `## 1. Définition complète et objectifs pédagogiques
La **PCR (Polymerase Chain Reaction)** amplifie exponentiellement un segment précis d'ADN *in vitro* par cycles thermiques grâce à une ADN polymérase thermostable (*Taq* ou polymérase haute fidélité). La **qPCR** mesure cette amplification en temps réel par fluorescence pour quantifier exactement la matrice initiale, tandis que la **RT-qPCR** convertit d'abord un ARN en ADNc pour quantifier l'expression des gènes.

## 2. Explication étape par étape
1. **Trois étapes d'un cycle PCR** :
   - **Dénaturation ($94\\text{–}98\\,^\\circ\\text{C}$)** : séparation des deux brins d'ADN.
   - **Hybridation / Annealing ($50\\text{–}65\\,^\\circ\\text{C}$)** : fixation des amorces sens et antisens encadrant la cible.
   - **Élongation ($72\\,^\\circ\\text{C}$)** : synthèse des brins complémentaires ($2^n$ copies en $n$ cycles théoriques).
2. **Principe de la qPCR (temps réel)** : utilisation d'un fluorophore intercalant (SYBR Green) ou d'une sonde spécifique hydrolysée (**TaqMan**). Le **cycle seuil ($C_t$ ou $C_q$)** est inversement proportionnel au logarithme de la quantité initiale d'ADN : plus la cible est abondante au départ, plus le $C_t$ est petit.
3. **Quantification relative ($\\Delta\\Delta C_t$)** : comparaison du gène cible à un gène de ménage de référence (*housekeeping gene* comme GAPDH ou actine) entre condition traitée et témoin.

## 3. Exemples concrets et généraux
- **Détection virale sensible par RT-qPCR** : l'ARN viral extrait est rétro-transcrit en ADNc puis amplifié ; un échantillon avec $C_t = 18$ contient $2^{10} = 1024$ fois plus de copies initiales qu'un échantillon à $C_t = 28$ (à efficacité $100\\,\\%$).
- **Électrophorèse capillaire** : sépare automatiquement des amplicons marqués par fluorescence au nucléotide près (empreintes génétiques STR, détection de micro-délétions).

## 4. Tableau comparatif PCR classique vs RT-qPCR

| Technique | Matrice de départ | Mesure | Usage principal |
| :--- | :--- | :--- | :--- |
| PCR point final | ADN | Gel d'agarose après $30\\text{–}35$ cycles | Clonage, vérification qualitative de taille |
| qPCR | ADN | Fluorescence en temps réel ($C_t$) | Charge microbienne, nombre de copies géniques |
| RT-qPCR | **ARN** (via RT) | Fluorescence en temps réel ($C_t$) | Niveau d'expression d'un gène ou virus à ARN |

## 5. Résumé clé & Question de vérification
**À retenir :** En qPCR, tout se joue pendant la phase exponentielle grâce au $C_t$ : un décalage de $3{,}32$ cycles correspond à un facteur $10$ de concentration initiale.
**Question :** Si deux échantillons diffèrent exactement de $3$ cycles de $C_t$ lors d'une qPCR à $100\\,\\%$ d'efficacité, quel est le rapport entre leurs quantités initiales d'ADN cible ?`,

  'L3 (Licence 3)::Génie Génétique & Biotechnologies::Séquençage Sanger et principes du séquençage haut débit (NGS)': `## 1. Définition complète et objectifs pédagogiques
Le **séquençage de l'ADN** détermine l'ordre exact des bases $A, T, G, C$ d'un fragment ou d'un génome complet. La méthode enzymatique de **Sanger** reste la référence pour vérifier un plasmide ou un amplicon isolé, tandis que le **NGS (Next-Generation Sequencing)** parallélise massivement la lecture de millions à milliards de fragments simultanément.

## 2. Explication étape par étape
1. **Séquençage de Sanger (terminateurs de chaîne ddNTP)** : en présence de dNTP normaux et d'une faible fraction de didésoxynucléotides (**ddNTP** dépourvus de $3'\\text{-}OH$ et marqués par 4 fluorophores distincts), l'élongation s'arrête aléatoirement à chaque position. L'électrophorèse capillaire trie tous les fragments à 1 base près, produisant un chromatogramme lisible sur $\\approx 800\\text{ pb}$.
2. **Séquençage NGS par synthèse (Illumina)** :
   - Fragmentation de l'ADN et ajout d'adaptateurs aux extrémités (banque).
   - Amplification clonale en clusters sur une *flow cell* (PCR en pont).
   - Cycles simultanés d'incorporation de nucléotides fluorescents réversibles : une caméra photographie chaque cluster à chaque cycle pour lire des millions de lectures courtes (*reads*, $150\\text{ pb}$).
3. **Séquençage de 3e génération (lectures longues)** : Nanopore (passage de l'ADN natif à travers un nanopore protéique mesurant des variations de courant) et PacBio HiFi lisant des dizaines de kilobases en continu.

## 3. Exemples concrets et généraux
- **Vérification d'un clonage** : un chercheur envoie son plasmide purifié en séquençage Sanger (1 lecture ciblée) pour confirmer qu'aucune mutation n'est apparue dans le gène cloné.
- **Séquençage d'un exome ou transcriptome entier** : impossible à coût raisonnable en Sanger, réalisé en quelques heures par NGS avec une profondeur de couverture de $100\\times$.

## 4. Tableau comparatif Sanger vs NGS lectures courtes vs Lectures longues

| Technologie | Longueur de lecture | Débit par expérience | Application idéale |
| :--- | :--- | :--- | :--- |
| Sanger | $700\\text{–}900\\,\\text{pb}$ | 1 à 96 séquences | Contrôle de plasmides, validation de variant |
| NGS (Illumina) | $2 \\times 150\\,\\text{pb}$ | Milliards de lectures | Exomes, génomes, RNA-seq |
| 3e génération (Nanopore/PacBio) | $10\\text{ à }100+\\,\\text{kb}$ | Millions de lectures | Assemblage *de novo*, régions répétées, épigénétique |

## 5. Résumé clé & Question de vérification
**À retenir :** Sanger utilise l'arrêt irréversible par ddNTP sur un seul fragment à la fois, tandis que le NGS lit massivement en parallèle grâce à des terminateurs réversibles ou des nanopores.
**Question :** Pourquoi l'absence de groupement $3'\\text{-}OH$ sur un didésoxynucléotide (ddNTP) arrête-t-elle immédiatement la synthèse par l'ADN polymérase ?`,

  'L3 (Licence 3)::Génie Génétique & Biotechnologies::Production de protéines recombinantes et purification par affinité': `## 1. Définition complète et objectifs pédagogiques
La production de **protéines recombinantes** permet d'obtenir en grande quantité des protéines thérapeutiques (insuline, anticorps) ou d'étude structurale en insérant leur ADNc dans un hôte hôte adapté (bactérie, levure, cellules d'insecte ou de mammifère), puis en les isolant par **chromatographie d'affinité**.

## 2. Explication étape par étape
1. **Choix du système d'expression** :
   - ***E. coli*** : très rapide et économique, mais ne réalise pas les glycosylations complexes et forme parfois des **corps d'inclusion** insolubles.
   - **Levures (*Pichia*), cellules d'insecte (baculovirus) ou CHO (mammifère)** : indispensables si des ponts disulfure complexes ou des **modifications post-traductionnelles** humaines sont requis.
2. **Étiquettes de purification (Tags)** : ajout génétique en $N$- ou $C$-terminal d'une séquence courte comme **His-tag (6 histidines)** ou GST.
3. **Purification sur colonne d'affinité (IMAC)** : le lysat cellulaire traverse une résine chargée en ions **$Ni^{2+}$** ; seule la protéine portant le His-tag se lie fortement par coordination. Après lavage des contaminants, elle est **éluée** pure par un gradient d'**imidazole** (qui entre en compétition avec l'histidine).

## 3. Exemples concrets et généraux
- **Anticorps monoclonaux thérapeutiques** : produits dans des cellules ovariennes de hamster (CHO) en bioréacteurs afin d'obtenir une glycosylation correcte, puis purifiés sur colonne à Protéine A.
- **Clivage d'étiquette par protéase TEV** : un site de reconnaissance TEV placé entre le His-tag et la protéine permet de retirer l'étiquette après purification pour obtenir une protéine native intacte.

## 4. Tableau de choix du système d'expression recombinant

| Système d'expression | Rendement / Coût | Repliement & Glycosylation | Usage typique |
| :--- | :--- | :--- | :--- |
| *E. coli* | Très élevé / Faible | Pas de glycosylation eucaryote | Enzymes simples, antigènes |
| Levures (*P. pastoris*) | Élevé / Modéré | Glycosylation simple | Protéines sécrétées |
| Cellules mammifères (CHO) | Modéré / Élevé | **Glycosylation humaine fidèle** | Anticorps thérapeutiques, facteurs |

## 5. Résumé clé & Question de vérification
**À retenir :** Le système d'expression se choisit selon le besoin en modifications post-traductionnelles, et les étiquettes d'affinité (His-tag / imidazole) permettent une purification rapide en une étape.
**Question :** Quelle molécule utilise-t-on pour décrocher spécifiquement une protéine étiquetée 6×His retenue sur une colonne de nickel ?`,

  'L3 (Licence 3)::Immunologie Cellulaire & Moléculaire::Immunité innée : récepteurs PRR, inflammasome et système du complément': `## 1. Définition complète et objectifs pédagogiques
L'**immunité innée** assure la détection immédiate et non spécifique des pathogènes et lésions cellulaires grâce à des récepteurs génétiquement codés (non réarrangés) appelés **PRR (Pattern Recognition Receptors)** qui reconnaissent des motifs microbiens conservés (**PAMP**) ou des signaux de danger (**DAMP**).

## 2. Explication étape par étape
1. **Familles de PRR** :
   - **TLR (Toll-Like Receptors)** membranaires ou endosomaux (ex : TLR4 reconnaît le LPS bactérien ; TLR3/7/9 reconnaissent les acides nucléiques viraux), activant les facteurs **NF-$\\kappa$B** (cytokines inflammatoires TNF-$\\alpha$, IL-1$\\beta$, IL-6) et **IRF** (interférons antiviraux de type I).
   - **NLR cytosoliques et Inflammasome (NLRP3)** : complexe multiprotéique activant la **caspase-1**, qui clive la pro-IL-1$\\beta$ en IL-1$\\beta$ active et peut induire la pyroptose.
2. **Système du complément** : cascade protéolytique de plus de 30 protéines plasmatiques activable par trois voies (classique via anticorps, lectines via mannose, alterne spontanée) convergeant vers la **C3 convertase** et aboutissant à trois effets majeurs : **opsonisation (C3b)**, recrutement inflammatoire (anaphylatoxines C3a/C5a) et lyse osmotique par le **complexe d'attaque membranaire (MAC, C5b-9)**.

## 3. Exemples concrets et généraux
- **Opsonisation d'une bactérie capsulée** : le dépôt de fragments C3b à la surface d'un pneumocoque permet aux macrophages (porteurs du récepteur CR1) de l'engloutir 100 fois plus efficacement.
- **Action des interférons $\\alpha/\\beta$** : une cellule infectée par un virus sécrète des interférons qui avertissent les cellules saines voisines d'activer l'expression d'enzymes dégradant les ARN viraux.

## 4. Tableau des fonctions effectrices du système du complément

| Composant du complément | Fonction biologique majeure | Cible / Récepteur |
| :--- | :--- | :--- |
| **C3b** | Opsonisation (facilite la phagocytose) | Surface microbienne + CR1 des phagocytes |
| **C3a et C5a** | Anaphylatoxines (chimiotactisme & inflammation) | Mastocytes et neutrophiles |
| **C5b-9 (MAC)** | Formation d'un pore lytique membranaire | Paroi/membrane de bactéries Gram- |

## 5. Résumé clé & Question de vérification
**À retenir :** L'immunité innée reconnaît les signatures microbiennes conservées via les PRR et déploie une réponse rapide inflammatoire, antivirale (interférons) et lytique (complément) qui prépare l'immunité adaptative.
**Question :** Quel est le rôle commun vers lequel convergent les trois voies d'activation du complément (classique, alterne et des lectines) ?`,

  'L3 (Licence 3)::Immunologie Cellulaire & Moléculaire::Structure des immunoglobulines et réarrangements V(D)J': `## 1. Définition complète et objectifs pédagogiques
Les **immunoglobulines (anticorps)** sont des glycoprotéines en Y produites par les lymphocytes B et les plasmocytes, capables de reconnaître spécifiquement des milliards d'antigènes différents grâce à une diversité combinatoire générée par la **recombinaison somatique V(D)J**.

## 2. Explication étape par étape
1. **Structure d'une IgG monomérique** : 2 **chaînes lourdes (H)** identiques et 2 **chaînes légères (L, $\\kappa$ ou $\\lambda$)** reliées par des ponts disulfure.
   - **Deux fragments Fab** (portant les domaines variables $V_H$ et $V_L$ et leurs boucles hypervariables **CDR1-3** formant le paratope de liaison à l'épitope).
   - **Un fragment Fc** (domaines constants déterminant l'isotype IgM, IgD, IgG, IgA, IgE et les fonctions effectrices : fixation du complément, liaison aux récepteurs Fc des phagocytes).
2. **Génération de la diversité (recombinaison V(D)J dans la moelle osseuse)** : les recombinases **RAG1/RAG2** assemblent aléatoirement un segment **V**, un segment **D** (chaîne lourde seulement) et un segment **J**, complétés par une **diversité jonctionnelle** (ajout aléatoire de nucléotides par la **TdT**).
3. **Commutation de classe (switch) et hypermutation somatique** : après activation en périphérie grâce à l'enzyme **AID**, l'anticorps garde la même spécificité variable mais change de région constante (ex : IgM $\\rightarrow$ IgG ou IgA) et affine son affinité (*maturation d'affinité*).

## 3. Exemples concrets et généraux
- **Cinétique des isotypes lors d'une infection** : les **IgM** (pentamériques, très efficaces pour activer le complément) apparaissent les premières dès la réponse primaire, suivies par les **IgG** majoritaires et mémoires, tandis que les **IgA** dimériques protègent les muqueuses.
- **Tests diagnostiques sérologiques** : détecter des IgM anti-pathogène indique une infection récente ou en cours ; des IgG isolées témoignent d'une immunité ancienne ou vaccinale.

## 4. Tableau des 5 isotypes d'immunoglobulines humaines

| Isotype | Forme structurale | Fonction majeure |
| :--- | :--- | :--- |
| **IgM** | Pentamère (circulant) / Monomère (BCR) | 1ère ligne humorale, forte activation du complément |
| **IgG** | Monomère | Majoritaire dans le sang, traverse le placenta, opsonisation |
| **IgA** | Dimère sécrétoire | Immunité des muqueuses (salive, intestin, lait) |
| **IgE** | Monomère | Défense antiparasitaire et allergies (mastocytes) |
| **IgD** | Monomère | Récepteur membranaire des lymphocytes B naïfs |

## 5. Résumé clé & Question de vérification
**À retenir :** Un répertoire virtuellement infini d'anticorps est assemblé à partir d'un nombre limité de segments géniques V, D, J par les enzymes RAG1/2, puis optimisé en périphérie par l'enzyme AID.
**Question :** Quelle partie de l'anticorps (Fab ou Fc) change lors de la commutation de classe d'IgM vers IgG, et la spécificité pour l'antigène change-t-elle ?`,

  'L3 (Licence 3)::Immunologie Cellulaire & Moléculaire::Complexe Majeur d’Histocompatibilité (CMH I/II) et présentation antigénique': `## 1. Définition complète et objectifs pédagogiques
Contrairement aux lymphocytes B qui reconnaissent des antigènes natifs solubles, les **lymphocytes T** via leur récepteur **TCR** ne reconnaissent que de courts **peptides linéaires** présentés dans la poche peptidique d'une molécule du **CMH (HLA)**. Cette contrainte définit la **restriction par le CMH**.

## 2. Explication étape par étape
1. **Voie endogène (CMH de classe I $\\rightarrow$ T CD8+)** : les protéines cytoplasmiques (propres ou virales) sont dégradées par le **protéasome** en peptides de 8–10 acides aminés, importés dans le RE par le transporteur **TAP**, chargés sur le CMH I (chaîne $\\alpha$ + $\\beta_2$-microglobuline) et exposés à la membrane de toute cellule nucléée.
2. **Voie exogène (CMH de classe II $\\rightarrow$ T CD4+)** : les protéines captées par phagocytose/endocytose sont découpées dans les **phagolysosomes** acides en peptides de 13–25 acides aminés, puis chargées sur le CMH II (après libération de la chaîne invariante Ii/CLIP par HLA-DM) uniquement sur les CPA professionnelles.
3. **Présentation croisée (*cross-presentation*)** : les cellules dendritiques peuvent rediriger des antigènes exogènes (cellule tumorale ou virus phagocyté) vers leur CMH I pour activer des T CD8+ naïfs.

## 3. Exemples concrets et généraux
- **Échappement viral au CMH I** : certains virus bloquent le transporteur TAP pour réduire l'expression de CMH I à la surface des cellules infectées ; en réponse, les cellules **NK (Natural Killer)** détectent cette absence de CMH I (*missing self*) et tuent la cellule suspecte.
- **Polymorphisme extrême du HLA** : des milliers d'allèles HLA assurent à l'échelle de l'espèce humaine qu'aucun nouveau pathogène ne puisse échapper à la présentation chez tous les individus.

## 4. Tableau comparatif des deux voies d'apprêtement antigénique

| Voie | Source peptidique | Compartiment de clivage | Chargement sur CMH | Lymphocyte T activé |
| :--- | :--- | :--- | :--- | :--- |
| **CMH I** | Cytosol / Noyau (virus, tumeur) | Protéasome (+ TAP) | Réticulum endoplasmique | **T CD8+** |
| **CMH II** | Milieu extracellulaire | Endolysosomes | Vésicules MIIC | **T CD4+** |

## 5. Résumé clé & Question de vérification
**À retenir :** Le protéasome et TAP alimentent le CMH I pour alerter les T CD8+ d'une infection interne, tandis que la voie endolysosomale alimente le CMH II pour alerter les T CD4+ d'un intrus extracellulaire.
**Question :** Que se passe-t-il pour l'activation des lymphocytes T CD8+ chez un patient présentant une mutation inactivatrice du transporteur TAP ?`,

  'L3 (Licence 3)::Immunologie Cellulaire & Moléculaire::Activation des lymphocytes T, coopération T-B et mémoire immunitaire': `## 1. Définition complète et objectifs pédagogiques
L'activation complète d'un **lymphocyte T naïf** par une cellule dendritique mature exige impérativement **trois signaux coordonnés**, évitant ainsi l'auto-immunité. Une fois activés, les lymphocytes T auxiliaires CD4+ ($T_H$) orientent la réponse immunitaire et coopèrent avec les lymphocytes B dans les **centres germinatifs**.

## 2. Explication étape par étape
1. **Règle des 3 signaux d'activation des T naïfs** :
   - **Signal 1 (spécificité)** : interaction TCR/CD3 + CD4/CD8 avec le complexe Peptide–CMH.
   - **Signal 2 (co-stimulation)** : liaison **CD28** (sur le T) à **CD80/CD86 (B7)** sur la cellule dendritique activée. *Signal 1 sans signal 2 $\\rightarrow$ anergie (tolérance).*
   - **Signal 3 (polarisation par cytokines)** : IL-12 oriente vers **$T_H1$** (immunité cellulaire/macrophages), IL-4 vers **$T_H2$** (parasites, IgE), TGF-$\\beta$ + IL-6 vers **$T_H17$**.
2. **Coopération T-B (synapse folliculaire)** : un lymphocyte B qui a internalisé son antigène spécifique le présente sur son CMH II à un $T_{FH}$ (folliculaire) qui exprime **CD40L** et des cytokines, déclenchant prolifération clonale, hypermutation somatique et commutation isotypique.
3. **Mémoire immunitaire** : persistance de clones $T_{CM}/T_{EM}$ et de plasmocytes à longue durée de vie assurant une réponse secondaire beaucoup plus rapide et de haute affinité.

## 3. Exemples concrets et généraux
- **Points de contrôle négatifs (CTLA-4 et PD-1)** : en fin de réponse immunitaire, les T expriment CTLA-4 (qui supplante CD28) et PD-1 pour freiner l'inflammation et éviter les dommages tissulaires.
- **Vaccins conjugués** : couplent un sucre bactérien (non reconnu seul par les T) à une protéine porteuse afin de recruter l'aide des $T_{FH}$ et obtenir des IgG mémoires durables.

## 4. Tableau des sous-populations $T_{CD4}$ auxiliaires

| Sous-population | Cytokine inductrice | Cytokines sécrétées | Cible immunitaire principale |
| :--- | :--- | :--- | :--- |
| **$T_H1$** | IL-12, IFN-$\\gamma$ | IFN-$\\gamma$, IL-2 | Pathogènes intracellulaires (active macrophages & T8) |
| **$T_H2$** | IL-4 | IL-4, IL-5, IL-13 | Helminthes (éosinophiles, IgE, mastocytes) |
| **$T_{\\text{reg}}$** | TGF-$\\beta$ (+ FoxP3) | IL-10, TGF-$\\beta$ | Freinage et tolérance périphérique |

## 5. Résumé clé & Question de vérification
**À retenir :** Sans le signal 2 de co-stimulation fourni par une cellule dendritique alertée par l'immunité innée, un lymphocyte T devient inactif (anergique) plutôt que d'attaquer.
**Question :** Pourquoi les cellules cancéreuses qui surexpriment PD-L1 parviennent-elles à paralyser les lymphocytes T CD8+ infiltrés dans la tumeur ?`,

  'L3 (Licence 3)::Neurobiologie::Canaux ioniques voltage-dépendants et plasticité synaptique (LTP/LTD)': `## 1. Définition complète et objectifs pédagogiques
La **plasticité synaptique** est la capacité des synapses à renforcer (**LTP — potentialisation à long terme**) ou affaiblir (**LTD — dépression à long terme**) durablement leur efficacité en fonction de l'activité neuronale. Elle constitue le substrat cellulaire de l'apprentissage et de la mémoire.

## 2. Explication étape par étape
1. **Canaux voltage-dépendants** : domaine senseur de voltage (segment transmembranaire S4 chargé positivement) couplé à un filtre de sélectivité ionique et une porte d'inactivation rapide.
2. **Mécanisme de la LTP dans l'hippocampe (règle de Hebb : *cells that fire together wire together*)** :
   - Au repos, le glutamate active les récepteurs **AMPA** ($Na^+$ entre), mais le récepteur **NMDA** est bloqué par un ion **$Mg^{2+}$** dans son pore.
   - Lors d'une stimulation à haute fréquence, la forte dépolarisation expulse le bouchon $Mg^{2+}$ du canal NMDA, qui laisse entrer massivement du **$Ca^{2+}$**.
   - Le $Ca^{2+}$ active la kinase **CaMKII**, entraînant l'insertion de **nouveaux récepteurs AMPA** à la membrane post-synaptique et l'élargissement de l'épine dendritique.
3. **LTD** : une stimulation faible et prolongée provoque une entrée modérée de $Ca^{2+}$ qui active des phosphatases (calcineurine) et induit l'**endocytose** de récepteurs AMPA.

## 3. Exemples concrets et généraux
- **Blocage pharmacologique des récepteurs NMDA** : l'administration d'APV (antagoniste NMDA) empêche l'induction de la LTP hippocampique et bloque l'apprentissage spatial sans perturber la transmission synaptique de base via AMPA.
- **LTP tardive (L-LTP)** : implique le facteur de transcription **CREB** et la synthèse de nouvelles protéines pour consolider la mémoire sur plusieurs jours ou années.

## 4. Tableau comparatif des récepteurs glutamatergiques AMPA vs NMDA

| Récepteur | Perméabilité ionique | Condition d'ouverture | Rôle dans la LTP |
| :--- | :--- | :--- | :--- |
| **AMPA** | $Na^+$ (et $K^+$) | Glutamate seul | Dépolarisation rapide de base + expression de la LTP |
| **NMDA** | **$Ca^{2+}$**, $Na^+$, $K^+$ | **Glutamate + Dépolarisation** (détecteur de coïncidence) | Entrée de $Ca^{2+}$ déclenchant la cascade CaMKII |

## 5. Résumé clé & Question de vérification
**À retenir :** Le récepteur NMDA agit comme un détecteur moléculaire de coïncidence (présence de glutamate + dépolarisation suffisante pour expulser $Mg^{2+}$), contrôlant le nombre de récepteurs AMPA actifs à la synapse.
**Question :** Que se passerait-il pour la consolidation de la mémoire à long terme si l'on inhibait la synthèse protéique neuronale juste après un apprentissage ?`,

  'L3 (Licence 3)::Neurobiologie::Neurotransmetteurs excitateurs, inhibiteurs et neuromodulateurs': `## 1. Définition complète et objectifs pédagogiques
Le fonctionnement des circuits cérébraux repose sur l'équilibre dynamique entre des **neurotransmetteurs rapides** excitateurs et inhibiteurs (agissant sur des récepteurs-canaux ionotropes) et des **neuromodulateurs** à action plus lente et diffuse (récepteurs métabotropes couplés aux protéines G, GPCR).

## 2. Explication étape par étape
1. **Excitation rapide (Glutamate)** : principal neurotransmetteur excitateur du système nerveux central ; recyclé entre neurones et **astrocytes** via le cycle glutamate-glutamine pour éviter l'**excitotoxicité**.
2. **Inhibition rapide (GABA et Glycine)** : le **GABA** (synthétisé à partir du glutamate par la GAD) ouvre des canaux $Cl^-$ ($GABA_A$), hyperpolarisant la membrane ou créant un *shunting* inhibiteur ; la glycine prédomine dans la moelle épinière.
3. **Neuromodulateurs (Monoamines et Acétylcholine)** :
   - **Dopamine** (récompense, motivation, contrôle moteur nigro-striatal).
   - **Sérotonine (5-HT)** (humeur, cycle veille-sommeil).
   - **Noradrénaline** (vigilance, attention) et **Acétylcholine** (jonction neuromusculaire, mémoire corticale).
4. **Terminaison du signal** : recapture spécifique (transporteurs DAT, SERT, EAAT), dégradation enzymatique dans la fente (acétylcholinestérase, MAO, COMT) ou diffusion astrocytaire.

## 3. Exemples concrets et généraux
- **Benzodiazépines** : se fixent sur un site modulateur allostérique des récepteurs $GABA_A$, augmentant la fréquence d'ouverture du canal $Cl^-$ en présence de GABA (effet anxiolytique et anticonvulsivant).
- **L-DOPA dans la maladie de Parkinson** : la dopamine ne traverse pas la barrière hémato-encéphalique ; on administre son précurseur la L-DOPA pour restaurer la synthèse dopaminergique dans la substance noire.

## 4. Tableau des grands systèmes de neurotransmission

| Messager | Effet dominant | Type de récepteurs | Fin de signal principale |
| :--- | :--- | :--- | :--- |
| Glutamate | Excitateur rapide | AMPA, NMDA, Kaïnate, mGluR | Recapture astrocytaire (EAAT) |
| GABA | Inhibiteur rapide | $GABA_A$ ($Cl^-$), $GABA_B$ (GPCR) | Recapture GAT |
| Dopamine / 5-HT | Neuromodulateurs lents | GPCR ($D_1\\text{–}D_5$, $5\\text{-}HT$) | Recapture (DAT/SERT) + MAO |
| Acétylcholine | Excitateur / Modulateur | Nicotinique (ionotrope), Muscarinique | Hydrolyse par AChE |

## 5. Résumé clé & Question de vérification
**À retenir :** Glutamate et GABA assurent la transmission point-à-point rapide en milliseconde, tandis que dopamine, sérotonine et noradrénaline modulent l'état global d'éveil, d'humeur et d'apprentissage.
**Question :** Pourquoi les inhibiteurs sélectifs de la recapture de la sérotonine (ISRS) augmentent-ils l'action sérotoninergique dans la fente synaptique ?`,

  'L3 (Licence 3)::Neurobiologie::Transduction sensorielle et intégration corticale': `## 1. Définition complète et objectifs pédagogiques
La **transduction sensorielle** convertit un stimulus physique ou chimique (photon, onde mécanique, molécule odorante, température) en un signal électrique (**potentiel récepteur** puis train de potentiels d'action) décodé dans des aires spécialisées du **cortex cérébral** organisées en cartes topographiques.

## 2. Explication étape par étape
1. **Principe commun de la transduction** : un récepteur sensoriel spécialisé répond à un stimulus adéquat en ouvrant ou fermant des canaux ioniques, modifiant son potentiel de membrane (potentiel générateur gradué selon l'intensité et la durée du stimulus).
2. **Trois exemples clés** :
   - **Mécanoréception (audition & toucher)** : déflexion des stéréocils cochléaires ou étirement de canaux Piezo2 ouvrant mécaniquement des canaux cationiques.
   - **Photoréception (rétine)** : dans l'obscurité, le GMPc maintient les canaux $Na^+/Ca^{2+}$ ouverts ; un photon active la **rhodopsine** $\\rightarrow$ transducine $\\rightarrow$ phosphodiestérase dégradant le GMPc $\\rightarrow$ **hyperpolarisation** du bâtonnet ou du cône.
   - **Chimioréception (olfaction)** : liaison de l'odorant à un GPCR $\\rightarrow$ AMPc $\\rightarrow$ ouverture de canaux $Ca^{2+}/Cl^-$ $\\rightarrow$ dépolarisation.
3. **Codage et intégration corticale** : voies des **lignes étiquetées** vers le thalamus (relais obligatoire sauf olfaction) puis vers le cortex primaire (somatotopie, tonotopie, rétinotopie) et les aires associatives.

## 3. Exemples concrets et généraux
- **Adaptation sensorielle (corpuscule de Pacini vs fuseau neuromusculaire)** : les récepteurs à adaptation rapide signalent surtout le début et la fin d'un contact (vêtement qu'on oublie de sentir), alors que les récepteurs toniques signalent une information continue (douleur, posture).
- **Homoncule somatosensoriel** : la surface corticale allouée aux doigts et aux lèvres est immense comparée à celle du dos, reflétant la densité de récepteurs et la finesse de discrimination tactile.

## 4. Tableau des grands modes de transduction sensorielle

| Modalité | Stimulus | Récepteur moléculaire clé | Sens de variation du potentiel récepteur |
| :--- | :--- | :--- | :--- |
| Audition / Toucher | Mécanique | Canaux mécano-sensibles (Piezo, TMC) | Dépolarisation |
| Vision (cônes/bâtonnets) | Lumière (photons) | Rhodopsine / Opsines (GPCR) | **Hyperpolarisation** (fermeture canaux GMPc) |
| Olfaction | Molécules volatiles | Récepteurs olfactifs (GPCR + AMPc) | Dépolarisation |

## 5. Résumé clé & Question de vérification
**À retenir :** Le cerveau n'accède jamais directement aux objets extérieurs, mais interprète la voie nerveuse activée (qualité) et la fréquence des potentiels d'action (intensité) projetées sur des cartes corticales ordonnées.
**Question :** Quelle particularité originale distingue la photoréception des bâtonnets rétiniens de la plupart des autres récepteurs sensoriels face à un stimulus ?`,

  'L3 (Licence 3)::Biologie du Développement::Fécondation, segmentation et gastrulation chez les modèles animaux': `## 1. Définition complète et objectifs pédagogiques
Le développement embryonnaire transforme une cellule unique totipotente (le **zygote**) en un organisme pluricellulaire organisé en tissus et organes grâce à trois grandes étapes précoces conservées : **fécondation**, **segmentation** et **gastrulation**.

## 2. Explication étape par étape
1. **Fécondation et blocage de la polyspermie** : réaction acrosomique, fusion des membranes spermatozoïde-ovocyte, vague de **$Ca^{2+}$** déclenchant la réaction corticale (blocage lent de la polyspermie) et reprise du cycle cellulaire (fusion des pronuclei).
2. **Segmentation** : divisions mitotiques rapides sans croissance cellulaire globale (alternance $S$ et $M$), découpant le zygote en **blastomères** jusqu'au stade **blastula** (ou blastocyste chez les mammifères : masse cellulaire interne pluripotente + trophectoderme).
3. **Gastrulation (mouvements morphogénétiques)** : invagination, involution et épibolie réorganisant la blastula en trois **feuillets embryonnaires** fondamentaux :
   - **Ectoderme** (épiderme, système nerveux via neurulation).
   - **Mésoderme** (chorde, somites/muscles, squelette, cœur, reins).
   - **Endoderme** (épithélium du tube digestif et poumons).

## 3. Exemples concrets et généraux
- **Rôle de la quantité de vitellus (réserves)** : un œuf pauvre en vitellus (oursin, mammifère) subit une segmentation *holoblastique* (totale) ; un œuf très riche en vitellus (oiseau) subit une segmentation *méroblastique* (partielle au pôle animal).
- **Organisateur de Spemann-Mangold** : la lèvre dorsale du blastopore chez l'amphibien induit un deuxième axe nerveux complet lorsqu'elle est greffée sur la face ventrale d'un autre embryon.

## 4. Tableau du devenir des 3 feuillets embryonnaires

| Feuillet embryonnaire | Position finale | Principaux dérivés adultes |
| :--- | :--- | :--- |
| **Ectoderme** | Externe | Épiderme, cerveau, moelle épinière, crêtes neurales |
| **Mésoderme** | Intermédiaire | Muscles, os, derme, cœur, vaisseaux, sang, reins |
| **Endoderme** | Interne | Épithélium digestif, foie, pancréas, voies respiratoires |

## 5. Résumé clé & Question de vérification
**À retenir :** La gastrulation est le moment critique où les cellules migrent pour établir le plan à 3 feuillets (ectoderme, mésoderme, endoderme) et les axes de symétrie du futur animal.
**Question :** Quel feuillet embryonnaire donne naissance simultanément à l'épiderme de la peau et au système nerveux central ?`,

  'L3 (Licence 3)::Biologie du Développement::Morphogènes, gènes homéotiques (Hox) et polarité embryonnaire': `## 1. Définition complète et objectifs pédagogiques
Comment des cellules portant exactement le même ADN savent-elles quelle structure former selon leur position dans l'embryon ? Elles lisent l'information de position fournie par des **gradients de morphogènes**, qui activent en cascade des gènes de segmentation puis les **gènes homéotiques (Hox)** dictant l'identité de chaque région le long de l'axe antéro-postérieur.

## 2. Explication étape par étape
1. **Modèle du drapeau français (Wolpert)** : un **morphogène** est une molécule diffusible (ex : protéine Bicoïd chez la drosophile, Shh ou BMP chez les vertébrés) qui active différents gènes cibles selon des seuils de concentration décroissants à partir de sa source.
2. **Hiérarchie génétique antéro-postérieure (modèle drosophile)** : gènes à effet maternel (ex : *bicoid*, *nanos*) $\\rightarrow$ gènes *gap* (domaines larges) $\\rightarrow$ gènes *pair-rule* (7 bandes) $\\rightarrow$ gènes de polarité segmentaire (14 segments).
3. **Gènes homéotiques (Hox)** : codent des facteurs de transcription à **homéodomaine** (60 acides aminés liant l'ADN). Ils obéissent à la **colinéarité spatiale et temporelle** : l'ordre des gènes sur le chromosome reflète exactement l'ordre de leur domaine d'expression de la tête vers la queue.

## 3. Exemples concrets et généraux
- **Mutation homéotique *Antennapedia* chez la drosophile** : l'expression ectopique d'un gène Hox thoracique dans la tête transforme les antennes en pattes complètes.
- **Gradient de *Sonic Hedgehog* (Shh) dans le tube neural** : sécrété par la chorde et la plaque du plancher, Shh spécifie à forte concentration les motoneurones ventraux et à plus faible dose différents interneurones.

## 4. Tableau récapitulatif des concepts de morphogenèse

| Concept | Mécanisme moléculaire | Exemple célèbre |
| :--- | :--- | :--- |
| Morphogène | Diffusion créant un gradient de concentration | Bicoïd (antérieur), Shh (ventral), BMP4 |
| Gènes Hox | Facteurs de transcription à homéoboîte | 4 complexes Hox A/B/C/D chez les mammifères |
| Colinéarité | Ordre $3' \\rightarrow 5'$ sur le chromosome $=$ Antéro $\\rightarrow$ Postérieur | Activation séquentielle des vertèbres |

## 5. Résumé clé & Question de vérification
**À retenir :** Les morphogènes donnent à chaque cellule son adresse géométrique, et les gènes Hox conservent cette mémoire positionnelle dans tout le règne animal pour bâtir les organes au bon endroit.
**Question :** Que signifie la « colinéarité spatiale » des gènes Hox chez les animaux ?`,

  'L3 (Licence 3)::Biologie du Développement::Cellules souches, différenciation et apoptose développementale': `## 1. Définition complète et objectifs pédagogiques
La construction d'un organisme exige un équilibre subtil entre prolifération de **cellules souches** (capables d'auto-renouvellement et de différenciation), spécialisation progressive (**détermination** puis **différenciation terminale**) et élimination programmée de cellules surnuméraires ou obsolètes par **apoptose**.

## 2. Explication étape par étape
1. **Hiérarchie des puissances cellulaires** :
   - **Totipotentes** : zygote et premiers blastomères (donnent un organisme entier + annexes placentaires).
   - **Pluripotentes** : cellules souches embryonnaires (ESC) et iPS (donnent tous les tissus des 3 feuillets).
   - **Multipotentes** : cellules souches adultes dans une niche (ex : cellules souches hématopoïétiques donnant toutes les lignées sanguines).
2. **Différenciation cellulaire** : repose sur l'expression différentielle du génome orchestrée par des facteurs de transcription maîtres (ex : *MyoD* pour le muscle) et verrouillée épigénétiquement.
3. **Apoptose (mort cellulaire programmée)** : déclenchée par voie extrinsèque (récepteurs de mort Fas/TNF) ou intrinsèque mitochondriale (relargage du **cytochrome c**, apoptosome, activation des **caspases** exécutrices 3/7). La cellule se condense proprement en corps apoptotiques phagocytés sans aucune inflammation.

## 3. Exemples concrets et généraux
- **Formation des doigts chez les vertébrés** : l'embryon possède d'abord des palettes pleines ; l'apoptose élimine sélectivement les cellules interdigitales pour séparer les doigts (inhibition par BMP, protection par gremlin chez le canard palmé).
- **Élimination des neurones surnuméraires** : environ 50 % des motoneurones produits initialement meurent par apoptose faute d'avoir capté suffisamment de facteur trophique (NGF/BDNF) auprès de leur cible musculaire.

## 4. Tableau comparatif Apoptose vs Nécrose

| Critère | Apoptose | Nécrose |
| :--- | :--- | :--- |
| Nature du processus | **Programmée, active (ATP-dépendante)** | Accidentelle, passive (traumatisme, ischémie) |
| Intégrité membranaire | Maintenue jusqu'à phagocytose | Rupture membranaire rapide |
| Réaction inflammatoire | **Aucune** | **Forte inflammation locale** |

## 5. Résumé clé & Question de vérification
**À retenir :** Le développement sculpte les organes autant par création de nouvelles cellules spécialisées à partir de cellules souches que par sculpture précise par apoptose silencieuse.
**Question :** Quelle molécule libérée par la mitochondrie dans le cytosol déclenche la voie intrinsèque de l'apoptose ?`,
};
