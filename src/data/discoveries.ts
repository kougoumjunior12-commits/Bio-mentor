import type { GradeCategoryId } from './curriculum.ts';

export type DiscoveryEraId =
  | 'prehistoire-antiquite'
  | 'moyen-age-renaissance'
  | 'xviii-xix'
  | 'xx-siecle'
  | 'xxi-nos-jours';

export interface DiscoveryEra {
  id: DiscoveryEraId;
  label: string;
  period: string;
}

export interface ScientificDiscovery {
  id: string;
  yearLabel: string;
  yearSort: number;
  era: DiscoveryEraId;
  title: string;
  researchers: string;
  discipline: string;
  summary: string;
  beforeDiscovery: string;
  keyExperiment: string;
  impactToday: string;
  linkedCourse: {
    categoryId: GradeCategoryId;
    niveau: string;
    matiere: string;
    chapitre: string;
  };
  pubmedQuery: string;
}

export const DISCOVERY_ERAS: DiscoveryEra[] = [
  {
    id: 'prehistoire-antiquite',
    label: 'Origines & Antiquité',
    period: 'Préhistoire – IIe s.',
  },
  {
    id: 'moyen-age-renaissance',
    label: 'Moyen Âge & Renaissance',
    period: 'XIIIe – XVIIe s.',
  },
  {
    id: 'xviii-xix',
    label: 'XVIIIe – XIXe siècles',
    period: '1735 – 1899',
  },
  {
    id: 'xx-siecle',
    label: 'XXe siècle',
    period: '1900 – 1999',
  },
  {
    id: 'xxi-nos-jours',
    label: 'XXIe siècle à nos jours',
    period: '2000 – aujourd’hui',
  },
];

