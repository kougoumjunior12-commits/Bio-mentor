export type GradeCategoryId = 'lycee' | 'licence' | 'master' | 'doctorat';

export interface GradeCategory {
  id: GradeCategoryId;
  title: string;
  subtitle: string;
  description: string;
  subLevels: string[];
}

export interface YearProgramMetadata {
  niveau: string;
  yearNumber: number;
  cycleLabel: string;
  targetAudience: string;
  prerequisites: string;
  overview: string;
  estimatedHours: number;
  keyOutcomes: string[];
}

export type CurriculumMap = Record<string, Record<string, string[]>>;

export const GRADE_CATEGORIES: GradeCategory[] = [
  {
    id: 'lycee',
    title: 'LYCÉE',
    subtitle: 'Tronc Commun, 1ère Bac, 2ème Bac',
    description: 'Bases de SVT, biologie cellulaire, génétique et préparation du Baccalauréat.',
    subLevels: ['Tronc Commun (Lycée)', '1ère Bac (Lycée)', '2ème Bac (Lycée)'],
  },
  {
    id: 'licence',
    title: 'LICENCE UNIVERSITÉ',
    subtitle: 'L1, L2, L3',
    description: 'Biologie cellulaire, biochimie, physiologie, immunologie et biotechnologies.',
    subLevels: ['L1 (Licence 1)', 'L2 (Licence 2)', 'L3 (Licence 3)'],
  },
  {
    id: 'master',
    title: 'MASTER',
    subtitle: 'M1, M2',
    description: 'Génomique, bioinformatique, oncologie, protéomique et thérapie génique.',
    subLevels: ['Master 1 (M1)', 'Master 2 (M2)'],
  },
  {
    id: 'doctorat',
    title: 'DOCTORAT / CHERCHEUR',
    subtitle: 'Doctorant, Chercheur',
    description: 'Épigénétique, biologie synthétique, cryo-EM, thèse et soutenance.',
    subLevels: ['Doctorat', 'Chercheur'],
  },
];

