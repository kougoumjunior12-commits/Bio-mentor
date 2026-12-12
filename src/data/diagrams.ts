import {
  getCategoryForNiveau,
  type GradeCategoryId,
} from './curriculum';
import {
  normalizeTextForDiagramMatch,
  type BiologyDiagramSpec,
} from '../utils/diagrams';

export const BUILTIN_DIAGRAMS: BiologyDiagramSpec[] = [
  {
    id: 'diag-ecosysteme-flux',
    title: 'Flux d’énergie et cycle de la matière dans un écosystème',
    subtitle: 'Producteurs primaires, consommateurs, décomposeurs et dissipation thermique',
    categoryId: 'lycee',
    layout: 'cycle',
    topicKeywords: [
      'ecosysteme',
      'flux de matiere',
      'edaphique',
      'equilibres naturels',
      'biodiversite',
      'carbone',
      'azote',
      'biogeochimique',
    ],
    nodes: [
      {
        id: 'soleil',
        label: 'Énergie solaire',
        sublabel: 'Rayonnement capté',
        description:
          'Source d’énergie externe entrant dans la biosphère et captée par les organismes chlorophylliens (~1 à 2 % fixés).',
        color: 'amber',
      },
      {
        id: 'producteurs',
        label: 'Producteurs primaires',
        sublabel: 'Végétaux & phytoplancton',
        description:
          'Synthétisent la matière organique à partir de CO2, d’eau et de sels minéraux grâce à la photosynthèse.',
        color: 'emerald',
      },
      {
        id: 'consommateurs',
        label: 'Consommateurs (C1 → C2)',
        sublabel: 'Herbivores & carnivores',
        description:
          'Transfèrent environ 10 % de l’énergie d’un niveau trophique au suivant ; 90 % sont perdus par respiration et chaleur.',
        color: 'rose',
      },
      {
        id: 'decomposeurs',
        label: 'Décomposeurs',
        sublabel: 'Bactéries & champignons',
        description:
          'Minéralisent les cadavres et déchets organiques en sels minéraux (NO3-, PO4³-) et CO2 réutilisables.',
        color: 'violet',
      },
      {
        id: 'sol',
        label: 'Réservoir minéral (sol & eau)',
        sublabel: 'Cycle fermé de matière',
        description:
          'Les éléments chimiques (C, N, P, eau) retournent vers les racines des plantes, fermant le cycle de la matière.',
        color: 'sky',
      },
    ],
    connections: [
      { fromId: 'soleil', toId: 'producteurs', label: 'Photosynthèse' },
      { fromId: 'producteurs', toId: 'consommateurs', label: '~10% biomasse' },
      { fromId: 'consommateurs', toId: 'decomposeurs', label: 'Matière morte' },
      { fromId: 'decomposeurs', toId: 'sol', label: 'Minéralisation' },
      { fromId: 'sol', toId: 'producteurs', label: 'Absorption racinaire' },
    ],
    legend: [
      { color: 'amber', label: 'Entrée énergétique solaire' },
      { color: 'emerald', label: 'Production primaire végétale' },
      { color: 'rose', label: 'Transferts trophiques & pertes' },
      { color: 'violet', label: 'Recyclage microbien' },
      { color: 'sky', label: 'Réservoir minéral & hydrique' },
    ],
    takeaway:
      'La matière décrit un cycle fermé grâce aux décomposeurs, alors que l’énergie circule en flux ouvert et diminue d’environ 90 % à chaque maillon.',
  },
  {
    id: 'diag-fleur-fecondation',
    title: 'Reproduction sexuée des angiospermes et double fécondation',
    subtitle: 'Du grain de pollen à la formation de la graine et du fruit',
    categoryId: 'lycee',
    layout: 'pathway',
    topicKeywords: [
      'angiosperme',
      'pollinisation',
      'fecondation',
      'graine',
      'asexuee',
      'vegetative',
      'botanique',
    ],
    nodes: [
      {
        id: 'etamine',
        label: 'Anthère (organe mâle)',
        sublabel: 'Grains de pollen (n)',
        description:
          'Produit par méiose les grains de pollen haploïdes contenant la cellule végétative et la cellule reproductrice.',
        color: 'amber',
      },
      {
        id: 'stigmate',
        label: 'Pollinisation sur stigmate',
        sublabel: 'Germination du tube pollinique',
        description:
          'Le grain de pollen déposé par le vent ou les insectes développe un tube pollinique guidé jusqu’à l’ovule.',
        color: 'emerald',
      },
      {
        id: 'ovule',
        label: 'Sac embryonnaire (ovule)',
        sublabel: 'Oosphère + noyaux centraux',
        description:
          'Logé dans l’ovaire du pistil, il renferme l’oosphère (n) et la cellule centrale binucléée (n+n).',
        color: 'sky',
      },
      {
        id: 'double',
        label: 'Double fécondation',
        sublabel: 'Zygote (2n) + Albumen (3n)',
        description:
          'Un anthérozoïde féconde l’oosphère (embryon 2n) et l’autre féconde la cellule centrale (albumen 3n nutritif).',
        color: 'violet',
      },
      {
        id: 'graine',
        label: 'Graine & Fruit protecteur',
        sublabel: 'Dissémination & germination',
        description:
          'L’ovule fécondé forme la graine (embryon + réserves) tandis que la paroi de l’ovaire se transforme en fruit.',
        color: 'rose',
      },
    ],
    connections: [
      { fromId: 'etamine', toId: 'stigmate', label: 'Transport' },
      { fromId: 'stigmate', toId: 'ovule', label: '2 anthérozoïdes' },
      { fromId: 'ovule', toId: 'double', label: 'Syngamie' },
      { fromId: 'double', toId: 'graine', label: 'Maturation' },
    ],
    legend: [
      { color: 'amber', label: 'Gamétophyte mâle (pollen)' },
      { color: 'emerald', label: 'Croissance du tube pollinique' },
      { color: 'sky', label: 'Organe femelle (pistil/ovule)' },
      { color: 'violet', label: 'Fusion génétique (2n et 3n)' },
      { color: 'rose', label: 'Graine finale & dissémination' },
    ],
    takeaway:
      'La double fécondation des plantes à fleurs produit simultanément l’embryon diploïde (2n) et l’albumen triploïde (3n) qui le nourrit.',
  },
  {
    id: 'diag-cellule-comparee',
    title: 'Organisation comparée : cellule procaryote vs cellule eucaryote',
    subtitle: 'Compartimentation membranaire, matériel génétique et organites',
    categoryId: 'lycee',
    layout: 'comparison',
    topicKeywords: [
      'cellule',
      'microscopie',
      'tissus',
      'procaryote',
      'eucaryote',
      'organisation',
      'vivant',
      'nutrition',
      'regne',
    ],
    nodes: [
      {
        id: 'proc-adn',
        label: 'Nucléoïde libre',
        sublabel: 'ADN circulaire sans membrane',
        description:
          'Chez les bactéries (1 à 5 µm), le chromosome circulaire baigne directement dans le cytoplasme sans noyau délimité.',
        color: 'violet',
        group: 'left',
      },
      {
        id: 'proc-paroi',
        label: 'Paroi à peptidoglycane',
        sublabel: 'Ribosomes 70S uniquement',
        description:
          'Enveloppe rigide protectrice ; aucun organite membranaire interne (pas de mitochondries ni de réticulum).',
        color: 'amber',
        group: 'left',
      },
      {
        id: 'proc-division',
        label: 'Scissiparité rapide',
        sublabel: 'Réplication + séparation directe',
        description:
          'Division cellulaire simple sans fuseau mitotique, permettant un temps de génération très court.',
        color: 'sky',
        group: 'left',
      },
      {
        id: 'euc-noyau',
        label: 'Noyau véritable (enveloppe)',
        sublabel: 'Chromosomes linéaires + histones',
        description:
          'Cellule de 10 à 100 µm isolant la transcription dans le noyau avant l’export des ARNm matures vers le cytosol.',
        color: 'violet',
        group: 'right',
      },
      {
        id: 'euc-organites',
        label: 'Organites spécialisés',
        sublabel: 'Mitochondries, RE, Golgi, chloroplastes',
        description:
          'Compartimentation fine des réactions biochimiques et ribosomes 80S assurant une production énergétique élevée.',
        color: 'emerald',
        group: 'right',
      },
      {
        id: 'euc-mitose',
        label: 'Mitose & Méiose',
        sublabel: 'Fuseau de microtubules + cytosquelette',
        description:
          'Partage précis des chromatides sœurs grâce au cytosquelette dynamique d’actine et de tubuline.',
        color: 'rose',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'proc-adn', toId: 'euc-noyau', label: 'Complexification' },
      { fromId: 'proc-paroi', toId: 'euc-organites', label: 'Endosymbiose' },
    ],
    legend: [
      { color: 'violet', label: 'Organisation de l’ADN' },
      { color: 'amber', label: 'Enveloppes & métabolisme basal' },
      { color: 'emerald', label: 'Organites & bioénergétique' },
      { color: 'sky', label: 'Division procaryote' },
      { color: 'rose', label: 'Division mitotique & cytosquelette' },
    ],
    takeaway:
      'Toutes les cellules partagent membrane plasmique, ADN et ribosomes, mais seuls les eucaryotes possèdent un noyau et des organites membranaires.',
  },
  {
    id: 'diag-neurone-synapse',
    title: 'Potentiel d’action axonal et transmission synaptique chimique',
    subtitle: 'Canaux Na+/K+ voltage-dépendants, entrée de Ca2+ et libération des vésicules',
    categoryId: 'lycee',
    layout: 'pathway',
    topicKeywords: [
      'nerf',
      'potentiel',
      'synaptique',
      'synapse',
      'neurobiologie',
      'neurotransmetteur',
      'canaux ioniques',
      'sensorielle',
      'ltp',
    ],
    nodes: [
      {
        id: 'repos',
        label: 'Potentiel de repos (-70 mV)',
        sublabel: 'Pompe Na+/K+ ATPase active',
        description:
          'Maintient une polarisation négative intracellulaire (3 Na+ expulsés contre 2 K+ importés par ATP hydrolysé).',
        color: 'sky',
      },
      {
        id: 'depol',
        label: 'Dépolarisation (+30 mV)',
        sublabel: 'Seuil -55 mV · Ouverture canaux Na+',
        description:
          'Une stimulation dépassant le seuil ouvre massivement les canaux Na+ voltage-dépendants, déclenchant un potentiel tout-ou-rien.',
        color: 'rose',
      },
      {
        id: 'repol',
        label: 'Repolarisation (sortie K+)',
        sublabel: 'Inactivation Na+ · Période réfractaire',
        description:
          'L’ouverture retardée des canaux K+ restaure -70 mV et garantit une propagation unidirectionnelle le long de l’axone.',
        color: 'emerald',
      },
      {
        id: 'ca2',
        label: 'Bouton présynaptique (Ca2+)',
        sublabel: 'Exocytose vésiculaire SNARE',
        description:
          'L’arrivée du potentiel d’action ouvre les canaux Ca2+ voltage-dépendants, déclenchant la libération du neurotransmetteur.',
        color: 'amber',
      },
      {
        id: 'postsyn',
        label: 'Récepteur postsynaptique',
        sublabel: 'PPSE (Na+) ou PPSI (Cl-)',
        description:
          'La fixation du ligand ouvre des canaux chimio-dépendants générant un signal excitateur ou inhibiteur intégré par le neurone.',
        color: 'violet',
      },
    ],
    connections: [
      { fromId: 'repos', toId: 'depol', label: 'Stimulus ≥ seuil' },
      { fromId: 'depol', toId: 'repol', label: 'Propagation axonale' },
      { fromId: 'repol', toId: 'ca2', label: 'Arrivée terminaison' },
      { fromId: 'ca2', toId: 'postsyn', label: 'Fente synaptique' },
    ],
    legend: [
      { color: 'sky', label: 'État polarisé de repos' },
      { color: 'rose', label: 'Influx rapide de Na+ (signal)' },
      { color: 'emerald', label: 'Sortie de K+ & retour au repos' },
      { color: 'amber', label: 'Couplage Ca2+ / exocytose' },
      { color: 'violet', label: 'Intégration postsynaptique' },
    ],
    takeaway:
      'Le message nerveux est codé en fréquence le long de l’axone (électrique) puis converti en concentration de neurotransmetteur dans la synapse (chimique).',
  },
  {
    id: 'diag-glycemie-homeostasie',
    title: 'Boucle hormonale de régulation de la glycémie (Insuline / Glucagon)',
    subtitle: 'Capteurs pancréatiques, stockage hépatique et rétrocontrôle négatif',
    categoryId: 'lycee',
    layout: 'comparison',
    topicKeywords: [
      'glycemie',
      'insuline',
      'glucagon',
      'hormonale',
      'homeostasie',
      'renale',
      'pression arterielle',
      'cardiovasculaire',
      'respiratoires',
    ],
    nodes: [
      {
        id: 'hyper-stim',
        label: 'Hyperglycémie (> 1,1 g/L)',
        sublabel: 'Repas riche en glucides',
        description:
          'Détectée directement par les cellules bêta des îlots de Langerhans du pancréas endocrine.',
        color: 'rose',
        group: 'left',
      },
      {
        id: 'insuline',
        label: 'Sécrétion d’INSULINE',
        sublabel: 'Cellules β · Hormone hypoglycémiante',
        description:
          'Circule dans le sang et se fixe sur ses récepteurs membranaires des hépatocytes, myocytes et adipocytes.',
        color: 'sky',
        group: 'left',
      },
      {
        id: 'glycogenogenese',
        label: 'Captage GLUT4 & Glycogénogenèse',
        sublabel: 'Stockage glucose → glycogène',
        description:
          'Stimule l’entrée de glucose dans les tissus et sa polymérisation en glycogène, ramenant la glycémie vers 0,9 g/L.',
        color: 'emerald',
        group: 'left',
      },
      {
        id: 'hypo-stim',
        label: 'Hypoglycémie (< 0,8 g/L)',
        sublabel: 'Jeûne ou effort prolongé',
        description:
          'Détectée par les cellules alpha des îlots de Langerhans, activant le signal d’urgence énergétique.',
        color: 'amber',
        group: 'right',
      },
      {
        id: 'glucagon',
        label: 'Sécrétion de GLUCAGON',
        sublabel: 'Cellules α · Hormone hyperglycémiante',
        description:
          'Cible prioritairement le foie (hépatocytes) pour libérer rapidement du glucose dans la circulation sanguine.',
        color: 'violet',
        group: 'right',
      },
      {
        id: 'glycogenolyse',
        label: 'Glycogénolyse & Néoglucogenèse',
        sublabel: 'Glycogène → glucose libéré',
        description:
          'Hydrolyse le glycogène hépatique et restaure l’homéostasie glucidique indispensable au cerveau.',
        color: 'emerald',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'glycogenogenese', toId: 'glycogenolyse', label: 'Équilibre ~1 g/L', style: 'dashed' },
    ],
    legend: [
      { color: 'rose', label: 'Excès de glucose (post-prandial)' },
      { color: 'sky', label: 'Voie de l’insuline (cellules β)' },
      { color: 'amber', label: 'Déficit de glucose (jeûne)' },
      { color: 'violet', label: 'Voie du glucagon (cellules α)' },
      { color: 'emerald', label: 'Effecteur hépatique & retour norme' },
    ],
    takeaway:
      'L’insuline (hypoglycémiante) et le glucagon (hyperglycémiant) forment un système antagoniste à rétrocontrôle négatif centré sur le pancréas et le foie.',
  },
  {
    id: 'diag-photosynthese-chloroplaste',
    title: 'Photosynthèse dans le chloroplaste : Phase photochimique & Cycle de Calvin',
    subtitle: 'Thylakoïdes (ATP + NADPH + O2) couplés au stroma (fixation du CO2 par Rubisco)',
    categoryId: 'lycee',
    layout: 'structure',
    topicKeywords: [
      'photosynthese',
      'chlorophylliens',
      'chloroplaste',
      'glucides',
      'absorption',
      'sels mineraux',
      'calvin',
      'photochimique',
      'pigments',
    ],
    nodes: [
      {
        id: 'env-ext',
        label: 'Double enveloppe chloroplastique',
        sublabel: 'Entrée de H2O, CO2 et photons',
        description:
          'Délimite l’organite chlorophyllien des cellules végétales et régule les échanges de trioses-phosphates avec le cytosol.',
        color: 'emerald',
        group: 'outer',
      },
      {
        id: 'thylakoide',
        label: 'Membranes des thylakoïdes',
        sublabel: 'Photosystèmes II & I + photolyse H2O',
        description:
          'Captent la lumière (chlorophylles a/b), oxydent l’eau en O2 libéré et génèrent un gradient de protons H+.',
        color: 'amber',
        group: 'inner',
      },
      {
        id: 'atp-nadph',
        label: 'Production d’ATP et NADPH,H+',
        sublabel: 'ATP synthase thylakoïdienne',
        description:
          'L’énergie lumineuse est convertie en pouvoir réducteur (NADPH) et en ATP directement utilisables dans le stroma.',
        color: 'rose',
        group: 'callout',
      },
      {
        id: 'stroma-calvin',
        label: 'Cycle de Calvin dans le stroma',
        sublabel: 'Fixation du CO2 par la Rubisco',
        description:
          'Incorpore le carbone minéral (CO2) sur le RuBP (C5) et consomme ATP + NADPH pour synthétiser des glucides.',
        color: 'sky',
        group: 'middle',
      },
      {
        id: 'glucose-amidon',
        label: 'Trioses-P → Glucose & Amidon',
        sublabel: 'Bilan : 6 CO2 + 6 H2O → C6H12O6 + 6 O2',
        description:
          'Exporte le saccharose vers toute la plante ou stocke l’amidon dans le chloroplaste.',
        color: 'violet',
        group: 'callout',
      },
    ],
    connections: [
      { fromId: 'thylakoide', toId: 'atp-nadph', label: 'H+ & électrons' },
      { fromId: 'atp-nadph', toId: 'stroma-calvin', label: 'ATP + NADPH' },
      { fromId: 'stroma-calvin', toId: 'glucose-amidon', label: 'Réduction C' },
    ],
    legend: [
      { color: 'emerald', label: 'Enveloppe & entrées minérales' },
      { color: 'amber', label: 'Phase photochimique (thylakoïdes)' },
      { color: 'rose', label: 'Coupleurs énergétiques ATP / NADPH' },
      { color: 'sky', label: 'Stroma & cycle de Calvin (Rubisco)' },
      { color: 'violet', label: 'Glucides organiques produits' },
    ],
    takeaway:
      'La phase claire sur les thylakoïdes fournit l’ATP, le NADPH et libère le dioxygène (O2), permettant au cycle de Calvin dans le stroma de réduire le CO2 en sucres.',
  },
  {
    id: 'diag-respiration-mitochondrie',
    title: 'Respiration cellulaire : Glycolyse, Cycle de Krebs et Chaîne respiratoire',
    subtitle: 'Du glucose cytosolique à la phosphorylation oxydative (36–38 ATP)',
    categoryId: 'lycee',
    layout: 'pathway',
    topicKeywords: [
      'glycolyse',
      'respiration',
      'fermentation',
      'atp',
      'krebs',
      'mitochondrie',
      'chaine respiratoire',
      'bioenergetique',
      'musculaire',
      'myosine',
    ],
    nodes: [
      {
        id: 'glycolyse',
        label: '1. Glycolyse (Cytosol)',
        sublabel: 'Glucose (C6) → 2 Pyruvates (C3)',
        description:
          'Voie anaérobie produisant net 2 ATP et 2 NADH,H+ par molécule de glucose ; en absence d’O2, elle dérive vers la fermentation (2 ATP).',
        color: 'sky',
      },
      {
        id: 'acetyl-coa',
        label: '2. Décarboxylation (Matrice)',
        sublabel: 'Pyruvate → Acétyl-CoA + CO2',
        description:
          'Le pyruvate entre dans la matrice mitochondriale et est oxydé par la pyruvate déshydrogénase en Acétyl-CoA (C2) + NADH.',
        color: 'emerald',
      },
      {
        id: 'krebs',
        label: '3. Cycle de Krebs (Matrice)',
        sublabel: '2 CO2 + 3 NADH + 1 FADH2 + 1 GTP',
        description:
          'Oxyde complètement chaque Acétyl-CoA en dégageant du CO2 et en chargeant les transporteurs d’électrons NADH et FADH2.',
        color: 'violet',
      },
      {
        id: 'crête',
        label: '4. Chaîne respiratoire (Crêtes)',
        sublabel: 'Complexes I–IV · O2 accepteur final',
        description:
          'Les électrons circulent jusqu’à l’O2 (formant H2O), pompant des protons H+ dans l’espace intermembranaire.',
        color: 'rose',
      },
      {
        id: 'atp-synthase',
        label: '5. ATP Synthase (F0F1)',
        sublabel: 'Gradient H+ → 32 à 34 ATP',
        description:
          'Le flux de protons entraîne la rotation catalytique de l’ATP synthase, portant le bilan total aérobie à 36–38 ATP/glucose.',
        color: 'amber',
      },
    ],
    connections: [
      { fromId: 'glycolyse', toId: 'acetyl-coa', label: 'Import matriciel' },
      { fromId: 'acetyl-coa', toId: 'krebs', label: 'Entrée citrate' },
      { fromId: 'krebs', toId: 'crête', label: 'NADH + FADH2' },
      { fromId: 'crête', toId: 'atp-synthase', label: 'Force proton-motrice' },
    ],
    legend: [
      { color: 'sky', label: 'Phase cytosolique (anaérobie)' },
      { color: 'emerald', label: 'Transition matricielle' },
      { color: 'violet', label: 'Cycle oxydatif de Krebs' },
      { color: 'rose', label: 'Transfert d’électrons & O2' },
      { color: 'amber', label: 'Synthèse massive d’ATP' },
    ],
    takeaway:
      'Sans O2 (fermentation), seul le bilan cytosolique de 2 ATP est récupéré ; avec l’O2 dans la mitochondrie, le rendement monte à 36–38 ATP par glucose.',
  },
  {
    id: 'diag-adn-replication-expression',
    title: 'Dogme central : Réplication, Transcription et Traduction',
    subtitle: 'Conservation semi-conservative de l’ADN et synthèse protéique dirigée',
    categoryId: 'lycee',
    layout: 'pathway',
    topicKeywords: [
      'adn',
      'arn',
      'replication',
      'transcription',
      'traduction',
      'code genetique',
      'nucleotides',
      'operons',
      'reparation',
      'mutagenese',
    ],
    nodes: [
      {
        id: 'adn-double',
        label: 'ADN double brin (5’↔3’)',
        sublabel: 'Appariement A=T et G≡C',
        description:
          'Macromolécule bicaténaire antiparallèle stockant l’information héréditaire sous forme de séquences de désoxyribonucléotides.',
        color: 'violet',
      },
      {
        id: 'replic',
        label: 'Réplication semi-conservative',
        sublabel: 'Hélicase + Primase + ADN pol (5’→3’)',
        description:
          'Avant chaque mitose (phase S), chaque brin sert de matrice pour synthétiser un brin continu et un brin discontinu (Okazaki).',
        color: 'sky',
      },
      {
        id: 'transcr',
        label: 'Transcription (Noyau)',
        sublabel: 'ARN polymérase II → pré-ARNm',
        description:
          'Copie le brin matrice en ARN messager simple brin (U remplace T), suivi chez les eucaryotes par coiffe, queue poly(A) et épissage.',
        color: 'emerald',
      },
      {
        id: 'traduc',
        label: 'Traduction (Ribosome)',
        sublabel: 'Codons ARNm + Anticodons ARNt',
        description:
          'Le ribosome lit l’ARNm de 5’ vers 3’ à partir de AUG (Méthionine) jusqu’au codon stop (UAA, UAG, UGA).',
        color: 'amber',
      },
      {
        id: 'prot',
        label: 'Protéine repliée active',
        sublabel: 'Enzyme, récepteur ou structure',
        description:
          'La chaîne polypeptidique adopte sa conformation 3D fonctionnelle dans le cytosol ou le réticulum endoplasmique.',
        color: 'rose',
      },
    ],
    connections: [
      { fromId: 'adn-double', toId: 'replic', label: 'Phase S (copie)' },
      { fromId: 'adn-double', toId: 'transcr', label: 'Promoteur activé' },
      { fromId: 'transcr', toId: 'traduc', label: 'ARNm mature' },
      { fromId: 'traduc', toId: 'prot', label: 'Liaisons peptidiques' },
    ],
    legend: [
      { color: 'violet', label: 'ADN génomique matrice' },
      { color: 'sky', label: 'Duplication identique (réplication)' },
      { color: 'emerald', label: 'Synthèse et maturation d’ARNm' },
      { color: 'amber', label: 'Décodage ribosomal (ARNt)' },
      { color: 'rose', label: 'Protéine fonctionnelle' },
    ],
    takeaway:
      'Toutes les polymérases (ADN et ARN) synthétisent dans le sens 5’ → 3’ par complémentarité stricte des bases azotées.',
  },
  {
    id: 'diag-mitose-meiose',
    title: 'Mitose vs Méiose : Maintien diploïde vs Brassage haploïde',
    subtitle: 'Comparaison du comportement des chromosomes et des brassages génétiques',
    categoryId: 'licence',
    layout: 'comparison',
    topicKeywords: [
      'mendel',
      'meiose',
      'mitose',
      'cycle cellulaire',
      'brassage',
      'recombinaison',
      'heredite',
      'liaison genetique',
      'hardy-weinberg',
      'arbres genealogiques',
    ],
    nodes: [
      {
        id: 'mit-init',
        label: 'Cellule mère 2n (après phase S)',
        sublabel: '1 seule division équationnelle',
        description:
          'Les chromosomes dupliqués s’alignent individuellement sur la plaque équatoriale en métaphase sans appariement d’homologues.',
        color: 'sky',
        group: 'left',
      },
      {
        id: 'mit-anaph',
        label: 'Séparation des chromatides sœurs',
        sublabel: 'Anaphase mitotique',
        description:
          'Chaque pôle reçoit un lot complet de chromosomes simples identiques.',
        color: 'emerald',
        group: 'left',
      },
      {
        id: 'mit-fin',
        label: '2 cellules filles clones (2n)',
        sublabel: 'Croissance & renouvellement tissulaire',
        description:
          'Conservation stricte du caryotype et du patrimoine génétique de la cellule de départ.',
        color: 'slate',
        group: 'left',
      },
      {
        id: 'mei-p1',
        label: 'Prophase I : Crossing-over',
        sublabel: 'Brassage intrachromosomique',
        description:
          'Les chromosomes homologues s’apparient en bivalents et échangent des segments d’ADN au niveau des chiasmas.',
        color: 'violet',
        group: 'right',
      },
      {
        id: 'mei-a1',
        label: 'Anaphase I : Séparation homologues',
        sublabel: 'Brassage interchromosomique (2ⁿ)',
        description:
          'Ségrégation aléatoire des homologues maternels et paternels réduisant la ploïdie de 2n à n.',
        color: 'amber',
        group: 'right',
      },
      {
        id: 'mei-fin',
        label: '4 gamètes uniques haploïdes (n)',
        sublabel: '2 divisions successives (Méiose I & II)',
        description:
          'Assure la diversité génétique infinie des gamètes avant la restauration du nombre 2n à la fécondation.',
        color: 'rose',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'mit-init', toId: 'mei-p1', label: 'Même phase S préalable', style: 'dashed' },
    ],
    legend: [
      { color: 'sky', label: 'Division somatique (mitose)' },
      { color: 'emerald', label: 'Ségrégation équationnelle' },
      { color: 'violet', label: 'Recombinaison homologue (Prophase I)' },
      { color: 'amber', label: 'Réduction chromosomique (Méiose I)' },
      { color: 'rose', label: 'Gamètes haploïdes diversifiés' },
    ],
    takeaway:
      'La mitose produit 2 clones 2n en 1 division ; la méiose réalise 2 divisions avec crossing-over pour générer 4 gamètes génétiquement uniques (n).',
  },
  {
    id: 'diag-immunite-cmh',
    title: 'Coopération immunitaire : Immunité innée, présentation CMH et activation T/B',
    subtitle: 'De la phagocytose par cellule dendritique à l’élimination ciblée de l’antigène',
    categoryId: 'licence',
    layout: 'pathway',
    topicKeywords: [
      'immunologie',
      'cmh',
      'soi',
      'non-soi',
      'vaccination',
      'sida',
      'allergies',
      'immunoglobulines',
      'lymphocytes',
      'prr',
      'complement',
    ],
    nodes: [
      {
        id: 'innee',
        label: '1. Alerte innée (PRR / Complément)',
        sublabel: 'Macrophages & neutrophiles immédiats',
        description:
          'Reconnaît des motifs conservés pathogènes (PAMP) via récepteurs TLR, déclenchant inflammation et phagocytose rapide.',
        color: 'amber',
      },
      {
        id: 'cpa',
        label: '2. Présentation antigénique (CPA)',
        sublabel: 'Cellule dendritique · CMH I & CMH II',
        description:
          'Migre vers le ganglion lymphatique et expose les peptides antigéniques sur le CMH classe II (pour CD4+) ou classe I (pour CD8+).',
        color: 'sky',
      },
      {
        id: 'lt4',
        label: '3. Activation LT CD4+ auxiliaires',
        sublabel: 'Double signal TCR + CD28 · Cytokines IL-2',
        description:
          'Chef d’orchestre de l’immunité adaptative : prolifère et sécrète des cytokines activant les LT cytotoxiques et les lymphocytes B.',
        color: 'emerald',
      },
      {
        id: 'effecteurs',
        label: '4. Effecteurs spécifiques',
        sublabel: 'Plasmocytes (Anticorps) & LT8 (Perforine)',
        description:
          'Voie humorale : anticorps neutralisants. Voie cellulaire : lyse ciblée des cellules infectées ou tumorales via perforine/granzymes.',
        color: 'rose',
      },
      {
        id: 'memoire',
        label: '5. Cellules mémoires à vie longue',
        sublabel: 'Principe de la vaccination',
        description:
          'Assurent lors d’un second contact une réponse secondaire 10 à 100 fois plus rapide et plus affine.',
        color: 'violet',
      },
    ],
    connections: [
      { fromId: 'innee', toId: 'cpa', label: 'Capture antigène' },
      { fromId: 'cpa', toId: 'lt4', label: 'CMH II + costimulation' },
      { fromId: 'lt4', toId: 'effecteurs', label: 'Cytokines + coopération' },
      { fromId: 'effecteurs', toId: 'memoire', label: 'Différenciation' },
    ],
    legend: [
      { color: 'amber', label: 'Barrière & détection innée rapide' },
      { color: 'sky', label: 'Pont inné–adaptatif (CMH)' },
      { color: 'emerald', label: 'Coordination par LT CD4+' },
      { color: 'rose', label: 'Destruction humorale & cytotoxique' },
      { color: 'violet', label: 'Mémoire immunitaire protectrice' },
    ],
    takeaway:
      'L’immunité adaptative dépend de la présentation sur le CMH par les cellules dendritiques et de la coordination centrale par les lymphocytes T CD4+.',
  },
  {
    id: 'diag-membrane-transports',
    title: 'Membrane plasmique en mosaïque fluide et transports transmembranaires',
    subtitle: 'Bicouche amphiphile, diffusion facilitée, canaux et transport actif ATPase',
    categoryId: 'licence',
    layout: 'structure',
    topicKeywords: [
      'membrane',
      'bicouche',
      'transports',
      'endomembranaire',
      'reticulum',
      'golgi',
      'cytosquelette',
      'jonctions',
      'lipides',
      'acides gras',
    ],
    nodes: [
      {
        id: 'bicouche',
        label: 'Bicouche de phospholipides + Cholestérol',
        sublabel: 'Têtes hydrophiles / Queues hydrophobes',
        description:
          'Barrière sélective fluide imperméable aux ions et grosses molécules polaires ; le cholestérol tamponne la fluidité.',
        color: 'sky',
        group: 'outer',
      },
      {
        id: 'diffusion',
        label: 'Diffusion simple & Aquaporines',
        sublabel: 'O2, CO2, petites molécules apolaires, H2O',
        description:
          'Transport passif spontané suivant le gradient de concentration sans dépense d’ATP.',
        color: 'emerald',
        group: 'middle',
      },
      {
        id: 'facilite',
        label: 'Perméases & Canaux ioniques (GLUT, K+)',
        sublabel: 'Diffusion facilitée sélective',
        description:
          'Protéines transmembranaires accélérant le passage selon le gradient électrochimique avec saturation cinétique.',
        color: 'violet',
        group: 'inner',
      },
      {
        id: 'actif',
        label: 'Pompes actives (Na+/K+ ATPase)',
        sublabel: 'Contre gradient · Consommation ATP',
        description:
          'Couplent l’hydrolyse de l’ATP ou un gradient secondaire (symport Na+/glucose SGLT1) pour concentrer des solutés.',
        color: 'amber',
        group: 'callout',
      },
      {
        id: 'endomemb',
        label: 'Exocytose & Endocytose (RE → Golgi)',
        sublabel: 'Trafic vésiculaire polarisé',
        description:
          'Assure l’insertion des récepteurs membranaires et la sécrétion de protéines glycosylées via l’appareil de Golgi.',
        color: 'rose',
        group: 'callout',
      },
    ],
    connections: [
      { fromId: 'bicouche', toId: 'diffusion', label: 'Perméabilité passive' },
      { fromId: 'bicouche', toId: 'actif', label: 'Asymétrie ionique' },
      { fromId: 'endomemb', toId: 'bicouche', label: 'Renouvellement vésicules' },
    ],
    legend: [
      { color: 'sky', label: 'Matrice lipidique amphiphile' },
      { color: 'emerald', label: 'Passages passifs directs' },
      { color: 'violet', label: 'Transport facilité par protéines' },
      { color: 'amber', label: 'Transport actif consommateur d’ATP' },
      { color: 'rose', label: 'Dynamique vésiculaire (RE / Golgi)' },
    ],
    takeaway:
      'La bicouche lipidique isole la cellule, tandis que ses protéines intégrées contrôlent sélectivement les flux passifs (gradient) et actifs (ATP).',
  },
  {
    id: 'diag-biochimie-macromolecules',
    title: 'Architecture des 4 grandes familles de biomolécules',
    subtitle: 'Protéines, glucides, lipides et acides nucléiques : monomères et liaisons',
    categoryId: 'licence',
    layout: 'comparison',
    topicKeywords: [
      'acides amines',
      'peptidique',
      'glucides',
      'polysaccharides',
      'proteines',
      'macromoleculaire',
      'ligand',
    ],
    nodes: [
      {
        id: 'prot-mono',
        label: 'Acides aminés → Protéines',
        sublabel: 'Liaison peptidique (-CO-NH-) · Structures I–IV',
        description:
          '20 acides aminés reliés en chaînes repliées par ponts disulfure, liaisons H et interactions hydrophobes (enzymes, anticorps).',
        color: 'rose',
        group: 'left',
      },
      {
        id: 'gluc-mono',
        label: 'Oses → Polysaccharides',
        sublabel: 'Liaison O-osidique · Glycogène / Cellulose',
        description:
          'Monosaccharides (glucose, ribose) servant de carburant immédiat (α-1,4 glycogène) ou de fibres structurales (β-1,4 cellulose).',
        color: 'amber',
        group: 'left',
      },
      {
        id: 'lip-mono',
        label: 'Acides gras + Glycérol → Lipides',
        sublabel: 'Liaison ester · Hydrophobie / Amphiphilie',
        description:
          'Triglycérides de réserve dense (9 kcal/g), phospholipides des membranes et stéroïdes hormonaux.',
        color: 'emerald',
        group: 'right',
      },
      {
        id: 'nuc-mono',
        label: 'Nucléotides → ADN & ARN',
        sublabel: 'Liaison phosphodiester 3’–5’',
        description:
          'Sucre pentose + base azotée + phosphates ; stockent l’information génétique et fournissent l’énergie universelle (ATP).',
        color: 'violet',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'prot-mono', toId: 'nuc-mono', label: 'Assemblage par déshydratation', style: 'dashed' },
    ],
    legend: [
      { color: 'rose', label: 'Protéines (catalyse & structure)' },
      { color: 'amber', label: 'Glucides (carburant & signal)' },
      { color: 'emerald', label: 'Lipides (membranes & réserve)' },
      { color: 'violet', label: 'Acides nucléiques (information & ATP)' },
    ],
    takeaway:
      'Les polymères biologiques se forment par condensation (perte d’eau) de monomères simples et sont hydrolysés lors du catabolisme.',
  },
  {
    id: 'diag-enzymologie-michaelis',
    title: 'Cinétique enzymatique michaelienne et mécanismes d’inhibition',
    subtitle: 'Complexe ES, état de transition, Km, Vmax et régulation allostérique',
    categoryId: 'licence',
    layout: 'pathway',
    topicKeywords: [
      'enzymatique',
      'michaelienne',
      'km',
      'vmax',
      'lineweaver',
      'inhibitions',
      'allosterique',
    ],
    nodes: [
      {
        id: 'libre',
        label: 'Enzyme libre (E) + Substrat (S)',
        sublabel: 'Site actif complémentaire',
        description:
          'L’enzyme abaisse l’énergie d’activation (ΔG‡) sans modifier l’équilibre thermodynamique (ΔG) de la réaction.',
        color: 'sky',
      },
      {
        id: 'es',
        label: 'Complexe Enzyme-Substrat (ES)',
        sublabel: 'Constante Km = [S] à Vmax/2',
        description:
          'Plus le Km est faible, plus l’affinité apparente de l’enzyme pour son substrat est élevée.',
        color: 'amber',
      },
      {
        id: 'comp',
        label: 'Inhibition compétitive',
        sublabel: 'Vmax inchangé · Km augmente',
        description:
          'L’inhibiteur mime le substrat au site actif ; un fort excès de substrat lève l’inhibition (droites sécantes en 1/Vmax).',
        color: 'rose',
      },
      {
        id: 'noncomp',
        label: 'Inhibition non compétitive / Allostérie',
        sublabel: 'Site régulateur distinct (effet K ou V)',
        description:
          'L’effecteur se lie ailleurs qu’au site actif, modifiant la conformation catalytique (rétro-inhibition métabolique).',
        color: 'violet',
      },
      {
        id: 'produit',
        label: 'Enzyme régénérée (E) + Produit (P)',
        sublabel: 'Vitesse maximale kcat[E]tot',
        description:
          'À saturation en substrat, tous les sites actifs sont occupés et la vitesse plafonne à Vmax.',
        color: 'emerald',
      },
    ],
    connections: [
      { fromId: 'libre', toId: 'es', label: 'Liaison réversible' },
      { fromId: 'es', toId: 'produit', label: 'Catalyse kcat' },
      { fromId: 'comp', toId: 'es', label: 'Compétition site actif', style: 'dashed' },
      { fromId: 'noncomp', toId: 'es', label: 'Transition T ↔ R', style: 'dashed' },
    ],
    legend: [
      { color: 'sky', label: 'État initial non lié' },
      { color: 'amber', label: 'Complexe catalytique ES' },
      { color: 'rose', label: 'Modulation compétitive' },
      { color: 'violet', label: 'Modulation allostérique / non compétitive' },
      { color: 'emerald', label: 'Produit libéré & enzyme intacte' },
    ],
    takeaway:
      'Km mesure la concentration de substrat donnant la demi-vitesse maximale (Vmax/2) ; l’inhibition compétitive augmente Km apparent sans changer Vmax.',
  },
  {
    id: 'diag-microbiologie-virale',
    title: 'Paroi bactérienne (Gram+ / Gram-) et cycles viraux (lytique vs lysogénique)',
    subtitle: 'Cibles des antibiotiques et stratégie de réplication des virus et rétrovirus',
    categoryId: 'licence',
    layout: 'comparison',
    topicKeywords: [
      'bacterienne',
      'gram',
      'antibiotiques',
      'resistance',
      'virologie',
      'lytique',
      'lysogenique',
      'retrovirus',
      'microbiome',
      'metagenomique',
    ],
    nodes: [
      {
        id: 'gram-pos',
        label: 'Bactéries Gram+ (Paroi épaisse)',
        sublabel: '20–80 nm de peptidoglycane',
        description:
          'Retient le violet de gentiane ; cible privilégiée des β-lactamines (pénicilline) inhibant la transpeptidase.',
        color: 'violet',
        group: 'left',
      },
      {
        id: 'gram-neg',
        label: 'Bactéries Gram- (Double membrane)',
        sublabel: 'Membrane externe à LPS + porines',
        description:
          'Peptidoglycane fin dans le périplasme ; membrane externe filtrant de nombreux antibiotiques et pompes d’efflux.',
        color: 'rose',
        group: 'left',
      },
      {
        id: 'resist',
        label: 'Résistance aux antibiotiques',
        sublabel: 'β-lactamases, efflux, mutation cible',
        description:
          'Transférée horizontalement par plasmides (conjugaison) ou sélectionnée par usage inapproprié.',
        color: 'amber',
        group: 'left',
      },
      {
        id: 'lytique',
        label: 'Cycle viral lytique',
        sublabel: 'Adsorption → Réplication → Lyse',
        description:
          'Le virus détourne immédiatement la machinerie de l’hôte pour assembler de nouveaux virions et détruire la cellule.',
        color: 'rose',
        group: 'right',
      },
      {
        id: 'lysogene',
        label: 'Cycle lysogénique (Prophage / Provirus)',
        sublabel: 'Intégration latente au génome hôte',
        description:
          'Le génome viral intégré se réplique silencieusement avec la cellule avant une éventuelle réactivation lytique.',
        color: 'sky',
        group: 'right',
      },
      {
        id: 'retro',
        label: 'Rétrovirus (ARN → ADNc)',
        sublabel: 'Transcriptase inverse + Intégrase',
        description:
          'L’ARN viral est rétro-transcrit en ADN double brin puis inséré dans les chromosomes cellulaires.',
        color: 'emerald',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'lysogene', toId: 'lytique', label: 'Induction (stress)', style: 'dashed' },
    ],
    legend: [
      { color: 'violet', label: 'Architecture Gram+' },
      { color: 'rose', label: 'Barrière Gram- & lyse virale' },
      { color: 'amber', label: 'Échappement & antibiorésistance' },
      { color: 'sky', label: 'Latence virale intégrée' },
      { color: 'emerald', label: 'Rétrotranscription spécifique' },
    ],
    takeaway:
      'La coloration de Gram distingue la paroi bactérienne épaisse (Gram+) de la double membrane à LPS (Gram-) ; les rétrovirus passent de l’ARN à l’ADN via la transcriptase inverse.',
  },
  {
    id: 'diag-pcr-clonage-ngs',
    title: 'Boîte à outils du génie génétique : Clonage, qPCR en temps réel et NGS',
    subtitle: 'Du fragment d’ADN amplifié à la quantification relative ΔΔCt et au séquençage massif',
    categoryId: 'licence',
    layout: 'pathway',
    topicKeywords: [
      'clonage',
      'restriction',
      'plasmide',
      'pcr',
      'qpcr',
      'rt-pcr',
      'electrophorese',
      'sanger',
      'ngs',
      'recombinantes',
      'affinite',
    ],
    nodes: [
      {
        id: 'pcr-cyc',
        label: '1. Thermocyclage PCR (3 étapes)',
        sublabel: '95 °C Dénaturation · 55–62 °C Hybridation · 72 °C Taq',
        description:
          'Multiplie exponentiellement (2ⁿ) la séquence cible encadrée par deux amorces spécifiques grâce à la Taq polymérase thermostable.',
        color: 'rose',
      },
      {
        id: 'qpcr',
        label: '2. Détection temps réel (qPCR / Ct)',
        sublabel: 'Fluorescence SYBR Green ou TaqMan',
        description:
          'Plus la quantité initiale d’ADN est forte, plus le seuil de fluorescence (Ct) est atteint tôt (méthode ΔΔCt).',
        color: 'amber',
      },
      {
        id: 'clonage',
        label: '3. Clonage orienté en plasmide',
        sublabel: 'Enzymes de restriction + ADN ligase',
        description:
          'Insertion du fragment dans un vecteur portant origine de réplication (ori), promoteur fort et gène de sélection antibiotique.',
        color: 'emerald',
      },
      {
        id: 'prot-rec',
        label: '4. Expression & Chromatographie His-tag',
        sublabel: 'Purification par affinité sur colonne Ni2+',
        description:
          'Production d’une protéine recombinante purifiée en une étape par élution compétitive à l’imidazole.',
        color: 'sky',
      },
      {
        id: 'ngs',
        label: '5. Séquençage Sanger & NGS massif',
        sublabel: 'Didésoxynucléotides (ddNTP) vs lectures parallèles',
        description:
          'Permet de valider exactement la séquence clonée (Sanger) ou de séquencer des génomes/transcriptomes complets (NGS).',
        color: 'violet',
      },
    ],
    connections: [
      { fromId: 'pcr-cyc', toId: 'qpcr', label: 'Suivi fluorescence' },
      { fromId: 'pcr-cyc', toId: 'clonage', label: 'Amplicon digéré' },
      { fromId: 'clonage', toId: 'prot-rec', label: 'Transformation hôte' },
      { fromId: 'clonage', toId: 'ngs', label: 'Contrôle séquence' },
    ],
    legend: [
      { color: 'rose', label: 'Amplification thermique exponentielle' },
      { color: 'amber', label: 'Quantification cinétique (Ct)' },
      { color: 'emerald', label: 'Ingénierie plasmidique' },
      { color: 'sky', label: 'Production & purification protéique' },
      { color: 'violet', label: 'Lecture nucléotidique haute résolution' },
    ],
    takeaway:
      'La PCR amplifie sélectivement, le Ct mesure l’abondance initiale de manière inversement logarithmique, et le clonage orienté permet d’exprimer la protéine d’intérêt.',
  },
  {
    id: 'diag-developpement-hox',
    title: 'Développement embryonnaire : Morphogènes, colinéarité Hox et cellules souches',
    subtitle: 'De la fécondation et gastrulation à la spécification des axes corporels',
    categoryId: 'licence',
    layout: 'pathway',
    topicKeywords: [
      'fecondation',
      'segmentation',
      'gastrulation',
      'morphogenes',
      'hox',
      'polarite',
      'souches',
      'differenciation',
      'apoptose',
      'ipsc',
      'evolution',
      'phylogenie',
    ],
    nodes: [
      {
        id: 'zygote',
        label: 'Zygote totipotent (2n)',
        sublabel: 'Segmentation sans croissance cellulaire',
        description:
          'Les divisions rapides forment la morula puis le blastocyste dont la masse cellulaire interne contient des cellules pluripotentes.',
        color: 'sky',
      },
      {
        id: 'gastrul',
        label: 'Gastrulation : 3 feuillets',
        sublabel: 'Ectoderme · Mésoderme · Endoderme',
        description:
          'Mouvements morphogénétiques majeurs mettant en place les axes antéro-postérieur et dorso-ventral.',
        color: 'emerald',
      },
      {
        id: 'morpho',
        label: 'Gradients de morphogènes',
        sublabel: 'Bicoid, Sonic Hedgehog (Shh), BMP4',
        description:
          'Des seuils de concentration différents activent des combinaisons distinctes de facteurs de transcription selon la distance à la source.',
        color: 'amber',
      },
      {
        id: 'hox',
        label: 'Gènes homéotiques (Hox 3’ → 5’)',
        sublabel: 'Colinéarité spatiale et temporelle',
        description:
          'L’ordre des gènes sur le chromosome correspond exactement à l’ordre d’expression le long de l’axe tête–queue.',
        color: 'violet',
      },
      {
        id: 'sculpt',
        label: 'Différenciation & Apoptose programmée',
        sublabel: 'Caspases · Sculpture des organes',
        description:
          'Élimine sélectivement les cellules interdigitales ou surnuméraires sans inflammation pour façonner l’organisme.',
        color: 'rose',
      },
    ],
    connections: [
      { fromId: 'zygote', toId: 'gastrul', label: 'Implantation' },
      { fromId: 'gastrul', toId: 'morpho', label: 'Inductions' },
      { fromId: 'morpho', toId: 'hox', label: 'Identité segmentaire' },
      { fromId: 'hox', toId: 'sculpt', label: 'Organogenèse' },
    ],
    legend: [
      { color: 'sky', label: 'Cellules souches initiales' },
      { color: 'emerald', label: 'Mise en place des feuillets' },
      { color: 'amber', label: 'Information de position (seuils)' },
      { color: 'violet', label: 'Code Hox conservé au cours de l’évolution' },
      { color: 'rose', label: 'Mort cellulaire sculptante' },
    ],
    takeaway:
      'Les gradients de morphogènes donnent leur adresse aux cellules, tandis que les complexes Hox traduisent cette adresse en identité d’organe ou de segment.',
  },
  {
    id: 'diag-signalisation-cancer',
    title: 'Signalisation oncogénique (RTK–MAPK / PI3K) et freins suppresseurs (p53, Rb)',
    subtitle: 'Équilibre prolifération / arrêt du cycle et échappement immunitaire tumoral',
    categoryId: 'master',
    layout: 'pathway',
    topicKeywords: [
      'mapk',
      'erk',
      'pi3k',
      'akt',
      'mtor',
      'tyrosine kinase',
      'oncogenes',
      'p53',
      'rb',
      'tumoral',
      'angiogenese',
      'metastatique',
      'pd-1',
      'ctla-4',
      'immunotherapie',
      'neoantigenes',
    ],
    nodes: [
      {
        id: 'rtk',
        label: 'Récepteur Tyrosine Kinase (EGFR)',
        sublabel: 'Dimérisation & autophosphorylation',
        description:
          'Activé par un facteur de croissance (ou muté de façon constitutive en cancer), il recrute les adaptateurs Grb2/SOS.',
        color: 'sky',
      },
      {
        id: 'ras-mapk',
        label: 'Cascade RAS → RAF → MEK → ERK',
        sublabel: 'Activation transcriptionnelle pro-mitotique',
        description:
          'Interrupteur GTPase RAS déclenchant une cascade de phosphorylations jusqu’au noyau (cycline D, MYC).',
        color: 'rose',
      },
      {
        id: 'pi3k-mtor',
        label: 'Axe PI3K → AKT → mTOR',
        sublabel: 'Freiné par PTEN · Survie & croissance',
        description:
          'Inhibe l’apoptose et stimule la synthèse protéique et métabolique ; activé en cas de perte du suppresseur PTEN.',
        color: 'amber',
      },
      {
        id: 'p53-rb',
        label: 'Gardiens du génome (p53 & Rb)',
        sublabel: 'Point de contrôle G1/S · p21',
        description:
          'En cas de lésion de l’ADN, p53 bloque le cycle via p21 (maintien de Rb hypo-phosphorylé) ou déclenche l’apoptose.',
        color: 'emerald',
      },
      {
        id: 'checkpoint',
        label: 'Microenvironnement & PD-1 / PD-L1',
        sublabel: 'Cible des anticorps anti-PD-1 / anti-CTLA-4',
        description:
          'Les tumeurs surexpriment PD-L1 pour épuiser les LT ; les inhibiteurs de points de contrôle réactivent la lyse antitumorale.',
        color: 'violet',
      },
    ],
    connections: [
      { fromId: 'rtk', toId: 'ras-mapk', label: 'GTP sur RAS' },
      { fromId: 'rtk', toId: 'pi3k-mtor', label: 'PIP2 → PIP3' },
      { fromId: 'p53-rb', toId: 'ras-mapk', label: 'Frein G1/S', style: 'dashed' },
      { fromId: 'ras-mapk', toId: 'checkpoint', label: 'Échappement tumoral' },
    ],
    legend: [
      { color: 'sky', label: 'Réception du signal membranaire' },
      { color: 'rose', label: 'Voie mitogène MAPK (oncogène)' },
      { color: 'amber', label: 'Axe survie / métabolisme PI3K-mTOR' },
      { color: 'emerald', label: 'Suppresseurs de tumeurs (p53 / Rb)' },
      { color: 'violet', label: 'Immuno-oncologie & points de contrôle' },
    ],
    takeaway:
      'La transformation tumorale combine l’activation d’oncogènes (gain de fonction RAS/EGFR), la perte de freins (p53/Rb/PTEN) et l’échappement immunitaire (PD-L1).',
  },
  {
    id: 'diag-omiques-biostats',
    title: 'Pipeline multi-omique : RNA-seq, scRNA-seq et contrôle statistique FDR',
    subtitle: 'Du séquençage haut débit à la réduction de dimension UMAP/ACP et correction multiple',
    categoryId: 'master',
    layout: 'pathway',
    topicKeywords: [
      'genomes',
      'annotation',
      'alignements',
      'rna-seq',
      'differentielle',
      'scrna-seq',
      'unicellulaire',
      'trajectoires',
      'anova',
      'regression',
      'acp',
      'fdr',
      'statistique',
    ],
    nodes: [
      {
        id: 'qc-align',
        label: '1. Lectures brutes FASTQ & Contrôle qualité',
        sublabel: 'Alignement génome (STAR / minimap2)',
        description:
          'Filtrage des bases (score Phred Q>30), retrait des adaptateurs et comptage des fragments alignés sur chaque gène.',
        color: 'sky',
      },
      {
        id: 'norm-deseq',
        label: '2. Normalisation & Modèle binomial négatif',
        sublabel: 'Profondeur de séquençage + réplicats (N ≥ 3)',
        description:
          'Corrige les écarts de taille de banque avant d’estimer la variance biologique et le Log2 Fold-Change.',
        color: 'emerald',
      },
      {
        id: 'fdr',
        label: '3. Correction multiple Benjamini-Hochberg',
        sublabel: 'Contrôle du FDR (< 5 %) sur 20 000 gènes',
        description:
          'Évite les ~1 000 faux positifs attendus au seuil naïf α=0,05 tout en gardant une puissance supérieure à Bonferroni.',
        color: 'amber',
      },
      {
        id: 'umap',
        label: '4. ACP & Clustering scRNA-seq (UMAP)',
        sublabel: 'Identification de sous-populations rares',
        description:
          'Réduit 20 000 dimensions géniques pour visualiser les clusters cellulaires, le pseudotemps et les gènes marqueurs.',
        color: 'violet',
      },
      {
        id: 'spatial',
        label: '5. Intégration fonctionnelle & multi-omique',
        sublabel: 'Enrichissement de voies & validation expérimentale',
        description:
          'Relie les signatures transcriptomiques à des réseaux biologiques validés ensuite par qPCR ou perturbation ciblée.',
        color: 'rose',
      },
    ],
    connections: [
      { fromId: 'qc-align', toId: 'norm-deseq', label: 'Matrice comptages' },
      { fromId: 'norm-deseq', toId: 'fdr', label: 'p-values ajustées' },
      { fromId: 'fdr', toId: 'umap', label: 'Gènes différentiels' },
      { fromId: 'umap', toId: 'spatial', label: 'Signatures tissulaires' },
    ],
    legend: [
      { color: 'sky', label: 'Pré-traitement & alignement bioinformatique' },
      { color: 'emerald', label: 'Modélisation statistique des comptages' },
      { color: 'amber', label: 'Contrôle rigoureux des faux positifs (FDR)' },
      { color: 'violet', label: 'Analyse multivariée & cellule unique' },
      { color: 'rose', label: 'Interprétation biologique & validation' },
    ],
    takeaway:
      'En omiques, la réplication biologique vraie et l’ajustement statistique (FDR) sont obligatoires pour séparer les vrais signaux du bruit sur 20 000 tests simultanés.',
  },
  {
    id: 'diag-crispr-edition',
    title: 'Édition génomique : SpCas9 classique vs Base Editing vs Prime Editing',
    subtitle: 'Ciblage guidé par ARN (PAM 5’-NGG-3’) avec ou sans cassure double brin',
    categoryId: 'master',
    layout: 'comparison',
    topicKeywords: [
      'crispr',
      'cas9',
      'base editing',
      'prime editing',
      'therapie genique',
      'aav',
      'lentivirus',
      'car-t',
      'therapeutiques',
    ],
    nodes: [
      {
        id: 'cas9-wt',
        label: 'CRISPR-Cas9 sauvage (Cassure DSB)',
        sublabel: 'sgRNA (20 nt) + motif PAM 5’-NGG-3’',
        description:
          'Coupe les deux brins d’ADN : la cellule répare majoritairement par NHEJ (indels → knock-out de gène) ou HDR avec donneur.',
        color: 'rose',
        group: 'left',
      },
      {
        id: 'nhej-hdr',
        label: 'Réparation NHEJ vs HDR',
        sublabel: 'Indels aléatoires vs recombinaison homologue',
        description:
          'HDR est peu active dans les cellules post-mitotiques (neurones, CSH quiescentes), limitant la précision de SpCas9 sauvage.',
        color: 'amber',
        group: 'left',
      },
      {
        id: 'base-edit',
        label: 'Base Editors (CBE / ABE)',
        sublabel: 'Cas9 nickase + désaminase · Zéro DSB',
        description:
          'Convertit directement C·G → T·A (CBE) ou A·T → G·C (ABE) dans une fenêtre de ~5 nt sans couper les deux brins d’ADN.',
        color: 'emerald',
        group: 'right',
      },
      {
        id: 'prime-edit',
        label: 'Prime Editing (PE + pegRNA)',
        sublabel: 'Cas9 nickase + Transcriptase inverse',
        description:
          'Réécrit directement les 12 types de substitutions et petites insertions/délétions d’après le modèle porté par le pegRNA.',
        color: 'violet',
        group: 'right',
      },
      {
        id: 'car-aav',
        label: 'Délivrance thérapeutique (AAV / LNP)',
        sublabel: 'Ex vivo (CAR-T) ou In vivo (foie, rétine)',
        description:
          'Les vecteurs viraux AAV (ciblage tissulaire) ou nanoparticules lipidiques LNP délivrent l’outil d’édition ou l’ARNm thérapeutique.',
        color: 'sky',
        group: 'right',
      },
    ],
    connections: [
      { fromId: 'cas9-wt', toId: 'base-edit', label: 'Évolution sans cassure DSB', style: 'dashed' },
    ],
    legend: [
      { color: 'rose', label: 'Coupure double brin (knock-out NHEJ)' },
      { color: 'amber', label: 'Choix de voie de réparation cellulaire' },
      { color: 'emerald', label: 'Édition précise de bases sans DSB' },
      { color: 'violet', label: 'Réécriture universelle (Prime Editing)' },
      { color: 'sky', label: 'Vecteurs cliniques AAV / LNP / CAR-T' },
    ],
    takeaway:
      'Les Base Editors et le Prime Editing remplacent la cassure double brin risquée de Cas9 par une coupure simple brin (nickase), réduisant fortement les indels.',
  },
  {
    id: 'diag-proteomique-alphafold',
    title: 'Biologie structurale & Découverte de médicaments : LC-MS/MS, Cryo-EM, AlphaFold & ADME',
    subtitle: 'De la séquence protéique et des spectres de masse au candidat médicament validé',
    categoryId: 'master',
    layout: 'pathway',
    topicKeywords: [
      'spectrometrie',
      'lc-ms',
      'phosphoproteomique',
      'cristallographie',
      'rmn',
      'alphafold',
      'criblage',
      'hts',
      'pharmacodynamie',
      'pharmacocinetique',
      'adme',
      'essais cliniques',
      'cryo-em',
      'cryo-et',
      'plm',
      'de novo',
    ],
    nodes: [
      {
        id: 'lcms',
        label: '1. Protéomique LC-MS/MS & Enrichissement',
        sublabel: 'Digestion trypsique · MS1 + MS2 · TiO2',
        description:
          'Identifie et quantifie des milliers de protéines et phosphosites (enrichis sur billes TiO2/IMAC) à l’aide des ratios masse/charge m/z.',
        color: 'sky',
      },
      {
        id: 'struct',
        label: '2. Structure 3D : Cryo-EM & AlphaFold',
        sublabel: 'Résolution atomique (FSC 0,143 · pLDDT > 90)',
        description:
          'Combine la vitrification Cryo-EM (sans cristal) et la prédiction IA / conception de novo pour cartographier les poches de liaison.',
        color: 'violet',
      },
      {
        id: 'hts',
        label: '3. Criblage HTS & Affinité (Kd / IC50)',
        sublabel: 'Sélectivité cible & puissance cellulaire EC50',
        description:
          'Teste des milliers de ligands et optimise la complémentarité stérique et électrostatique dans la poche catalytique.',
        color: 'emerald',
      },
      {
        id: 'adme',
        label: '4. Optimisation ADME-Tox',
        sublabel: 'Absorption · Distribution · Métabolisme CYP · Élimination',
        description:
          'Ajuste logP, solubilité, perméabilité membranaire et demi-vie hépatique pour garantir une bonne biodisponibilité orale.',
        color: 'amber',
      },
      {
        id: 'clinique',
        label: '5. Essais cliniques Phases I → IV',
        sublabel: 'Tolérance · Efficacité contrôlée · Pharmacovigilance',
        description:
          'Valide chez l’humain l’innocuité (Phase I), la dose-réponse (Phase II), le bénéfice comparatif randomisé (Phase III) et le suivi long terme.',
        color: 'rose',
      },
    ],
    connections: [
      { fromId: 'lcms', toId: 'struct', label: 'Cibles & complexes' },
      { fromId: 'struct', toId: 'hts', label: 'Design guidé structure' },
      { fromId: 'hts', toId: 'adme', label: 'Hits → Leads' },
      { fromId: 'adme', toId: 'clinique', label: 'Candidat médicament' },
    ],
    legend: [
      { color: 'sky', label: 'Protéomique quantitative & PTM' },
      { color: 'violet', label: 'Détermination & prédiction structurale' },
      { color: 'emerald', label: 'Criblage pharmacologique' },
      { color: 'amber', label: 'Profil pharmacocinétique ADME' },
      { color: 'rose', label: 'Développement clinique réglementaire' },
    ],
    takeaway:
      'Une molécule très active in vitro (faible Kd) échoue en clinique si son profil ADME (premier passage hépatique, perméabilité, toxicité) n’est pas optimisé.',
  },
  {
    id: 'diag-epigenetique-chromatine',
    title: 'Épigénétique & Architecture nucléaire 3D : Histones, Polycomb, Hi-C & lncRNA',
    subtitle: 'Contrôle réversible de l’accessibilité chromatinienne sans altérer la séquence d’ADN',
    categoryId: 'doctorat',
    layout: 'structure',
    topicKeywords: [
      'epigenetique',
      'chromatine',
      'histones',
      'polycomb',
      'trithorax',
      'methylation',
      'hi-c',
      'ctcf',
      'cohesine',
      'lncrna',
      'epitranscriptomique',
      'm6a',
    ],
    nodes: [
      {
        id: 'tads',
        label: 'Domaines TAD & Boucles CTCF/Cohésine',
        sublabel: 'Extrusion de boucle (Hi-C 3D)',
        description:
          'La cohésine extrude l’ADN jusqu’aux sites CTCF orientés de façon convergente, rapprochant enhancers et promoteurs spécifiques.',
        color: 'sky',
        group: 'outer',
      },
      {
        id: 'euchromatine',
        label: 'Euchromatine active (Acétylation)',
        sublabel: 'H3K27ac · H3K4me3 · Trithorax · HAT',
        description:
          'L’acétylation neutralise les charges positives des lysines d’histones, relâchant le nucléosome pour l’ARN pol II.',
        color: 'emerald',
        group: 'middle',
      },
      {
        id: 'heterochrom',
        label: 'Hétérochromatine réprimée',
        sublabel: 'PRC2 (H3K27me3) · H3K9me3 · CpG-me',
        description:
          'Les complexes Polycomb (PRC2/EZH2) et les ADN méthyltransférases (DNMT) compactent la chromatine et verrouillent les gènes.',
        color: 'rose',
        group: 'inner',
      },
      {
        id: 'lncrna',
        label: 'ARN non codants longs (lncRNA) & m6A',
        sublabel: 'Guidage épigénétique (ex : Xist) & épitranscriptomique',
        description:
          'Les lncRNA recrutent localement les modificateurs d’histones ; la marque m6A régule la demi-vie et la traduction des ARNm.',
        color: 'violet',
        group: 'callout',
      },
      {
        id: 'lecteurs',
        label: 'Écrivains · Lecteurs · Effaceurs',
        sublabel: 'HAT/HDAC · Bromodomaines · TET',
        description:
          'Équilibre dynamique réversible permettant la plasticité cellulaire, la mémoire mitotique et les thérapies épigénétiques.',
        color: 'amber',
        group: 'callout',
      },
    ],
    connections: [
      { fromId: 'tads', toId: 'euchromatine', label: 'Contact enhancer–promoteur' },
      { fromId: 'lncrna', toId: 'heterochrom', label: 'Recrutement PRC2' },
      { fromId: 'lecteurs', toId: 'euchromatine', label: 'Remodelage chromatinien', style: 'dashed' },
    ],
    legend: [
      { color: 'sky', label: 'Repliement 3D & isolation TAD' },
      { color: 'emerald', label: 'Chromatine ouverte (transcription ON)' },
      { color: 'rose', label: 'Chromatine fermée (répression Polycomb)' },
      { color: 'violet', label: 'Régulation par ARN non codants & m6A' },
      { color: 'amber', label: 'Enzymes réversibles du code histone' },
    ],
    takeaway:
      'L’identité de chaque type cellulaire repose sur la lecture dynamique du code des histones et la compartimentation en boucles TAD sans changer une base d’ADN.',
  },
  {
    id: 'diag-recherche-synthetique',
    title: 'Biologie synthétique, circuits génétiques et rigueur expérimentale (FBA / Recherche)',
    subtitle: 'Interrupteur bistable, réseaux stochastiques, jumeaux numériques et contrôles scientifiques',
    categoryId: 'doctorat',
    layout: 'cycle',
    topicKeywords: [
      'synthetique',
      'bistables',
      'oscillateurs',
      'stochastique',
      'fba',
      'flux',
      'protocoles',
      'reproductibilite',
      'articles',
      'biopsies',
      'ctdna',
      'jumeaux',
    ],
    nodes: [
      {
        id: 'design',
        label: '1. Modélisation (Toggle / FBA)',
        sublabel: 'Répression mutuelle (Hill n ≥ 2) · S·v = 0',
        description:
          'Conception mathématique du circuit génétique bistable ou optimisation des flux métaboliques à l’état quasi-stationnaire.',
        color: 'violet',
      },
      {
        id: 'build',
        label: '2. Assemblage & Randomisation',
        sublabel: 'Promoteurs, RBS, étiquettes ssrA · Contrôles',
        description:
          'Construction modulaire de l’ADN synthétique avec témoins positifs/négatifs, véhicule identique et réplicats biologiques vrais (N ≥ 3).',
        color: 'emerald',
      },
      {
        id: 'test',
        label: '3. Mesure haute précision',
        sublabel: 'Cytométrie double rapporteur · ctDNA · Double aveugle',
        description:
          'Sépare le bruit intrinsèque du bruit extrinsèque ou suit la réponse dynamique longitudinale sans biais d’observateur.',
        color: 'sky',
      },
      {
        id: 'learn',
        label: '4. Analyse critique & Publication',
        sublabel: 'Tests statistiques adaptés · Reproductibilité',
        description:
          'Confronte les données au modèle, ajuste les paramètres et publie protocole complet, limites et données brutes ouvertes.',
        color: 'amber',
      },
    ],
    connections: [
      { fromId: 'design', toId: 'build', label: 'Design → Build' },
      { fromId: 'build', toId: 'test', label: 'Build → Test' },
      { fromId: 'test', toId: 'learn', label: 'Test → Learn' },
      { fromId: 'learn', toId: 'design', label: 'Itération DBTL' },
    ],
    legend: [
      { color: 'violet', label: 'Conception mathématique & systèmes' },
      { color: 'emerald', label: 'Ingénierie moléculaire & témoins' },
      { color: 'sky', label: 'Acquisition quantitative sans biais' },
      { color: 'amber', label: 'Rétroaction modèle & publication peer-reviewed' },
    ],
    takeaway:
      'Le cycle DBTL (Design–Build–Test–Learn) unit modélisation quantitative, réplicats biologiques indépendants et validation itérative.',
  },
];