export const SCIENTIFIC_DISCOVERIES: ScientificDiscovery[] = [
  {
    id: 'disc-domestication-plantes',
    yearLabel: 'v. -9000',
    yearSort: -9000,
    era: 'prehistoire-antiquite',
    title: 'Premières domestications végétales et sélection empirique',
    researchers: 'Premières communautés néolithiques',
    discipline: 'Agronomie & Génétique empirique',
    summary:
      'Sans connaître les lois de l’hérédité, les premiers agriculteurs sélectionnent génération après génération les épis ne s’égrenant pas et les animaux les plus dociles.',
    beforeDiscovery:
      'La survie dépendait exclusivement de la cueillette et de la chasse de variétés sauvages dispersées.',
    keyExperiment:
      'Conservation systématique des graines des plantes les plus productives à chaque récolte annuelle (sélection artificielle).',
    impactToday:
      'Socle de toute la sélection variétale moderne, de l’agroécologie et de la compréhension de l’évolution dirigée.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: 'Tronc Commun (Lycée)',
      matiere: 'Reproduction & Botanique',
      chapitre: 'Pollinisation, fécondation et formation des graines',
    },
    pubmedQuery: 'plant domestication artificial selection crop evolution',
  },
  {
    id: 'disc-hippocrate',
    yearLabel: 'v. -400',
    yearSort: -400,
    era: 'prehistoire-antiquite',
    title: 'Médecine rationnelle fondée sur l’observation clinique',
    researchers: 'Hippocrate de Cos et son école',
    discipline: 'Médecine & Physiologie',
    summary:
      'Sépare la maladie des superstitions surnaturelles : toute pathologie possède des causes naturelles observables liées au milieu, à l’alimentation et au corps.',
    beforeDiscovery:
      'Les maladies étaient attribuées à la colère divine ou à des esprits malveillants traités par incantations.',
    keyExperiment:
      'Consignation systématique des symptômes, de la température, des fluides corporels et de l’évolution temporelle des patients.',
    impactToday:
      'Naissance de la démarche clinique rigoureuse, de l’épidémiologie environnementale et de l’éthique médicale.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: 'Tronc Commun (Lycée)',
      matiere: 'Fondements du Vivant & Organisation Cellulaire',
      chapitre: 'Nutrition des êtres vivants et besoins nutritifs essentiels',
    },
    pubmedQuery: 'Hippocrates clinical observation history of medicine',
  },
  {
    id: 'disc-aristote',
    yearLabel: 'v. -340',
    yearSort: -340,
    era: 'prehistoire-antiquite',
    title: 'Première classification systématique des animaux et anatomie comparée',
    researchers: 'Aristote',
    discipline: 'Zoologie & Évolution',
    summary:
      'Décrit plus de 500 espèces animales, distingue les animaux pourvus de sang rouge (vertébrés) de ceux sans sang rouge (invertébrés) et observe le développement de l’embryon de poulet.',
    beforeDiscovery:
      'Aucune taxonomie comparative ordonnée du règne animal ni suivi chronologique de l’embryogenèse.',
    keyExperiment:
      'Dissections comparées et ouverture quotidienne d’œufs de poule incubés pour observer l’apparition progressive du cœur et des organes.',
    impactToday:
      'Préfigure l’anatomie comparée, l’embryologie descriptive et la biologie des organismes.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie des Organismes & Évolution',
      chapitre: 'Grands plans d’organisation du règne animal et végétal',
    },
    pubmedQuery: 'Aristotle comparative anatomy embryology history of biology',
  },
  {
    id: 'disc-galien',
    yearLabel: 'v. 170',
    yearSort: 170,
    era: 'prehistoire-antiquite',
    title: 'Rôle des nerfs moteurs et fonction des artères',
    researchers: 'Claude Galien',
    discipline: 'Neurophysiologie',
    summary:
      'Démontre expérimentalement que le cerveau et la moelle épinière commandent les muscles via les nerfs, et que les artères transportent du sang et non de l’air.',
    beforeDiscovery:
      'On pensait que les artères contenaient uniquement de l’air (« pneuma ») et que le cœur était le siège exclusif de la pensée.',
    keyExperiment:
      'Ligatures sélectives de nerfs périphériques et d’artères chez l’animal montrant la perte ciblée de fonction ou l’écoulement sanguin.',
    impactToday:
      'Premiers fondements expérimentaux de la neurophysiologie et de la physiologie animale.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: '1ère Bac (Lycée)',
      matiere: 'Communication Nerveuse & Hormonale',
      chapitre: 'Propriétés du nerf et naissance du potentiel d’action',
    },
    pubmedQuery: 'Galen experimental physiology nerves arteries history',
  },
  {
    id: 'disc-ibn-al-nafis',
    yearLabel: '1242',
    yearSort: 1242,
    era: 'moyen-age-renaissance',
    title: 'Découverte de la petite circulation pulmonaire',
    researchers: 'Ibn al-Nafis',
    discipline: 'Physiologie cardiovasculaire',
    summary:
      'Démontre que le sang du ventricule droit ne traverse pas la cloison cardiaque mais passe obligatoirement par les poumons pour s’y oxygéner avant de revenir au cœur gauche.',
    beforeDiscovery:
      'Le dogme galénique affirmait l’existence de pores invisibles dans le septum interventriculaire laissant filtrer le sang.',
    keyExperiment:
      'Analyse anatomique minutieuse de l’épaisseur et de l’étanchéité absolue de la paroi interventriculaire du cœur.',
    impactToday:
      'Compréhension exacte du couplage cœur-poumon et de l’hématose respiratoire.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Physiologie Animale',
      chapitre: 'Physiologie cardiovasculaire et régulation de la pression artérielle',
    },
    pubmedQuery: 'Ibn al-Nafis pulmonary circulation cardiovascular physiology',
  },
  {
    id: 'disc-vesale',
    yearLabel: '1543',
    yearSort: 1543,
    era: 'moyen-age-renaissance',
    title: 'Fondation de l’anatomie humaine moderne par dissection directe',
    researchers: 'André Vésale',
    discipline: 'Anatomie humaine',
    summary:
      'Publie « De humani corporis fabrica », corrigeant plus de 200 erreurs d’anatomie ancienne grâce à l’observation directe du corps humain.',
    beforeDiscovery:
      'L’enseignement médical répétait aveuglément des descriptions tirées de dissections anciennes d’animaux.',
    keyExperiment:
      'Dissections publiques méthodiques et planches anatomiques gravées à l’échelle réelle.',
    impactToday:
      'Principe fondamental de la science moderne : l’observation directe prime sur l’autorité des textes anciens.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie des Organismes & Évolution',
      chapitre: 'Grands plans d’organisation du règne animal et végétal',
    },
    pubmedQuery: 'Andreas Vesalius De humani corporis fabrica anatomy history',
  },
  {
    id: 'disc-harvey',
    yearLabel: '1628',
    yearSort: 1628,
    era: 'moyen-age-renaissance',
    title: 'Circulation sanguine complète en circuit fermé propulsée par le cœur',
    researchers: 'William Harvey',
    discipline: 'Physiologie cardiovasculaire',
    summary:
      'Prouve par le calcul quantitatif et l’observation des valvules veineuses que le cœur pompe continuellement le même sang en boucle fermée dans tout l’organisme.',
    beforeDiscovery:
      'On croyait que le sang était fabriqué sans cesse par le foie à partir des aliments et consommé en périphérie sans retour.',
    keyExperiment:
      'Calcul du débit cardiaque horaire (supérieur au poids total du corps) et compression des veines de l’avant-bras prouvant le sens unique vers le cœur.',
    impactToday:
      'Modélisation quantitative en physiologie cardiovasculaire et hémodynamique.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Physiologie Animale',
      chapitre: 'Physiologie cardiovasculaire et régulation de la pression artérielle',
    },
    pubmedQuery: 'William Harvey De Motu Cordis blood circulation physiology',
  },
  {
    id: 'disc-hooke',
    yearLabel: '1665',
    yearSort: 1665,
    era: 'moyen-age-renaissance',
    title: 'Invention du terme « Cellule » grâce au microscope composé',
    researchers: 'Robert Hooke',
    discipline: 'Biologie cellulaire',
    summary:
      'En observant de fines coupes de liège au microscope, identifie des logettes régulières qu’il baptise « cells » (cellules) dans son ouvrage Micrographia.',
    beforeDiscovery:
      'Les tissus vivants paraissaient homogènes et continus à l’œil nu.',
    keyExperiment:
      'Observation à l’aide d’un microscope à deux lentilles éclairé par une lampe à huile concentrée par une sphère d’eau.',
    impactToday:
      'Point de départ de toute la biologie cellulaire et de la microscopie moderne.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: 'Tronc Commun (Lycée)',
      matiere: 'Fondements du Vivant & Organisation Cellulaire',
      chapitre: 'La cellule, unité structurale et fonctionnelle du vivant',
    },
    pubmedQuery: 'Robert Hooke Micrographia cell discovery microscopy',
  },
  {
    id: 'disc-leeuwenhoek',
    yearLabel: '1676',
    yearSort: 1676,
    era: 'moyen-age-renaissance',
    title: 'Première observation des bactéries, protozoaires et spermatozoïdes',
    researchers: 'Antoni van Leeuwenhoek',
    discipline: 'Microbiologie',
    summary:
      'Avec des microscopes simples à une bille de verre atteignant $\\times 250$, révèle pour la première fois tout un monde d’« animalcules » unicellulaires vivants dans l’eau et la salive.',
    beforeDiscovery:
      'Personne n’imaginait l’existence d’organismes vivants microscopiques autonomes.',
    keyExperiment:
      'Observation d’infusions de poivre, d’eau de pluie et de plaque dentaire à travers des lentilles polies à la main.',
    impactToday:
      'Acte de naissance de la microbiologie et de l’étude des organismes unicellulaires.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Microbiologie Générale',
      chapitre: 'Structure bactérienne, paroi Gram+ / Gram- et croissance microbienne',
    },
    pubmedQuery: 'Antoni van Leeuwenhoek animalcules bacteria discovery microscopy',
  },
  {
    id: 'disc-linne',
    yearLabel: '1735',
    yearSort: 1735,
    era: 'xviii-xix',
    title: 'Nomenclature binomiale universelle et taxonomie hiérarchique',
    researchers: 'Carl von Linné',
    discipline: 'Systématique & Botanique',
    summary:
      'Institue dans Systema Naturae la règle universelle à deux noms latins (*Genre espèce*, ex : *Homo sapiens*) toujours utilisée dans tous les laboratoires du monde.',
    beforeDiscovery:
      'Chaque espèce portait de longues phrases descriptives variables selon les auteurs et les régions.',
    keyExperiment:
      'Classification comparée des organes floraux (étamines, pistils) et de milliers de spécimens botaniques et zoologiques.',
    impactToday:
      'Langage mondial unifié indispensable de l’écologie jusqu’aux bases de données génomiques (NCBI Taxonomy).',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie des Organismes & Évolution',
      chapitre: 'Phylogénie moléculaire et classification cladistique du vivant',
    },
    pubmedQuery: 'Carl Linnaeus binomial nomenclature taxonomy classification',
  },
  {
    id: 'disc-jenner',
    yearLabel: '1796',
    yearSort: 1796,
    era: 'xviii-xix',
    title: 'Invention de la vaccination immunitaire contre la variole',
    researchers: 'Edward Jenner',
    discipline: 'Immunologie',
    summary:
      'Démontre qu’inoculer une forme bénigne de virus bovin (vaccine) protège durablement contre la variole humaine mortelle grâce à une immunité croisée.',
    beforeDiscovery:
      'La variole décimait des populations entières et la variolisation comportait un risque élevé de déclencher la maladie grave.',
    keyExperiment:
      'Inoculation de lymphe de pustule de vaccine suivie d’une exposition contrôlée sans développement de variole.',
    impactToday:
      'A permis l’éradication mondiale complète de la variole (1980) et fondé l’immunologie préventive.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: '2ème Bac (Lycée)',
      matiere: 'Immunologie (Niveau Bac)',
      chapitre: 'Dysfonctionnements immunitaires, allergies, SIDA et vaccination',
    },
    pubmedQuery: 'Edward Jenner smallpox vaccination immunology history',
  },
  {
    id: 'disc-schleiden-schwann-virchow',
    yearLabel: '1838–1855',
    yearSort: 1855,
    era: 'xviii-xix',
    title: 'Théorie cellulaire : tout être vivant est fait de cellules issues d’autres cellules',
    researchers: 'Matthias Schleiden, Theodor Schwann & Rudolf Virchow',
    discipline: 'Biologie cellulaire',
    summary:
      'Unifie plantes et animaux autour de trois principes : la cellule est l’unité de structure, de fonction, et toute cellule provient d’une cellule préexistante (*Omnis cellula e cellula*).',
    beforeDiscovery:
      'On pensait que les cellules cristallisaient spontanément à partir d’un liquide informe (« blastème »).',
    keyExperiment:
      'Observations microscopiques comparées des tissus végétaux, embryons animaux et divisions mitotiques.',
    impactToday:
      'Un des trois grands principes unificateurs de toute la biologie moderne.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'Organisation structurale de la cellule procaryote et eucaryote',
    },
    pubmedQuery: 'cell theory Schleiden Schwann Virchow mitosis',
  },
  {
    id: 'disc-darwin',
    yearLabel: '1859',
    yearSort: 1859,
    era: 'xviii-xix',
    title: 'Théorie de l’évolution des espèces par sélection naturelle',
    researchers: 'Charles Darwin (et Alfred Russel Wallace)',
    discipline: 'Biologie évolutive',
    summary:
      'Explique comment la variabilité héritable au sein des populations, combinée à la survie et reproduction différentielle dans un milieu donné, engendre l’adaptation et l’arbre commun du vivant.',
    beforeDiscovery:
      'Le fixisme dominait : les espèces étaient considérées comme immuables et indépendantes les unes des autres.',
    keyExperiment:
      'Comparaison biogéographique des pinsons et tortues insulaires, couplée à l’étude des fossiles et de la sélection domestique.',
    impactToday:
      'Cadre explicatif central reliant génétique, écologie, résistance aux antibiotiques et évolution virale.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie des Organismes & Évolution',
      chapitre: 'Théorie synthétique de l’évolution, sélection naturelle et dérive génétique',
    },
    pubmedQuery: 'Charles Darwin natural selection evolutionary biology',
  },
  {
    id: 'disc-pasteur',
    yearLabel: '1861',
    yearSort: 1861,
    era: 'xviii-xix',
    title: 'Réfutation de la génération spontanée et théorie germinale des maladies',
    researchers: 'Louis Pasteur',
    discipline: 'Microbiologie',
    summary:
      'Prouve qu’aucun micro-organisme n’apparaît spontanément dans un bouillon stérilisé à l’abri des poussières de l’air, puis fonde l’asepsie et les vaccins atténués.',
    beforeDiscovery:
      'Beaucoup soutenaient que les microbes naissaient spontanément de la matière organique en décomposition.',
    keyExperiment:
      'Expérience célèbre des ballons à col de cygne stérilisés restant limpides tant qu’ils ne sont pas inclinés vers la poussière piégée.',
    impactToday:
      'Base de la stérilisation hospitalière, de la conservation alimentaire (pasteurisation) et de l’hygiène chirurgicale.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Microbiologie Générale',
      chapitre: 'Structure bactérienne, paroi Gram+ / Gram- et croissance microbienne',
    },
    pubmedQuery: 'Louis Pasteur swan neck flask germ theory microbiology',
  },
  {
    id: 'disc-mendel',
    yearLabel: '1866',
    yearSort: 1866,
    era: 'xviii-xix',
    title: 'Lois statistiques de l’hérédité particulaire (gènes et allèles)',
    researchers: 'Gregor Mendel',
    discipline: 'Génétique',
    summary:
      'Établit par le dénombrement mathématique de près de 28 000 plants de pois que les caractères héréditaires se transmettent par unités discrètes (ségrégation et assortiment indépendant).',
    beforeDiscovery:
      'L’hérédité était vue comme un mélange fluide irréversible des sangs des deux parents.',
    keyExperiment:
      'Croisements contrôlés de lignées pures de *Pisum sativum* sur 7 caractères discrets avec comptage exact sur $F_1$, $F_2$ et test-cross.',
    impactToday:
      'Fondement mathématique de la génétique classique, du conseil génétique et de la sélection génomique.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: '2ème Bac (Lycée)',
      matiere: 'Information Génétique & Génie Génétique',
      chapitre: 'Lois statistiques de la transmission des caractères héréditaires (Mendel)',
    },
    pubmedQuery: 'Gregor Mendel laws of inheritance genetics Pisum sativum',
  },
  {
    id: 'disc-miescher',
    yearLabel: '1869',
    yearSort: 1869,
    era: 'xviii-xix',
    title: 'Première isolation chimique de la « nucléine » (ADN)',
    researchers: 'Friedrich Miescher',
    discipline: 'Biochimie & Biologie moléculaire',
    summary:
      'Isole à partir de noyaux de globules blancs une substance riche en phosphore et dépourvue de soufre, chimiquement distincte de toute protéine : l’acide désoxyribonucléique.',
    beforeDiscovery:
      'On pensait que les noyaux cellulaires ne contenaient que des protéines classiques.',
    keyExperiment:
      'Extraction acido-alcaline douce de noyaux cellulaires isolés à partir de leucocytes purifiés.',
    impactToday:
      'Première purification physique de la molécule support de l’information héréditaire.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biochimie Structurale',
      chapitre: 'Nucléotides et structure tridimensionnelle des acides nucléiques',
    },
    pubmedQuery: 'Friedrich Miescher nuclein DNA discovery 1869',
  },
  {
    id: 'disc-cajal',
    yearLabel: '1888–1906',
    yearSort: 1888,
    era: 'xviii-xix',
    title: 'Doctrine du neurone et polarité dynamique des circuits cérébraux',
    researchers: 'Santiago Ramón y Cajal',
    discipline: 'Neurobiologie',
    summary:
      'Montre par coloration de Golgi que le système nerveux n’est pas un réseau fusionné continu mais un assemblage de cellules individuelles communicant à travers des fentes (synapses).',
    beforeDiscovery:
      'La théorie réticulaire affirmait que les fibres nerveuses étaient toutes fusionnées en un seul syncytium continu.',
    keyExperiment:
      'Imprégnation argentique de cerveaux embryonnaires révélant des axones se terminant librement près des dendrites voisines.',
    impactToday:
      'Toute la neuroscience moderne, des synapses chimiques aux connectomes cérébraux et réseaux neuronaux.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: '1ère Bac (Lycée)',
      matiere: 'Communication Nerveuse & Hormonale',
      chapitre: 'Transmission synaptique et intégration des messages nerveux',
    },
    pubmedQuery: 'Santiago Ramon y Cajal neuron doctrine synapse neuroscience',
  },
  {
    id: 'disc-fleming',
    yearLabel: '1928',
    yearSort: 1928,
    era: 'xx-siecle',
    title: 'Découverte de la pénicilline et ère des antibiotiques',
    researchers: 'Alexander Fleming (puis Florey & Chain)',
    discipline: 'Microbiologie & Pharmacologie',
    summary:
      'Observe qu’une moisissure (*Penicillium notatum*) inhibe la croissance de staphylocoques autour d’elle en sécrétant un composé bloquant la synthèse du peptidoglycane bactérien.',
    beforeDiscovery:
      'Une simple plaie infectée, pneumonie ou angine bactérienne était fréquemment mortelle.',
    keyExperiment:
      'Observation d’un halo clair de lyse bactérienne autour d’une colonie fongique contaminante sur boîte de Petri.',
    impactToday:
      'A sauvé des centaines de millions de vies et ouvert la recherche actuelle contre l’antibiorésistance.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Microbiologie Générale',
      chapitre: 'Métabolismes bactériens, antibiotiques et mécanismes de résistance',
    },
    pubmedQuery: 'Alexander Fleming penicillin antibiotic mechanism resistance',
  },
  {
    id: 'disc-krebs',
    yearLabel: '1937',
    yearSort: 1937,
    era: 'xx-siecle',
    title: 'Élucidation du cycle de l’acide citrique (Cycle de Krebs)',
    researchers: 'Hans Adolf Krebs',
    discipline: 'Biochimie & Bioénergétique',
    summary:
      'Découvre que l’oxydation des sucres et lipides dans la mitochondrie ne suit pas une chaîne linéaire mais une voie cyclique catalytique produisant $NADH$, $FADH_2$ et $CO_2$.',
    beforeDiscovery:
      'On connaissait des fragments de réactions d’acides organiques mais pas comment la cellule bouclait leur régénération.',
    keyExperiment:
      'Mesures manométriques de consommation d’$O_2$ dans des broyats de muscle de pigeon additionnés de citrate et de malonate.',
    impactToday:
      'Cœur du métabolisme énergétique cellulaire et cible majeure d’études en immunométabolisme et oncologie.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Enzymologie & Métabolisme',
      chapitre: 'Cycle de Krebs et chaîne respiratoire mitochondriale',
    },
    pubmedQuery: 'Hans Krebs citric acid cycle mitochondrial metabolism',
  },
  {
    id: 'disc-avery',
    yearLabel: '1944',
    yearSort: 1944,
    era: 'xx-siecle',
    title: 'Preuve que l’ADN (et non les protéines) est le support de l’hérédité',
    researchers: 'Oswald Avery, Colin MacLeod & Maclyn McCarty',
    discipline: 'Génétique moléculaire',
    summary:
      'Démontrent que le principe transformant capable de convertir des pneumocoques R inoffensifs en souches S virulentes est détruit par la DNase, jamais par les protéases ni la RNase.',
    beforeDiscovery:
      'La majorité des biochimistes pensait que seules les protéines (avec 20 acides aminés) étaient assez complexes pour porter les gènes.',
    keyExperiment:
      'Purification fractionnée d’extraits bactériens S et traitement enzymatique sélectif (protéase vs RNase vs DNase) avant transformation.',
    impactToday:
      'Déclenche la révolution moléculaire conduisant directement au séquençage et au génie génétique.',
    linkedCourse: {
      categoryId: 'lycee',
      niveau: '2ème Bac (Lycée)',
      matiere: 'Information Génétique & Génie Génétique',
      chapitre: 'Nature, structure et réplication semi-conservative de l’ADN',
    },
    pubmedQuery: 'Avery MacLeod McCarty DNA transforming principle 1944',
  },
  {
    id: 'disc-double-helice',
    yearLabel: '1953',
    yearSort: 1953,
    era: 'xx-siecle',
    title: 'Structure en double hélice de l’ADN et appariement complémentaire des bases',
    researchers: 'Rosalind Franklin, Maurice Wilkins, James Watson & Francis Crick',
    discipline: 'Biologie structurale & Moléculaire',
    summary:
      'Le cliché de diffraction aux rayons X n°51 de Rosalind Franklin et la modélisation stéréochimique révèlent deux brins antiparallèles appariés $A=T$ et $G\\equiv C$, expliquant immédiatement la réplication.',
    beforeDiscovery:
      'La géométrie spatiale de l’ADN et le mécanisme de copie fidèle d’un chromosome restaient inconnus.',
    keyExperiment:
      'Diffraction des rayons X sur fibres d’ADN hydratées (forme B, cliché 51) et règles d’équimolarité de Chargaff.',
    impactToday:
      'Fondement de toute la biologie moléculaire, des tests PCR au séquençage de génomes entiers.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Biologie Moléculaire',
      chapitre: 'Réplication de l’ADN chez les procaryotes et les eucaryotes',
    },
    pubmedQuery: 'DNA double helix Rosalind Franklin Watson Crick 1953',
  },
  {
    id: 'disc-operon-jacob-monod',
    yearLabel: '1961',
    yearSort: 1961,
    era: 'xx-siecle',
    title: 'Découverte de l’ARNm et de la régulation génique par opéron',
    researchers: 'François Jacob, Jacques Monod & André Lwoff',
    discipline: 'Biologie moléculaire',
    summary:
      'Expliquent comment une même cellule choisit quels gènes allumer ou éteindre selon son environnement grâce à des répresseurs, des opérateurs et un messager transitoire (ARNm).',
    beforeDiscovery:
      'On ignorait comment des cellules partageant exactement le même ADN pouvaient produire des enzymes différentes sur commande.',
    keyExperiment:
      'Étude génétique de mutants *lac* chez *E. coli* (expérience PaJaMo) et détection de l’ARN messager instable.',
    impactToday:
      'Clé de voûte de la régulation transcriptionnelle, de la différenciation cellulaire et de la biologie synthétique.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L2 (Licence 2)',
      matiere: 'Biologie Moléculaire',
      chapitre: 'Régulation de l’expression génique : opérons bactériens',
    },
    pubmedQuery: 'Jacob Monod lac operon mRNA gene regulation 1961',
  },
  {
    id: 'disc-margulis-endosymbiose',
    yearLabel: '1967',
    yearSort: 1967,
    era: 'xx-siecle',
    title: 'Origine endosymbiotique des mitochondries et des chloroplastes',
    researchers: 'Lynn Margulis',
    discipline: 'Évolution & Biologie cellulaire',
    summary:
      'Démontre que les mitochondries et les chloroplastes des cellules eucaryotes dérivent d’anciennes bactéries aérobies et cyanobactéries intégrées par symbiose il y a plus d’1,5 milliard d’années.',
    beforeDiscovery:
      'Les organites étaient supposés s’être formés graduellement par simple repliement interne de la membrane eucaryote.',
    keyExperiment:
      'Preuves concordantes : ADN circulaire propre, ribosomes 70S de type bactérien, double membrane et division autonome.',
    impactToday:
      'Explique l’origine de la complexité eucaryote et de la génétique mitochondriale maternelle.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L1 (Licence 1)',
      matiere: 'Biologie Cellulaire',
      chapitre: 'Mitochondries, chloroplastes et bioénergétique cellulaire',
    },
    pubmedQuery: 'Lynn Margulis endosymbiotic theory mitochondria chloroplasts',
  },
  {
    id: 'disc-mullis-pcr',
    yearLabel: '1983',
    yearSort: 1983,
    era: 'xx-siecle',
    title: 'Invention de la PCR (amplification en chaîne par polymérase)',
    researchers: 'Kary Mullis (et enzyme Taq de Thomas Brock)',
    discipline: 'Biotechnologies',
    summary:
      'Permet de multiplier une séquence d’ADN unique en milliards de copies en moins de deux heures par cycles thermiques grâce à la polymérase thermostable *Taq*.',
    beforeDiscovery:
      'Obtenir assez d’ADN d’un gène précis nécessitait des jours de clonage bactérien laborieux.',
    keyExperiment:
      'Alternance répétée de dénaturation ($95^\\circ\\text{C}$), hybridation d’amorces ($55\\text{–}62^\\circ\\text{C}$) et élongation ($72^\\circ\\text{C}$).',
    impactToday:
      'Indispensable au diagnostic médical (RT-qPCR), à la médecine légale, à la paléogénétique et au clonage.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L3 (Licence 3)',
      matiere: 'Génie Génétique & Biotechnologies',
      chapitre: 'PCR quantitative (qPCR), RT-PCR et électrophorèse capillaire',
    },
    pubmedQuery: 'polymerase chain reaction PCR qPCR biotechnology diagnostic',
  },
  {
    id: 'disc-genome-humain',
    yearLabel: '2003',
    yearSort: 2003,
    era: 'xxi-nos-jours',
    title: 'Achèvement du séquençage du Génome Humain (3 milliards de paires de bases)',
    researchers: 'Consortium International du Projet Génome Humain',
    discipline: 'Génomique',
    summary:
      'Cartographie l’ensemble des ~20 000 gènes codants et des vastes régions régulatrices non codantes de notre génome, ouvrant l’ère de la génomique et du séquençage haut débit (NGS).',
    beforeDiscovery:
      'Seule une fraction minime des gènes humains était séquencée et l’on estimait à tort qu’il existait plus de 100 000 gènes.',
    keyExperiment:
      'Séquençage Sanger automatisé sur banques BAC hiérarchiques et assemblage *shotgun* global en accès public ouvert.',
    impactToday:
      'Médecine génomique personnalisée, diagnostic rapide des maladies rares et bioinformatique moderne.',
    linkedCourse: {
      categoryId: 'master',
      niveau: 'Master 1 (M1)',
      matiere: 'Génomique & Bioinformatique',
      chapitre: 'Assemblage de génomes, annotation fonctionnelle et alignements multiples',
    },
    pubmedQuery: 'Human Genome Project sequencing genomics reference',
  },
  {
    id: 'disc-yamanaka-ipsc',
    yearLabel: '2006',
    yearSort: 2006,
    era: 'xxi-nos-jours',
    title: 'Reprogrammation de cellules adultes en cellules souches pluripotentes (iPSC)',
    researchers: 'Shinya Yamanaka (et John Gurdon pour le clonage)',
    discipline: 'Biologie du Développement & Épigénétique',
    summary:
      'Prouve qu’en introduisant seulement 4 facteurs de transcription (Oct4, Sox2, Klf4, c-Myc), une cellule adulte différenciée (fibroblaste) redevient pluripotente comme une cellule embryonnaire.',
    beforeDiscovery:
      'La différenciation cellulaire des mammifères était considérée comme un sens unique pratiquement irréversible.',
    keyExperiment:
      'Criblage combinatoire de 24 gènes candidats aboutissant au cocktail minimal des 4 facteurs de Yamanaka.',
    impactToday:
      'Modélisation de maladies humaines sur organoïdes personnalisés et thérapies cellulaires régénératives sans embryon.',
    linkedCourse: {
      categoryId: 'licence',
      niveau: 'L3 (Licence 3)',
      matiere: 'Biologie du Développement',
      chapitre: 'Cellules souches, différenciation et apoptose développementale',
    },
    pubmedQuery: 'Shinya Yamanaka induced pluripotent stem cells iPSC reprogramming',
  },
  {
    id: 'disc-crispr-cas9',
    yearLabel: '2012',
    yearSort: 2012,
    era: 'xxi-nos-jours',
    title: 'Ciseaux moléculaires programmables CRISPR-Cas9',
    researchers: 'Emmanuelle Charpentier & Jennifer Doudna',
    discipline: 'Édition génomique',
    summary:
      'Transforment un système immunitaire bactérien antiviral en un outil universel capable de couper ou corriger l’ADN exactement à n’importe quelle adresse grâce à un simple ARN guide synthétique.',
    beforeDiscovery:
      'Modifier un gène précis exigeait de reconstruire péniblement de nouvelles protéines (ZFN, TALEN) pour chaque cible.',
    keyExperiment:
      'Reconstitution *in vitro* du complexe Cas9 + ARN guide unique chimérique (sgRNA) clivant l’ADN cible de façon programmable.',
    impactToday:
      'Premières thérapies géniques CRISPR approuvées en clinique (drépanocytose) et accélération sans précédent de toute la recherche biologique.',
    linkedCourse: {
      categoryId: 'master',
      niveau: 'Master 2 (M2)',
      matiere: 'Thérapie Génique & CRISPR',
      chapitre: 'Ingénierie CRISPR-Cas9, Base Editing et Prime Editing',
    },
    pubmedQuery: 'Charpentier Doudna CRISPR Cas9 genome editing programmable',
  },
  {
    id: 'disc-cryo-em',
    yearLabel: '2013–2017',
    yearSort: 2017,
    era: 'xxi-nos-jours',
    title: 'Révolution de la résolution atomique par Cryo-Microscopie Électronique',
    researchers: 'Jacques Dubochet, Joachim Frank & Richard Henderson',
    discipline: 'Biologie structurale',
    summary:
      'La vitrification rapide des échantillons, les détecteurs directs d’électrons et le traitement algorithmique 3D permettent désormais de voir les complexes cellulaires géants à l’échelle atomique sans cristallisation.',
    beforeDiscovery:
      'De nombreux complexes membranaires et ribosomes flexibles refusaient de cristalliser pour les rayons X et apparaissaient flous en microscopie électronique.',
    keyExperiment:
      'Congélation ultrarapide en glace vitreuse amorphe et reconstruction 3D par maximum de vraisemblance de centaines de milliers de particules.',
    impactToday:
      'Révélation en temps quasi réel de structures de canaux ioniques, polymérases, spliceosomes et protéines de surface virales.',
    linkedCourse: {
      categoryId: 'doctorat',
      niveau: 'Doctorat',
      matiere: 'Cryo-EM & Dynamique Macromoléculaire',
      chapitre: 'Reconstruction 3D par cryo-microscopie électronique haute résolution (SPA)',
    },
    pubmedQuery: 'cryo-EM single particle analysis atomic resolution structural biology',
  },
  {
    id: 'disc-immunotherapie-checkpoints',
    yearLabel: '2018',
    yearSort: 2018,
    era: 'xxi-nos-jours',
    title: 'Immunothérapie du cancer par levée des freins immunitaires (CTLA-4 / PD-1)',
    researchers: 'James P. Allison & Tasuku Honjo',
    discipline: 'Immuno-oncologie',
    summary:
      'Plutôt que d’empoisonner la tumeur par chimiothérapie, les anticorps anti-CTLA-4 et anti-PD-1 débloquent les lymphocytes T du patient pour qu’ils détruisent eux-mêmes les cellules cancéreuses.',
    beforeDiscovery:
      'Les tentatives de vaccins anticancer échouaient parce que les tumeurs endormaient activement les lymphocytes T via les récepteurs inhibiteurs.',
    keyExperiment:
      'Blocage par anticorps monoclonaux des voies CTLA-4 et PD-1 entraînant des rémissions durables dans des modèles tumoraux métastatiques.',
    impactToday:
      'Quatrième pilier thérapeutique de l’oncologie moderne et base des combinaisons avec les vaccins à néoantigènes.',
    linkedCourse: {
      categoryId: 'master',
      niveau: 'Master 1 (M1)',
      matiere: 'Oncologie & Signalisation Cellulaire',
      chapitre: 'Échappement immunitaire et points de contrôle (PD-1/PD-L1, CTLA-4)',
    },
    pubmedQuery: 'Allison Honjo immune checkpoint blockade CTLA-4 PD-1 cancer immunotherapy',
  },
  {
    id: 'disc-arnm-modifie',
    yearLabel: '2005–2023',
    yearSort: 2020,
    era: 'xxi-nos-jours',
    title: 'ARNm modifié aux nucléosides et vaccins à nanoparticules lipidiques',
    researchers: 'Katalin Karikó & Drew Weissman',
    discipline: 'Biothérapies & Immunologie',
    summary:
      'La substitution de l’uridine par la pseudouridine (puis N1-méthylpseudouridine) supprime l’inflammation destructrice déclenchée par l’ARN synthétique tout en démultipliant la production de protéine protectrice.',
    beforeDiscovery:
      'Tout ARNm injecté était immédiatement détruit et déclenchait une alerte immunitaire toxique via les récepteurs TLR.',
    keyExperiment:
      'Incorporation de nucléosides chimiquement modifiés (comme dans les ARNt cellulaires) supprimant l’activation TLR7/8 sur cellules dendritiques.',
    impactToday:
      'Vaccins rapides contre les épidémies virales et essais prometteurs de vaccins personnalisés contre le cancer.',
    linkedCourse: {
      categoryId: 'master',
      niveau: 'Master 2 (M2)',
      matiere: 'Thérapie Génique & CRISPR',
      chapitre: 'Thérapies cellulaires CAR-T et ARN messagers thérapeutiques',
    },
    pubmedQuery: 'Kariko Weissman modified mRNA pseudouridine lipid nanoparticles',
  },
  {
    id: 'disc-alphafold',
    yearLabel: '2020–2024',
    yearSort: 2022,
    era: 'xxi-nos-jours',
    title: 'Prédiction de la structure 3D de presque toutes les protéines connues par IA (AlphaFold)',
    researchers: 'Demis Hassabis, John Jumper & David Baker',
    discipline: 'IA Scientifique & Biologie Structurale',
    summary:
      'L’apprentissage profond sur l’évolution des séquences prédit la structure atomique 3D des protéines à partir de leur seule séquence d’acides aminés et permet de concevoir des enzymes *de novo*.',
    beforeDiscovery:
      'Déterminer expérimentalement la structure d’une seule protéine exigeait souvent des mois à plusieurs années de travail de laboratoire.',
    keyExperiment:
      'Résolution du défi CASP14 avec précision quasi-expérimentale et ouverture de la base de >200 millions de structures prédites.',
    impactToday:
      'Accélère drastiquement la découverte de médicaments, l’enzymologie et la conception de protéines sur mesure.',
    linkedCourse: {
      categoryId: 'doctorat',
      niveau: 'Chercheur',
      matiere: 'IA Scientifique & Biologie Computationnelle Avancée',
      chapitre: 'Modèles de langage protéiques (PLM) et conception de novo d’enzymes',
    },
    pubmedQuery: 'AlphaFold protein structure prediction de novo protein design',
  },
  {
    id: 'disc-microrna-2024',
    yearLabel: '1993–2024',
    yearSort: 2024,
    era: 'xxi-nos-jours',
    title: 'Découverte des microARN (miARN) et régulation post-transcriptionnelle universelle',
    researchers: 'Victor Ambros & Gary Ruvkun',
    discipline: 'Épigénétique & Biologie Moléculaire',
    summary:
      'Révèlent que de minuscules ARN non codants (~22 nucléotides) contrôlent la stabilité et la traduction de milliers d’ARNm pour orchestrer le développement et l’identité des tissus.',
    beforeDiscovery:
      'On croyait la régulation des gènes gouvernée presque uniquement par des facteurs de transcription protéiques se fixant sur l’ADN.',
    keyExperiment:
      'Analyse génétique du nématode *C. elegans* montrant que le minuscule ARN non codant *lin-4* s’apparie à la région $3\'\\text{-UTR}$ de l’ARNm *lin-14* pour bloquer sa traduction.',
    impactToday:
      'Plus de 1 000 microARN humains impliqués dans le développement, les cancers, la cardiologie et les biomarqueurs sanguins.',
    linkedCourse: {
      categoryId: 'doctorat',
      niveau: 'Doctorat',
      matiere: 'Épigénétique & Dynamique de la Chromatine',
      chapitre: 'ARN non codants longs (lncRNA) et épitranscriptomique (m6A)',
    },
    pubmedQuery: 'Ambros Ruvkun microRNA post-transcriptional gene regulation',
  },
];