export const CURRICULUM: CurriculumMap = {
  'Tronc Commun (Lycée)': {
    'Écologie & Environnement': [
      'Sortie écologique et facteurs édaphiques et climatiques',
      'Flux de matière et d’énergie dans les écosystèmes',
      'Équilibres naturels et préservation de la biodiversité',
    ],
    'Reproduction & Botanique': [
      'Reproduction sexuée chez les plantes à fleurs (Angiospermes)',
      'Reproduction asexuée et multiplication végétative',
      'Pollinisation, fécondation et formation des graines',
    ],
    'Fondements du Vivant & Organisation Cellulaire': [
      'La cellule, unité structurale et fonctionnelle du vivant',
      'Microscopie optique, observation des tissus et niveaux d’organisation',
      'Nutrition des êtres vivants et besoins nutritifs essentiels',
    ],
  },
  '1ère Bac (Lycée)': {
    'Communication Nerveuse & Hormonale': [
      'Propriétés du nerf et naissance du potentiel d’action',
      'Transmission synaptique et intégration des messages nerveux',
      'Régulation de la glycémie par l’insuline et le glucagon',
    ],
    'Production de Matière Organique': [
      'Absorption de l’eau et des sels minéraux par les plantes',
      'Échanges gazeux chlorophylliens et photosynthèse',
      'Synthèse des glucides et rôle des pigments chlorophylliens',
    ],
    'Phénomènes Géologiques & Cycles Biogéochimiques': [
      'Cycles du carbone et de l’azote dans la biosphère',
      'Formation des roches sédimentaires et reconstitution des paléoenvironnements',
      'Fossiles stratigraphiques et histoire de la vie sur Terre',
    ],
  },
  '2ème Bac (Lycée)': {
    'Consommation de la Matière Organique & ATP': [
      'Libération d’énergie emmagasinée dans la matière organique : glycolyse et respiration',
      'Fermentations lactique et alcoolique et bilan énergétique en ATP',
      'Contraction musculaire et couplage énergétique ATP-myosine',
    ],
    'Information Génétique & Génie Génétique': [
      'Nature, structure et réplication semi-conservative de l’ADN',
      'Expression de l’information génétique : transcription et traduction',
      'Lois statistiques de la transmission des caractères héréditaires (Mendel)',
      'Génétique humaine, arbres généalogiques et maladies héréditaires',
    ],
    'Immunologie (Niveau Bac)': [
      'Le soi, le non-soi et le complexe majeur d’histocompatibilité (CMH)',
      'Immunité non spécifique et réponse immunitaire spécifique humorale/cellulaire',
      'Dysfonctionnements immunitaires, allergies, SIDA et vaccination',
    ],
  },
  'L1 (Licence 1)': {
    'Biologie Cellulaire': [
      'Organisation structurale de la cellule procaryote et eucaryote',
      'Membrane plasmique, bicouche lipidique et transports membranaires',
      'Système endomembranaire, réticulum endoplasmique et appareil de Golgi',
      'Mitochondries, chloroplastes et bioénergétique cellulaire',
      'Cytosquelette, motilité cellulaire et jonctions intercellulaires',
      'Cycle cellulaire, mitose et points de contrôle',
    ],
    'Biochimie Structurale': [
      'Acides aminés, liaison peptidique et structure des protéines',
      'Glucides simples, polysaccharides et glycoconjugués',
      'Lipides membranaires, acides gras et triglycérides',
      'Nucléotides et structure tridimensionnelle des acides nucléiques',
    ],
    'Génétique Fondamentale': [
      'Lois de Mendel, mono- et dihybridisme',
      'Méiose, brassage génétique et recombinaison homologue',
      'Liaison génétique, cartes factorielles et épistasie',
      'Hérédité liée au sexe et génétique des populations (Hardy-Weinberg)',
    ],
    'Biologie des Organismes & Évolution': [
      'Grands plans d’organisation du règne animal et végétal',
      'Théorie synthétique de l’évolution, sélection naturelle et dérive génétique',
      'Phylogénie moléculaire et classification cladistique du vivant',
    ],
  },
  'L2 (Licence 2)': {
    'Biologie Moléculaire': [
      'Réplication de l’ADN chez les procaryotes et les eucaryotes',
      'Transcription, promoteurs et maturation des ARNm',
      'Code génétique, ribosomes et mécanismes de la traduction',
      'Régulation de l’expression génique : opérons bactériens',
      'Systèmes de réparation de l’ADN et mutagenèse',
    ],
    'Enzymologie & Métabolisme': [
      'Cinétique enzymatique michaelienne (Km, Vmax, Lineweaver-Burk)',
      'Inhibitions réversibles, irréversibles et régulation allostérique',
      'Glycolyse, fermentation et régulation énergétique',
      'Cycle de Krebs et chaîne respiratoire mitochondriale',
      'Photosynthèse : phase photochimique et cycle de Calvin',
    ],
    'Physiologie Animale': [
      'Potentiel de repos, potentiel d’action et transmission synaptique',
      'Physiologie cardiovasculaire et régulation de la pression artérielle',
      'Échanges gazeux respiratoires et transport de l’O2 (effet Bohr)',
      'Fonction rénale, filtration glomérulaire et homéostasie hydrominérale',
    ],
    'Microbiologie Générale': [
      'Structure bactérienne, paroi Gram+ / Gram- et croissance microbienne',
      'Métabolismes bactériens, antibiotiques et mécanismes de résistance',
      'Virologie fondamentale : cycles lytique, lysogénique et rétrovirus',
    ],
  },
  'L3 (Licence 3)': {
    'Génie Génétique & Biotechnologies': [
      'Enzymes de restriction, clonage moléculaire et vecteurs plasmidiques',
      'PCR quantitative (qPCR), RT-PCR et électrophorèse capillaire',
      'Séquençage Sanger et principes du séquençage haut débit (NGS)',
      'Production de protéines recombinantes et purification par affinité',
    ],
    'Immunologie Cellulaire & Moléculaire': [
      'Immunité innée : récepteurs PRR, inflammasome et système du complément',
      'Structure des immunoglobulines et réarrangements V(D)J',
      'Complexe Majeur d’Histocompatibilité (CMH I/II) et présentation antigénique',
      'Activation des lymphocytes T, coopération T-B et mémoire immunitaire',
    ],
    'Neurobiologie': [
      'Canaux ioniques voltage-dépendants et plasticité synaptique (LTP/LTD)',
      'Neurotransmetteurs excitateurs, inhibiteurs et neuromodulateurs',
      'Transduction sensorielle et intégration corticale',
    ],
    'Biologie du Développement': [
      'Fécondation, segmentation et gastrulation chez les modèles animaux',
      'Morphogènes, gènes homéotiques (Hox) et polarité embryonnaire',
      'Cellules souches, différenciation et apoptose développementale',
    ],
  },
  'Master 1 (M1)': {
    'Génomique & Bioinformatique': [
      'Assemblage de génomes, annotation fonctionnelle et alignements multiples',
      'Transcriptomique RNA-seq et analyse d’expression différentielle',
      'Séquençage unicellulaire (scRNA-seq) et trajectoires cellulaires',
      'Métagénomique environnementale et microbiome humain',
    ],
    'Oncologie & Signalisation Cellulaire': [
      'Voies MAPK/ERK, PI3K/AKT/mTOR et récepteurs à activité tyrosine kinase',
      'Oncogènes, gènes suppresseurs de tumeurs (p53, Rb) et instabilité génomique',
      'Microenvironnement tumoral, angiogenèse et transition métastatique',
      'Échappement immunitaire et points de contrôle (PD-1/PD-L1, CTLA-4)',
    ],
    'Biostatistiques & Planification Expérimentale': [
      'Tests paramétriques, ANOVA et régression linéaire en biologie',
      'Analyse multivariée (ACP), puissance statistique et correction FDR',
    ],
  },
  'Master 2 (M2)': {
    'Biologie Structurale & Protéomique': [
      'Spectrométrie de masse quantitative (LC-MS/MS) et phosphoprotéomique',
      'Cristallographie aux rayons X, RMN et prédiction structurale AlphaFold',
      'Interactions protéine-protéine et criblage de ligands',
    ],
    'Thérapie Génique & CRISPR': [
      'Ingénierie CRISPR-Cas9, Base Editing et Prime Editing',
      'Vecteurs viraux thérapeutiques (AAV, lentivirus) et ciblage tissulaire',
      'Thérapies cellulaires CAR-T et ARN messagers thérapeutiques',
    ],
    'Pharmacologie Moléculaire & Découverte de Médicaments': [
      'Pharmacodynamie, affinité ligand-récepteur et criblage haut débit (HTS)',
      'Pharmacocinétique (ADME), biomarqueurs et essais cliniques phases I à IV',
    ],
  },
  Doctorat: {
    'Épigénétique & Dynamique de la Chromatine': [
      'Code des histones, complexes Polycomb/Trithorax et méthylation de l’ADN',
      'Architecture nucléaire 3D, boucles chromatiniennes (Hi-C, CTCF/cohésine)',
      'ARN non codants longs (lncRNA) et épitranscriptomique (m6A)',
    ],
    'Cryo-EM & Dynamique Macromoléculaire': [
      'Reconstruction 3D par cryo-microscopie électronique haute résolution (SPA)',
      'Tomographie cryo-électronique in situ (cryo-ET) et complexes membranaires',
      'Simulations de dynamique moléculaire et paysages conformationnels',
    ],
    'Méthodologie de la Recherche & Rédaction Scientifique': [
      'Conception de protocoles expérimentaux contrôlés et reproductibilité',
      'Rédaction d’articles scientifiques, revue par les pairs et financement',
    ],
  },
  Chercheur: {
    'Biologie Synthétique & Systèmes': [
      'Circuits génétiques synthétiques : interrupteurs bistables et oscillateurs',
      'Modélisation stochastique des réseaux de régulation génique',
      'Cellules minimales et ingénierie métabolique par flux balance analysis (FBA)',
    ],
    'Immuno-oncologie & Médecine Translationnelle': [
      'Néoantigènes tumoraux et vaccins personnalisés à ARNm',
      'Résistance aux inhibiteurs de points de contrôle et épuisement lymphocytaire T',
      'Biopsies liquides, ADN tumoral circulant (ctDNA) et suivi longitudinal',
    ],
    'IA Scientifique & Biologie Computationnelle Avancée': [
      'Modèles de langage protéiques (PLM) et conception de novo d’enzymes',
      'Intégration multi-omique spatiale et jumeaux numériques cellulaires',
    ],
  },
};