export function filterBuiltInDiagrams(filters: {
  categoryId?: GradeCategoryId | 'all';
  query?: string;
}): BiologyDiagramSpec[] {
  const category = filters.categoryId ?? 'all';
  const normalizedQuery = normalizeTextForDiagramMatch(filters.query ?? '');

  return BUILTIN_DIAGRAMS.filter((diag) => {
    if (category !== 'all' && diag.categoryId !== category) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = normalizeTextForDiagramMatch(
      [
        diag.title,
        diag.subtitle,
        diag.takeaway,
        ...diag.topicKeywords,
        ...diag.nodes.map((n) => `${n.label} ${n.sublabel ?? ''} ${n.description}`),
      ].join(' ')
    );
    return haystack.includes(normalizedQuery);
  });
}

export function getDiagramsForChapter(
  niveau: string,
  matiere: string,
  chapitre: string
): BiologyDiagramSpec[] {
  const targetCategory = getCategoryForNiveau(niveau);
  const queryNorm = normalizeTextForDiagramMatch(`${chapitre} ${matiere}`);

  const scored = BUILTIN_DIAGRAMS.map((diag) => {
    let score = 0;

    if (diag.pinnedChapters?.includes(chapitre)) {
      score += 50;
    }

    for (const kw of diag.topicKeywords) {
      const kwNorm = normalizeTextForDiagramMatch(kw);
      if (kwNorm && queryNorm.includes(kwNorm)) {
        score += 12 + kwNorm.length;
      }
    }

    // Check significant individual words (>= 4 chars) from diagram title/keywords
    const chapterWords = queryNorm
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    for (const word of chapterWords) {
      if (
        diag.topicKeywords.some((kw) =>
          normalizeTextForDiagramMatch(kw).includes(word)
        )
      ) {
        score += 4;
      }
    }

    if (diag.categoryId === targetCategory) {
      score += 3;
    }

    return { diag, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const strongMatches = scored
    .filter((entry) => entry.score >= 8)
    .slice(0, 2)
    .map((entry) => entry.diag);

  if (strongMatches.length > 0) {
    return strongMatches;
  }

  // Fallback to best category match so every single chapter always displays a relevant colored diagram
  const sameCategory = scored.find((entry) => entry.diag.categoryId === targetCategory);
  return [sameCategory ? sameCategory.diag : BUILTIN_DIAGRAMS[0]];
}