export const YEAR_PROGRAM_METADATA: Record<string, YearProgramMetadata> = {
  'Tronc Commun (Lycée)': {
    niveau: 'Tronc Commun (Lycée)',
    yearNumber: 1,
    cycleLabel: 'Année 1 · Lycée',
    targetAudience: 'Débutant complet ou élève entrant au lycée — aucun prérequis universitaire.',
    prerequisites: 'Notions élémentaires de sciences naturelles (vivant, eau, énergie).',
    overview:
      'Pose les bases indispensables de la biologie : comprendre comment fonctionne une cellule, comment vivent les plantes, comment circulent la matière et l’énergie dans un écosystème et comment observer le vivant.',
    estimatedHours: 36,
    keyOutcomes: [
      'Lire et interpréter une observation microscopique cellulaire',
      'Expliquer les échanges dans un écosystème et les réseaux trophiques',
      'Maîtriser les cycles de reproduction sexuée et asexuée des végétaux',
    ],
  },
  '1ère Bac (Lycée)': {
    niveau: '1ère Bac (Lycée)',
    yearNumber: 2,
    cycleLabel: 'Année 2 · Lycée',
    targetAudience: 'Apprenant maîtrisant les bases cellulaires du Tronc Commun.',
    prerequisites: 'Organisation de la cellule, nutrition et notions d’écologie.',
    overview:
      'Explore comment les organismes communiquent en interne (nerfs et hormones comme l’insuline), comment les plantes fabriquent la matière organique par photosynthèse et comment la Terre conserve la mémoire du vivant.',
    estimatedHours: 42,
    keyOutcomes: [
      'Décrire la naissance et la propagation d’un potentiel d’action et le rôle des synapses',
      'Expliquer l’homéostasie glycémique par les hormones pancréatiques',
      'Relier la photosynthèse à la production de glucides et aux cycles du carbone',
    ],
  },
  '2ème Bac (Lycée)': {
    niveau: '2ème Bac (Lycée)',
    yearNumber: 3,
    cycleLabel: 'Année 3 · Baccalauréat',
    targetAudience: 'Préparation complète au niveau Baccalauréat ou mise à niveau pré-universitaire.',
    prerequisites: 'Bases de physiologie nerveuse/hormonale et photosynthèse de 1ère Bac.',
    overview:
      'Année charnière couvrant les 3 piliers du Baccalauréat scientifique : production d’ATP (respiration, fermentation, muscle), génétique moléculaire et mendélienne (ADN, transcription, traduction, arbres généalogiques) et immunologie.',
    estimatedHours: 54,
    keyOutcomes: [
      'Calculer les bilans énergétiques en ATP de la respiration et des fermentations',
      'Passer d’une séquence d’ADN à un polypeptide et résoudre des croisements mendéliens',
      'Analyser une réponse immunitaire innée, humorale et cellulaire',
    ],
  },
  'L1 (Licence 1)': {
    niveau: 'L1 (Licence 1)',
    yearNumber: 4,
    cycleLabel: 'Année 4 · Université L1',
    targetAudience: 'Entrée dans l’enseignement supérieur en sciences de la vie (niveau Bac acquis).',
    prerequisites: 'Programme complet de 2ème Bac (ADN, ATP, bases de génétique).',
    overview:
      'Consolidation universitaire rigoureuse : architecture fine des organites cellulaires, structure chimique des biomolécules (acides aminés, glucides, lipides, nucléotides), génétique formelle avancée et évolution du vivant.',
    estimatedHours: 70,
    keyOutcomes: [
      'Maîtriser les transports membranaires, le trafic vésiculaire et la mitose',
      'Identifier et analyser la structure 3D des protéines, glucides, lipides et acides nucléiques',
      'Construire des cartes génétiques factorielles et appliquer la loi de Hardy-Weinberg',
    ],
  },
  'L2 (Licence 2)': {
    niveau: 'L2 (Licence 2)',
    yearNumber: 5,
    cycleLabel: 'Année 5 · Université L2',
    targetAudience: 'Étudiant ayant validé les bases de L1 en biologie cellulaire et biochimie.',
    prerequisites: 'Biologie cellulaire L1, biochimie structurale et génétique fondamentale.',
    overview:
      'Cœur mécanistique de la biologie moderne : mécanismes moléculaires de réplication/transcription/traduction, cinétique enzymatique et métabolisme énergétique complet, grande physiologie des systèmes et microbiologie.',
    estimatedHours: 80,
    keyOutcomes: [
      'Modéliser une cinétique enzymatique de Michaelis-Menten et ses inhibitions',
      'Relier le cycle de Krebs et la chaîne respiratoire à la synthèse d’ATP',
      'Comprendre les régulations physiologiques (cœur, poumon, rein, neurone) et bactériennes',
    ],
  },
  'L3 (Licence 3)': {
    niveau: 'L3 (Licence 3)',
    yearNumber: 6,
    cycleLabel: 'Année 6 · Université L3',
    targetAudience: 'Préparation à la spécialisation Master et autonomie de laboratoire.',
    prerequisites: 'Biologie moléculaire, enzymologie et physiologie de L2.',
    overview:
      'Maîtrise des outils expérimentaux et concepts avancés : génie génétique (clonage, qPCR, séquençage NGS), immunologie moléculaire (V(D)J, CMH, cytokines), neurobiologie cellulaire et biologie du développement.',
    estimatedHours: 85,
    keyOutcomes: [
      'Concevoir un protocole de clonage plasmidique, de qPCR ou de production recombinante',
      'Expliquer la diversité des récepteurs immunitaires et l’activation lymphocytaire',
      'Analyser la plasticité synaptique et les axes embryonnaires contrôlés par les gènes Hox',
    ],
  },
  'Master 1 (M1)': {
    niveau: 'Master 1 (M1)',
    yearNumber: 7,
    cycleLabel: 'Année 7 · Master 1',
    targetAudience: 'Étudiant de niveau Licence souhaitant maîtriser la recherche biomédicale et les données omiques.',
    prerequisites: 'Biologie moléculaire, génie génétique et immunologie de L3.',
    overview:
      'Transition vers la recherche : analyse bioinformatique des génomes et transcriptomes (RNA-seq, single-cell), biologie du cancer et voies de signalisation oncogéniques, et rigueur biostatistique.',
    estimatedHours: 90,
    keyOutcomes: [
      'Interpréter une analyse RNA-seq différentielle et des trajectoires single-cell',
      'Cartographier les voies MAPK, PI3K/AKT/mTOR et les points de contrôle tumoraux',
      'Choisir le test statistique adapté et contrôler les faux positifs (FDR)',
    ],
  },
  'Master 2 (M2)': {
    niveau: 'Master 2 (M2)',
    yearNumber: 8,
    cycleLabel: 'Année 8 · Master 2',
    targetAudience: 'Futur ingénieur de recherche ou doctorant.',
    prerequisites: 'Génomique, signalisation cellulaire et biostatistiques de M1.',
    overview:
      'Pointe technologique des sciences biomédicales : protéomique quantitative, biologie structurale (rayons X, RMN, AlphaFold), édition génomique CRISPR/Prime Editing, vecteurs viraux, CAR-T et pharmacologie translationnelle.',
    estimatedHours: 95,
    keyOutcomes: [
      'Comparer les approches de biologie structurale expérimentale et prédictive',
      'Concevoir une stratégie thérapeutique CRISPR, AAV, CAR-T ou ARNm',
      'Évaluer un candidat médicament de la cible moléculaire aux phases cliniques',
    ],
  },
  Doctorat: {
    niveau: 'Doctorat',
    yearNumber: 9,
    cycleLabel: 'Année 9 · Doctorat',
    targetAudience: 'Doctorant ou autodidacte visant l’expertise recherche de niveau thèse.',
    prerequisites: 'Master 2 en biologie moléculaire, structurale ou biomédicale.',
    overview:
      'Niveau doctoral approfondi : dynamique de la chromatine et épigénétique 3D, cryo-microscopie électronique haute résolution et dynamique moléculaire, et conduite autonome d’un programme de recherche publiable.',
    estimatedHours: 110,
    keyOutcomes: [
      'Relier le code des histones, l’architecture 3D (Hi-C) et les ARN non codants',
      'Comprendre la reconstruction 3D par cryo-EM SPA et cryo-ET in situ',
      'Structurer un protocole reproductible et un manuscrit scientifique rigoureux',
    ],
  },
  Chercheur: {
    niveau: 'Chercheur',
    yearNumber: 10,
    cycleLabel: 'Année 10 · Chercheur',
    targetAudience: 'Chercheur confirmé, post-doctorant ou passionné explorant les frontières actuelles.',
    prerequisites: 'Formation doctorale en sciences de la vie.',
    overview:
      'Frontières contemporaines de la biologie : circuits génétiques synthétiques, modélisation stochastique et métabolique, vaccins personnalisés à néoantigènes, biopsies liquides et conception de protéines par IA.',
    estimatedHours: 120,
    keyOutcomes: [
      'Concevoir des circuits génétiques synthétiques (interrupteurs, oscillateurs) et modèles FBA',
      'Analyser les stratégies de médecine de précision en immuno-oncologie',
      'Utiliser les modèles de langage protéiques et l’intégration multi-omique spatiale',
    ],
  },
};

export function getGradeCategory(id: GradeCategoryId): GradeCategory {
  return GRADE_CATEGORIES.find((c) => c.id === id) ?? GRADE_CATEGORIES[1];
}

export function getNiveauxForCategory(categoryId: GradeCategoryId | 'all'): string[] {
  if (categoryId === 'all') {
    return Object.keys(CURRICULUM);
  }
  return getGradeCategory(categoryId).subLevels.filter((lvl) => Boolean(CURRICULUM[lvl]));
}

export function getCategoryForNiveau(niveau: string): GradeCategoryId {
  for (const cat of GRADE_CATEGORIES) {
    if (cat.subLevels.includes(niveau)) {
      return cat.id;
    }
  }
  return 'licence';
}

export function getNiveaux(): string[] {
  return Object.keys(CURRICULUM);
}

export function getMatieres(niveau: string): string[] {
  return Object.keys(CURRICULUM[niveau] ?? {});
}

export function getChapitres(niveau: string, matiere: string): string[] {
  return CURRICULUM[niveau]?.[matiere] ?? [];
}

export function getYearMetadata(niveau: string): YearProgramMetadata {
  return (
    YEAR_PROGRAM_METADATA[niveau] ?? {
      niveau,
      yearNumber: 1,
      cycleLabel: niveau,
      targetAudience: 'Apprenant autonome en biologie.',
      prerequisites: 'Aucun prérequis spécifique.',
      overview: 'Parcours complet et structuré pour maîtriser les fondamentaux de cette année.',
      estimatedHours: 40,
      keyOutcomes: ['Maîtriser les notions clés du programme'],
    }
  );
}

export function getOrderedChaptersInCategory(categoryId: GradeCategoryId): Array<{
  niveau: string;
  matiere: string;
  chapitre: string;
}> {
  const result: Array<{ niveau: string; matiere: string; chapitre: string }> = [];
  for (const niveau of getNiveauxForCategory(categoryId)) {
    for (const matiere of getMatieres(niveau)) {
      for (const chapitre of getChapitres(niveau, matiere)) {
        result.push({ niveau, matiere, chapitre });
      }
    }
  }
  return result;
}

export function getAllOrderedChapters(): Array<{
  categoryId: GradeCategoryId;
  niveau: string;
  matiere: string;
  chapitre: string;
}> {
  const result: Array<{
    categoryId: GradeCategoryId;
    niveau: string;
    matiere: string;
    chapitre: string;
  }> = [];
  for (const niveau of getNiveaux()) {
    const categoryId = getCategoryForNiveau(niveau);
    for (const matiere of getMatieres(niveau)) {
      for (const chapitre of getChapitres(niveau, matiere)) {
        result.push({ categoryId, niveau, matiere, chapitre });
      }
    }
  }
  return result;
}
