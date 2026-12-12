export const COURSES_MASTER_DOCTORAT: Record<string, string> = {
  // === MASTER 1 (M1) ===
  'Master 1 (M1)::Génomique & Bioinformatique::Assemblage de génomes, annotation fonctionnelle et alignements multiples': `## 1. Définition complète et objectifs pédagogiques
La **génomique computationnelle** reconstruit la séquence continue d'un organisme à partir de millions de lectures fragmentées (**assemblage *de novo***), repère les gènes et éléments régulateurs (**annotation**) et compare les séquences évolutives par **alignements multiples** pour prédire les fonctions et domaines conservés.

## 2. Explication étape par étape
1. **Contrôle qualité et assemblage *de novo*** : filtrage des adaptateurs et bases de faible score Phred ($Q < 20$), puis construction de **contigs** via des graphes **De Bruijn** (découpage en $k$-mères, lectures courtes) ou **OLC** (Overlap-Layout-Consensus, lectures longues PacBio/Nanopore), suivis d'un *scaffolding* et de la mesure de complétude (**N50** et score **BUSCO**).
2. **Annotation structurale et fonctionnelle** : prédiction *ab initio* des cadres ouverts de lecture (ORF), sites d'épissage et ARNt/ARNr, couplée aux homologies (BLAST/DIAMOND contre UniProt, Pfam, InterPro, Gene Ontology).
3. **Alignements de séquences** : programmation dynamique exacte globale (Needleman-Wunsch) ou locale (Smith-Waterman), recherche heuristique rapide (BLAST avec $E$-value), et alignements multiples (MAFFT, MUSCLE) basés sur des matrices de substitution (BLOSUM62).

## 3. Exemples concrets et généraux
- **Assemblage hybride bactérien** : combiner des lectures longues Nanopore (qui franchissent les séquences répétées) avec des lectures courtes Illumina très précises permet d'obtenir un chromosome bactérien circulaire fermé sans aucune lacune.
- **Identification de motifs fonctionnels** : un alignement multiple de 50 orthologues d'une kinase révèle les résidus catalytiques strictement invariants (motif DFG, lysine catalytique) alors que les boucles de surface divergent.

## 4. Tableau des métriques et outils de génomique

| Étape | Métrique / Concept clé | Outils standards |
| :--- | :--- | :--- |
| Qualité des lectures | Score Phred ($Q30 = 99{,}9\\,\\%$ exactitude) | FastQC, Trimmomatic |
| Assemblage | **N50** (longueur médiane pondérée des contigs), **BUSCO** | SPAdes, Flye, Hifiasm |
| Alignement & Homologie | **$E$-value**, Identité %, BLOSUM62 | BLAST+, MAFFT, HMMER |

## 5. Résumé clé & Question de vérification
**À retenir :** Un génome assemblé est évalué par sa continuité (N50) et sa complétude biologique (BUSCO), puis interprété par alignement contre des banques évolutives conservées.
**Question :** Pourquoi les lectures courtes ($150\\,\\text{pb}$) seules produisent-elles souvent des assemblages fragmentés face aux régions répétées d'un génome ?`,

  'Master 1 (M1)::Génomique & Bioinformatique::Transcriptomique RNA-seq et analyse d’expression différentielle': `## 1. Définition complète et objectifs pédagogiques
Le **RNA-seq** mesure quantitativement l'ensemble des transcrits (ARNm, lncRNA) présents dans une population cellulaire à un instant donné, afin d'identifier les gènes significativement sur- ou sous-exprimés (**analyse différentielle**) et les voies biologiques activées entre deux conditions.

## 2. Explication étape par étape
1. **De l'ARN aux comptages bruts** : capture poly(A) ou déplétion des ARNr $\\rightarrow$ fragmentation $\\rightarrow$ ADNc $\\rightarrow$ séquençage $\\rightarrow$ alignement sensible à l'épissage (*STAR*, *HISAT2*) ou pseudo-alignement ultra-rapide (*Salmon*, *Kallisto*) $\\rightarrow$ matrice gènes $\\times$ échantillons.
2. **Normalisation et biais** : corriger la profondeur de séquençage et la longueur des transcrits (TPM/FPKM pour comparer des gènes entre eux ; facteurs de taille de **DESeq2** / **TMM d'edgeR** pour comparer des conditions).
3. **Modélisation statistique et tests multiples** : les comptages suivent une **loi binomiale négative** (surdispersion biologique). Les $p$-values sont ajustées pour tests multiples par la méthode de Benjamini-Hochberg (**FDR / $p_{\\text{adj}}$**).
4. **Enrichissement fonctionnel (ORA / GSEA)** : traduire la liste des gènes différentiels (visualisés sur **Volcano plot** : $\\log_2\\text{FoldChange}$ vs $-\\log_{10} p_{\\text{adj}}$) en voies biologiques enrichies (GO, KEGG, Reactome).

## 3. Exemples concrets et généraux
- **Réponse cellulaire à l'hypoxie** : un RNA-seq comparant des cellules en hypoxie ($1\\,\\%\\, O_2$) vs normoxie ($21\\,\\%\\, O_2$) met en évidence une induction forte des gènes cibles de HIF-1$\\alpha$ (enzymes glycolytiques, VEGF) dans le quadrant supérieur droit du Volcano plot.
- **Piège de l'effet lot (*batch effect*)** : si tous les échantillons contrôles ont été séquencés le lundi et les traités le vendredi, une ACP révèle la séparation technique qu'il faut inclure comme covariable dans le modèle linéaire généralisé.

## 4. Tableau des unités et visualisations RNA-seq

| Élément | Usage exact | Piège à éviter |
| :--- | :--- | :--- |
| **TPM** | Comparer l'expression relative de plusieurs gènes dans un même échantillon | Ne pas utiliser directement dans DESeq2 |
| **DESeq2 / edgeR** | Analyse différentielle sur **comptages bruts entiers** | Ne jamais fournir de valeurs déjà normalisées |
| **Volcano plot + GSEA** | Filtrer par amplitude ($|\\log_2FC|$) et significativité ($FDR < 0{,}05$) | Ignorer l'effet batch ou le manque de réplicats |

## 5. Résumé clé & Question de vérification
**À retenir :** Une analyse RNA-seq rigoureuse exige des réplicats biologiques vrais, des comptages bruts modélisés par loi binomiale négative et une correction FDR des tests multiples.
**Question :** Pourquoi doit-on obligatoirement appliquer une correction FDR (ex : Benjamini-Hochberg) lorsqu'on teste simultanément 20 000 gènes ?`,

  'Master 1 (M1)::Génomique & Bioinformatique::Séquençage unicellulaire (scRNA-seq) et trajectoires cellulaires': `## 1. Définition complète et objectifs pédagogiques
Contrairement au RNA-seq global (*bulk*) qui moyenne des millions de cellules, le **scRNA-seq (single-cell RNA sequencing)** capture le transcriptome de **chaque cellule individuelle** grâce au marquage microfluidique par codes-barres cellulaires et **UMI** (identifiants moléculaires uniques), révélant les populations rares et les transitions continues.

## 2. Explication étape par étape
1. **Capture microfluidique en gouttelettes** : chaque cellule est encapsulée avec une bille portant un **code-barres cellulaire** (identifiant la cellule d'origine) et des **UMI** aléatoires (éliminant les biais d'amplification PCR).
2. **Prétraitement & QC** : élimination des doublets, cellules vides et cellules lysées (taux élevé d'ARN mitochondrial), puis normalisation et sélection des gènes hautement variables (HVG).
3. **Réduction de dimension & Clustering** : ACP puis graphes de voisins ($k$-NN) et clustering (**Leiden/Louvain**) projetés en **UMAP / t-SNE**. Chaque cluster est annoté grâce à ses gènes marqueurs.
4. **Inférence de trajectoire (Pseudotemps) & Vélocité ARN** : ordonner les cellules le long d'un continuum de différenciation et utiliser le ratio ARN non épissé / ARN épissé (*RNA velocity*) pour prédire l'état futur de chaque cellule.

## 3. Exemples concrets et généraux
- **Atlas du microenvironnement tumoral** : le scRNA-seq permet de distinguer au sein d'une même biopsie les cellules tumorales, fibroblastes associés (CAF), macrophages M1/M2 et lymphocytes T épuisés.
- **Différenciation hématopoïétique** : le pseudotemps reconstruit les embranchements continus depuis la cellule souche jusqu'aux lignées érythroïde, myéloïde et lymphoïde.

## 4. Tableau comparatif Bulk RNA-seq vs Single-cell RNA-seq

| Critère | Bulk RNA-seq | scRNA-seq |
| :--- | :--- | :--- |
| Résolution | Moyenne de la population | **Cellule par cellule** |
| Détection des sous-types rares | Faible (noyés dans la masse) | **Excellente** |
| Taux de zéros (*dropout*) | Très faible | Élevé (matrices creuses) |

## 5. Résumé clé & Question de vérification
**À retenir :** Les UMI dédupliquent les transcrits par cellule unique, permettant à l'UMAP et au pseudotemps de cartographier l'hétérogénéité et les bifurcations cellulaires dynamiques.
**Question :** À quoi servent les séquences UMI (Unique Molecular Identifiers) ajoutées lors de la rétro-transcription en scRNA-seq ?`,

  'Master 1 (M1)::Génomique & Bioinformatique::Métagénomique environnementale et microbiome humain': `## 1. Définition complète et objectifs pédagogiques
La **métagénomique** étudie l'ensemble du matériel génétique extrait directement d'un environnement (intestin, peau, sol, océan) **sans culture préalable**, permettant de recenser les espèces non cultivables (majoritaires dans la nature) et d'inventorier les fonctions métaboliques de l'écosystème microbien.

## 2. Explication étape par étape
1. **Deux approches complémentaires** :
   - **Métabarcoding ciblé (ARNr 16S / ITS)** : amplifie et séquence un gène marqueur universel pour dresser le profil taxonomique (ASV/OTU) à faible coût.
   - **Métagénomique *shotgun* (totale)** : séquence tout l'ADN présent, identifiant bactéries, archées, champignons et virus jusqu'au niveau de la souche, tout en reconstituant les voies métaboliques et génomes complets (**MAGs**).
2. **Mesures d'écologie microbienne** :
   - **Diversité $\\alpha$** : richesse et équitabilité au sein d'un même échantillon (indices de Shannon, Chao1).
   - **Diversité $\\beta$** : dissimilarité entre échantillons (Bray-Curtis, UniFrac, visualisée par PCoA).
3. **Rôles physiologiques du microbiome humain** : synthèse de vitamines ($K, B_{12}$), fermentation des fibres en acides gras à chaîne courte (**butyrate** nourrissant les colonocytes), éducation immunitaire et barrière contre les pathogènes.

## 3. Exemples concrets et généraux
- **Dysbiose post-antibiotiques** : un traitement antibiotique à large spectre effondre la diversité $\\alpha$ intestinale, favorisant la prolifération opportuniste de *Clostridioides difficile* (traitable par transplantation de microbiote fécal).
- **Exploration océanique** : la métagénomique *shotgun* a révélé des milliers de nouveaux virus marins et de voies photo-hétérotrophes (protéorhodopsines) jusqu'alors invisibles en boîte de Petri.

## 4. Tableau comparatif Métabarcoding 16S vs Shotgun

| Critère | Amplicon 16S | Métagénomique Shotgun |
| :--- | :--- | :--- |
| Cible séquencée | Gène ARNr 16S uniquement | **Totalité de l'ADN de l'échantillon** |
| Résolution taxonomique | Genre (parfois espèce) | Espèce et souche (+ virus/eucaryotes) |
| Information fonctionnelle | Indirecte (prédite) | **Directe** (gènes métaboliques, résistance) |

## 5. Résumé clé & Question de vérification
**À retenir :** L'amplicon 16S photographie rapidement qui est présent, tandis que le shotgun révèle à la fois qui est présent et quelles fonctions métaboliques ou de résistance l'écosystème réalise réellement.
**Question :** Quelle information essentielle le séquençage *shotgun* fournit-il en plus du profil 16S lorsqu'on étudie la résistance aux antibiotiques d'un microbiote ?`,

  'Master 1 (M1)::Oncologie & Signalisation Cellulaire::Voies MAPK/ERK, PI3K/AKT/mTOR et récepteurs à activité tyrosine kinase': `## 1. Définition complète et objectifs pédagogiques
Les **récepteurs à activité tyrosine kinase (RTK)** (ex : EGFR, HER2, VEGFR) transduisent les signaux de facteurs de croissance extracellulaires vers l'intérieur de la cellule, activant deux cascades majeures : la voie **RAS–RAF–MEK–ERK (MAPK)** qui contrôle la prolifération, et la voie **PI3K–AKT–mTOR** qui gouverne la survie et la croissance métabolique.

## 2. Explication étape par étape
1. **Activation du RTK** : liaison du ligand $\\rightarrow$ dimérisation $\\rightarrow$ trans-autophosphorylation sur des résidus **tyrosine** intracellulaires, créant des sites d'ancrage pour les domaines **SH2 / PTB**.
2. **Voie MAPK / ERK** : recrutement de **Grb2–SOS** (GEF) $\\rightarrow$ activation de la petite GTPase **RAS** (échange GDP $\\rightarrow$ GTP) $\\rightarrow$ cascade de phosphorylations **RAF $\\rightarrow$ MEK $\\rightarrow$ ERK** $\\rightarrow$ entrée d'ERK dans le noyau activant *Myc*, *Fos/Jun* et la **Cycline D1**.
3. **Voie PI3K / AKT / mTOR** : la **PI3K** phosphoryle le $PIP_2$ en **$PIP_3$** à la membrane (freiné par la phosphatase suppresseur de tumeur **PTEN**). $PIP_3$ recrute **AKT**, qui inhibe l'apoptose (Bad, p53 via MDM2) et active **mTORC1** (synthèse protéique et croissance cellulaire).

## 3. Exemples concrets et généraux
- **Mutation activatrice KRAS G12D ou BRAF V600E** : bloque RAS ou BRAF en configuration active permanente en aval des RTK, rendant la cellule indépendante des facteurs de croissance externes (et résistante aux anticorps anti-EGFR en amont).
- **Inhibiteurs ciblés** : l'erlotinib inhibe le domaine kinase d'EGFR, le vémurafénib cible BRAF V600E et la rapamycine inhibe mTORC1.

## 4. Tableau comparatif des deux grandes voies en aval des RTK

| Voie | Second messager / Interrupteur | Cibles principales | Effet cellulaire dominant |
| :--- | :--- | :--- | :--- |
| **RAS–MAPK** | Petite GTPase **RAS** | RAF, MEK, ERK, Cycline D1 | Progression du cycle ($G_1 \\rightarrow S$), mitose |
| **PI3K–AKT–mTOR** | Lipide **$PIP_3$** (frein **PTEN**) | AKT, mTORC1, Bad, FoxO | Survie (anti-apoptose), synthèse protéique |

## 5. Résumé clé & Question de vérification
**À retenir :** Les RTK orchestrent prolifération (MAPK) et survie (PI3K/AKT) via des phosphorylations en cascade et des commutateurs moléculaires (RAS-GTP, $PIP_3$) dont les mutations constituent des moteurs oncogéniques classiques.
**Question :** Pourquoi une perte de fonction du gène suppresseur de tumeur **PTEN** suractive-t-elle la voie AKT/mTOR ?`,

  'Master 1 (M1)::Oncologie & Signalisation Cellulaire::Oncogènes, gènes suppresseurs de tumeurs (p53, Rb) et instabilité génomique': `## 1. Définition complète et objectifs pédagogiques
La transformation maligne résulte d'une accumulation multi-étapes d'altérations génétiques et épigénétiques conférant les **caractéristiques du cancer (*Hallmarks of Cancer*)**. Elles touchent deux classes opposées de gènes : les **proto-oncogènes** (mutés en gain de fonction dominant) et les **gènes suppresseurs de tumeurs** (inactivés de façon récessive, *théorie des deux coups de Knudson*).

## 2. Explication étape par étape
1. **Oncogènes (pédale d'accélérateur bloquée)** : une seule copie mutée suffit (mutation ponctuelle de *RAS*, amplification génique d'*HER2* ou *MYC*, translocation chromosomique *BCR-ABL* donnant le chromosome Philadelphie).
2. **Gènes suppresseurs de tumeurs (freins coupés — nécessitent l'inactivation des 2 allèles)** :
   - **Rb (*gardien du point de restriction $G_1/S$*)** : hypophosphorylé, Rb séquestre le facteur **E2F** ; phosphorylé par Cycline D-CDK4/6, Rb libère E2F et lance la phase S.
   - **TP53 (*gardien du génome*)** : activé par un stress génotoxique ou oncogénique, le tétramère p53 induit l'arrêt du cycle (**p21**), la réparation d'ADN ou l'**apoptose** (*Bax, Puma*). Muté dans $>50\\,\\%$ des cancers humains.
3. **Instabilité génomique** : déficits des systèmes de réparation (BRCA1/2, MMR) ou de ségrégation mitotique accélérant l'acquisition de mutations pilotes (*drivers*) et la sélection clonale darwinienne au sein de la tumeur.

## 3. Exemples concrets et généraux
- **Rétinoblastome héréditaire vs sporadique (Knudson)** : dans la forme familiale, l'enfant hérite déjà d'un allèle *RB1* muté dans toutes ses cellules ; un seul second événement somatique dans un rétinoblaste suffit à déclencher la tumeur précocement et souvent bilatéralement.
- **Létalité synthétique (inhibiteurs de PARP sur tumeurs BRCA1/2)** : les cellules mutées BRCA étant déjà privées de recombinaison homologue (HR), bloquer la réparation simple brin (PARP) provoque leur mort sélective tout en épargnant les tissus sains.

## 4. Tableau comparatif Oncogènes vs Suppresseurs de tumeurs

| Critère | Oncogène | Gène suppresseur de tumeur |
| :--- | :--- | :--- |
| Type de mutation | **Gain de fonction** (suractivation) | **Perte de fonction** (délétion, non-sens, méthylation) |
| Nombre d'allèles à altérer | **1 seul allèle** (effet dominant cellulaire) | **Les 2 allèles** (modèle de Knudson) |
| Exemples majeurs | *KRAS, BRAF, MYC, ERBB2 (HER2), BCR-ABL* | *TP53, RB1, APC, PTEN, BRCA1/2* |

## 5. Résumé clé & Question de vérification
**À retenir :** Un cancer naît de l'activation constitutive d'accélérateurs (oncogènes) combinée à la perte des deux copies des freins cellulaires (p53, Rb) et des gardiens de la réparation de l'ADN.
**Question :** Quel est le principe thérapeutique de la « létalité synthétique » exploitée par les inhibiteurs de PARP chez les patientes porteuses d'une mutation *BRCA1* ?`,

  'Master 1 (M1)::Oncologie & Signalisation Cellulaire::Microenvironnement tumoral, angiogenèse et transition métastatique': `## 1. Définition complète et objectifs pédagogiques
Une tumeur solide n'est pas un amas isolé de cellules malignes : c'est un écosystème complexe intégrant le **microenvironnement tumoral (TME)** (fibroblastes CAF, matrice extracellulaire, vaisseaux sanguins, cellules immunitaires), qui soutient l'**angiogenèse** et orchestre la dissémination **métastatique**.

## 2. Explication étape par étape
1. **Switch angiogénique (hypoxie > $1\\text{–}2\\,\\text{mm}$)** : au-delà de la limite de diffusion de l'$O_2$, l'hypoxie stabilise le facteur de transcription **HIF-1$\\alpha$**, qui induit la sécrétion de **VEGF** stimulant le bourgeonnement de néo-vaisseaux sanguins (souvent poreux et désorganisés).
2. **Cascade métastatique (processus multi-étapes sélectif)** :
   - **Transition Épithélio-Mésenchymateuse (EMT)** : perte de la **E-cadhérine** (jonctions adhérentes) sous l'effet de *Snail, Twist, ZEB1* $\\rightarrow$ acquisition d'un phénotype migratoire et invasif.
   - **Invasion locale & Intravasation** : dégradation de la lame basale par les métalloprotéases (**MMP-2/9**) et passage dans la circulation sanguine ou lymphatique (cellules tumorales circulantes, CTC).
   - **Extravasation & Colonisation (MET)** : survie au flux sanguin, arrêt dans un capillaire distant, transition inverse (MET) et adaptation à la niche métastatique (foie, poumon, os, cerveau).

## 3. Exemples concrets et généraux
- **Anti-angiogéniques (bévacizumab anti-VEGF)** : bloquent la néo-vascularisation tumorale et normalisent transitoirement les vaisseaux pour améliorer la délivrance des chimiothérapies.
- **Hypothèse « *Seed and Soil* » (Paget)** : les cellules tumorales (*graines*) ne colonisent efficacement que les organes (*sols*) dont les chimiokines et facteurs de croissance soutiennent leur survie.

## 4. Tableau des étapes critiques de l'invasion et de la métastase

| Étape | Mécanisme biologique clé | Marqueurs moléculaires |
| :--- | :--- | :--- |
| Angiogenèse | Réponse à l'hypoxie | HIF-1$\\alpha$, **VEGF** / VEGFR2 |
| **EMT** | Perte de polarité et cohésion épithéliale | $\\downarrow$ **E-cadhérine**, $\\uparrow$ Vimentine, N-cadhérine |
| Invasion matricielle | Protéolyse du collagène et lame basale | **MMP-2, MMP-9**, intégrines |

## 5. Résumé clé & Question de vérification
**À retenir :** Pour former une métastase, une cellule doit successivement déclencher l'angiogenèse (VEGF), rompre ses attaches via l'EMT, traverser les matrices via les MMP, survivre dans le sang puis s'adapter à un nouvel organe.
**Question :** Quel est le rôle critique de la perte d'expression de la E-cadhérine au début de la transition épithélio-mésenchymateuse (EMT) ?`,

  'Master 1 (M1)::Oncologie & Signalisation Cellulaire::Échappement immunitaire et points de contrôle (PD-1/PD-L1, CTLA-4)': `## 1. Définition complète et objectifs pédagogiques
Le concept d'**immunoédition tumorale** (3 E : *Élimination, Équilibre, Échappement*) explique comment le système immunitaire détruit d'abord les cellules naissantes anormales, mais finit par sélectionner des variants tumoraux capables d'éteindre les lymphocytes T cytotoxiques via les **points de contrôle immunitaire** (*immune checkpoints*).

## 2. Explication étape par étape
1. **Trois phases de l'immunoédition** : Élimination (détection des néoantigènes par CD8+ et NK) $\\rightarrow$ Équilibre (sélection darwinienne) $\\rightarrow$ Échappement (immunosuppression active).
2. **Mécanismes d'échappement** : perte d'expression du CMH I, sécrétion de cytokines suppressives (TGF-$\\beta$, IL-10), recrutement de cellules suppressives ($T_{\\text{reg}}$, MDSC) et surexpression de ligands inhibiteurs.
3. **Deux points de contrôle thérapeutiques majeurs** :
   - **CTLA-4 (ganglions, phase d'amorçage)** : entre en compétition avec CD28 pour lier B7 (CD80/86) avec une affinité supérieure et freiner l'activation initiale des T.
   - **PD-1 / PD-L1 (tumeur, phase effectrice)** : l'IFN-$\\gamma$ produit par les T actifs induit l'expression de **PD-L1** à la surface tumorale ; la liaison à **PD-1** sur le T CD8+ recrute la phosphatase SHP-2 et provoque l'**épuisement lymphocytaire T**.

## 3. Exemples concrets et généraux
- **Inhibiteurs de points de contrôle (ICI)** : les anticorps anti-CTLA-4 (ipilimumab) et anti-PD-1 / anti-PD-L1 (pembrolizumab, nivolumab) « lèvent le frein » immunitaire et réactivent les clones T spécifiques de la tumeur.
- **Tumeurs « chaudes » vs « froides »** : les tumeurs à forte charge mutationnelle (ex : déficit MMR / MSI-H) génèrent de nombreux néoantigènes, attirent beaucoup de lymphocytes (tumeur chaude) et répondent nettement mieux aux anti-PD-1.

## 4. Tableau comparatif des axes CTLA-4 vs PD-1/PD-L1

| Point de contrôle | Site d'action principal | Phase immunitaire régulée | Anticorps bloqueur (ICI) |
| :--- | :--- | :--- | :--- |
| **CTLA-4** | Organes lymphoïdes (ganglions) | Phase précoce d'activation (priming) | Anti-CTLA-4 |
| **PD-1 / PD-L1** | Tissus périphériques / Tumeur | Phase effectrice (lyse tumorale) | Anti-PD-1 / Anti-PD-L1 |

## 5. Résumé clé & Question de vérification
**À retenir :** Les immunothérapies par anticorps anti-PD-1/PD-L1 et anti-CTLA-4 ne tuent pas directement la tumeur : elles suppriment les signaux inhibiteurs pour restaurer la capacité destructrice des propres lymphocytes T du patient.
**Question :** Pourquoi l'association d'un anti-CTLA-4 et d'un anti-PD-1 peut-elle parfois provoquer des effets secondaires auto-immuns ?`,

  'Master 1 (M1)::Biostatistiques & Planification Expérimentale::Tests paramétriques, ANOVA et régression linéaire en biologie': `## 1. Définition complète et objectifs pédagogiques
Une expérience biologique rigoureuse exige une **planification statistique préalable** (randomisation, réplicats biologiques vrais vs réplicats techniques, taille d'échantillon) et le choix du test adéquat pour distinguer un effet biologique réel d'une fluctuation aléatoire d'échantillonnage.

## 2. Explication étape par étape
1. **Logique des tests d'hypothèses** : on formule l'hypothèse nulle $H_0$ (absence d'effet) et on calcule la **$p$-value** (probabilité d'observer un écart au moins aussi extrême si $H_0$ était vraie). Au seuil $\\alpha = 0{,}05$, on rejette $H_0$ si $p < 0{,}05$, tout en vérifiant l'**intervalle de confiance à 95 %** et la taille d'effet.
2. **Choix du test selon les conditions d'application** :
   - **2 groupes** : test *t* de Student (normalité + égalité des variances) ou test de Welch (variances inégales) ou test non paramétrique de **Mann-Whitney** (petits effectifs / non normal) / Wilcoxon (données appariées).
   - **3 groupes et plus** : **ANOVA à 1 ou 2 facteurs** (suivie de tests *post-hoc* de Tukey ou Dunnett pour contrôler l'inflation du risque $\\alpha$), ou **Kruskal-Wallis** en non-paramétrique.
3. **Corrélation et Régression linéaire** : Pearson ($r$) ou Spearman ($\\rho$) mesure l'association ; la régression ($Y = aX + b + \\varepsilon$) modélise la prédiction et vérifie la normalité/homoscédasticité des résidus.

## 3. Exemples concrets et généraux
- **Piège des réplicats techniques (pseudoréplication)** : mesurer 3 fois le même tube ou la même boîte de culture donne $n = 1$ réplicat biologique (et non $n = 3$) ; seuls 3 cultures ou animaux indépendants mesurent la vraie variabilité biologique.
- **Comparaison de 4 doses de médicament** : enchaîner 6 tests *t* deux à deux gonfle le risque de faux positif à $\\approx 26\\,\\%$ ; il faut utiliser une **ANOVA** suivie d'un test *post-hoc* adapté.

## 4. Tableau de décision des tests comparatifs usuels

| Nombre de groupes | Données appariées ? | Test paramétrique (Normalité OK) | Test non paramétrique |
| :--- | :--- | :--- | :--- |
| 2 groupes | Non | Test *t* de Student / Welch | **Mann-Whitney U** |
| 2 groupes | Oui | Test *t* apparié | **Wilcoxon** (rangs signés) |
| $\\ge 3$ groupes | Non | **ANOVA 1 facteur** + *post-hoc* | **Kruskal-Wallis** + Dunn |

## 5. Résumé clé & Question de vérification
**À retenir :** Une $p$-value seule ne prouve jamais la pertinence biologique ; elle doit s'accompagner de réplicats biologiques indépendants, de l'amplitude de l'effet et du contrôle des comparaisons multiples.
**Question :** Quel risque statistique augmente fortement si l'on réalise dix tests *t* de Student indépendants au seuil $\\alpha = 0{,}05$ au lieu d'une ANOVA unique ?`,

  'Master 1 (M1)::Biostatistiques & Planification Expérimentale::Analyse multivariée (ACP), puissance statistique et correction FDR': `## 1. Définition complète et objectifs pédagogiques
Face aux données modernes à haute dimension (génomique, protéomique, cytométrie), les méthodes d'**analyse multivariée** comme l'**ACP (Analyse en Composantes Principales)** résument la variance globale, tandis que le calcul de **puissance statistique** ($1-\\beta$) et la correction **FDR** évitent les faux négatifs et faux positifs massifs.

## 2. Explication étape par étape
1. **Analyse en Composantes Principales (ACP / PCA)** : méthode non supervisée qui projette des milliers de variables corrélées (ex : 20 000 gènes) sur quelques axes orthogonaux (**PC1, PC2...**) maximisant la variance expliquée. Révèle immédiatement regroupements biologiques, valeurs aberrantes (*outliers*) et effets techniques (*batch effects*).
2. **Puissance statistique ($1 - \\beta$, typiquement $\\ge 80\\,\\%$)** : probabilité de détecter un effet réel lorsqu'il existe (complément de l'erreur de type II $\\beta$). Dépend de la taille d'effet attendue, de la variance, de $\\alpha$ et surtout de la **taille d'échantillon $n$** (à calculer *a priori*).
3. **Correction des tests multiples (FWER vs FDR)** :
   - **Bonferroni** ($\alpha / m$) : contrôle la probabilité d'un seul faux positif (très strict, peu puissant en omique).
   - **Benjamini-Hochberg (FDR)** : contrôle la **proportion attendue de faux positifs** parmi les résultats déclarés significatifs (standard en génomique/protéomique, ex : $FDR < 0{,}05$).

## 3. Exemples concrets et généraux
- **Contrôle qualité d'un jeu transcriptomique par ACP** : si la composante PC1 ($48\\,\\%$ de variance) sépare parfaitement « Traités » et « Témoins », le signal biologique domine ; si PC1 sépare « Hôpital A » et « Hôpital B », un effet lot technique doit être corrigé avant toute analyse.
- **Justification éthique de la taille d'échantillon** : trop peu d'échantillons rend l'étude sous-puissante (gaspillage et faux négatifs) ; trop d'échantillons gaspille ressources et animaux.

## 4. Tableau des types d'erreurs statistiques

| Décision du test | $H_0$ vraie (pas d'effet réel) | $H_0$ fausse (effet réel existant) |
| :--- | :--- | :--- |
| Rejeter $H_0$ | **Erreur Type I ($\alpha$, faux positif)** | **Puissance ($1 - \\beta$, vrai positif)** |
| Ne pas rejeter $H_0$ | Vrai négatif ($1 - \\alpha$) | **Erreur Type II ($\beta$, faux négatif)** |

## 5. Résumé clé & Question de vérification
**À retenir :** L'ACP inspecte la structure globale et les biais techniques sans a priori, la puissance guide le choix de $n$ avant l'expérience, et le FDR maintient un compromis optimal en analyse à grande échelle.
**Question :** Pourquoi préfère-t-on la correction de Benjamini-Hochberg (FDR) à la correction de Bonferroni lorsqu'on analyse 20 000 gènes en RNA-seq ?`,

  // === MASTER 2 (M2) ===
  'Master 2 (M2)::Biologie Structurale & Protéomique::Spectrométrie de masse quantitative (LC-MS/MS) et phosphoprotéomique': `## 1. Définition complète et objectifs pédagogiques
La **protéomique par spectrométrie de masse en tandem (LC-MS/MS)** identifie et quantifie à grande échelle des milliers de protéines et leurs **modifications post-traductionnelles (PTM)** (phosphorylation, ubiquitination, acétylation) au sein d'un extrait biologique complexe.

## 2. Explication étape par étape
1. **Workflow *Bottom-Up* (Shotgun Proteomics)** : extraction des protéines $\\rightarrow$ digestion spécifique par la **trypsine** (coupe après Lys/Arg) $\\rightarrow$ séparation des peptides par chromatographie liquide (**nano-LC**) $\\rightarrow$ ionisation douce par **électrospray (ESI)** $\\rightarrow$ mesure précise du rapport masse/charge ($m/z$) en **MS1** suivie de fragmentation (CID/HCD) des ions sélectionnés en **MS2** pour lire la séquence peptidique.
2. **Protéomique quantitative** : sans marquage (**Label-Free / LFQ**, intensité chromatographique MS1 ou DIA/SWATH) ou par marquage isotopique métabolique (**SILAC**) / chimique isobarique (**TMT**, multiplexage jusqu'à 18 échantillons en parallèle).
3. **Phosphoprotéomique** : les phosphopeptides étant peu abondants, ils sont enrichis sélectivement avant la LC-MS/MS par chromatographie d'affinité sur ions métalliques (**IMAC** ou bille **$TiO_2$**) pour cartographier en masse l'activation des voies de kinases.

## 3. Exemples concrets et généraux
- **Étude dynamique de signalisation par phosphoprotéomique** : stimuler des cellules par l'EGF pendant 1, 5 et 30 minutes puis quantifier les sites phosphorylés en TMT révèle l'ordre chronologique exact d'activation des substrats de la cascade EGFR-MAPK.
- **DIA (Data-Independent Acquisition)** : contrairement au DDA (qui ne fragmente que les pics les plus intenses), le DIA fragmente systématiquement toutes les fenêtres $m/z$, offrant une reproductibilité élevée sur de grandes cohortes.

## 4. Tableau comparatif des stratégies quantitatives en MS

| Stratégie | Moment du marquage | Multiplexage | Atout principal |
| :--- | :--- | :--- | :--- |
| **LFQ / DIA** | Aucun marquage | Illimité (runs séparés) | Coût réduit, adaptable aux biopsies cliniques |
| **SILAC** | Culture cellulaire (acides aminés lourds) | 2–3 conditions | Précision extrême (mélange avant extraction) |
| **TMT (Tandem Mass Tags)** | Après digestion (peptides) | Jusqu'à 16–18 échantillons | Haut débit sans valeur manquante intra-plex |

## 5. Résumé clé & Question de vérification
**À retenir :** En couplant nano-LC, ionisation ESI et fragmentation MS2, la spectrométrie de masse identifie les peptides par leur empreinte de masse exacte et suit quantitativement le protéome et ses phosphorylations dynamiques.
**Question :** Pourquoi utilise-t-on un enrichissement préalable sur colonne $TiO_2$ ou IMAC avant d'analyser le phosphoprotéome en spectrométrie de masse ?`,

  'Master 2 (M2)::Biologie Structurale & Protéomique::Cristallographie aux rayons X, RMN et prédiction structurale AlphaFold': `## 1. Définition complète et objectifs pédagogiques
Comprendre comment fonctionne une macromolécule exige de connaître la position 3D de ses atomes à l'échelle de l'angström ($\\text{Å}$). La **biologie structurale** combine aujourd'hui trois méthodes expérimentales majeures (**cristallographie X, RMN, cryo-EM**) et la révolution de la prédiction computationnelle par apprentissage profond (**AlphaFold**).

## 2. Explication étape par étape
1. **Cristallographie aux rayons X** : formation d'un cristal ordonné de protéine purifiée $\\rightarrow$ diffraction d'un faisceau de rayons X (résolution du problème de phase par remplacement moléculaire ou SAD) $\\rightarrow$ carte de densité électronique $\\rightarrow$ modèle atomique statique haute résolution ($1{,}2\\text{–}2{,}5\\,\\text{Å}$), quelle que soit la taille de la protéine.
2. **RMN en solution (Résonance Magnétique Nucléaire)** : mesure des couplages magnétiques des noyaux ($^1H, ^{13}C, ^{15}N$) de protéines purifiées en solution physiologique. Capturant la **dynamique conformationnelle** et les régions flexibles, mais limitée aux protéines de petite à moyenne taille ($< 40\\text{ kDa}$).
3. **AlphaFold 2 / 3 (IA structurale)** : exploite les alignements multiples co-évolutifs (MSA) et des réseaux de transformeurs géométriques (*Evoformer* / module de diffusion) pour prédire avec une précision quasi atomique la structure 3D des protéines et de leurs complexes, accompagnée d'un score de confiance local (**pLDDT**) et de positionnement relatif (**PAE**).

## 3. Exemples concrets et généraux
- **Complémentarité AlphaFold + Expérience** : un modèle AlphaFold à haut pLDDT ($>90$) sert désormais de modèle de départ pour résoudre instantanément les phases d'un cristal X ou guider le placement dans une carte de cryo-EM.
- **Régions intrinsèquement désordonnées (IDR)** : AlphaFold prédit un pLDDT bas ($<50$) avec des rubans flottants précisément là où la RMN confirme l'absence de structure fixe stable en solution.

## 4. Tableau comparatif des approches structurales

| Méthode | État de l'échantillon | Limite de taille | Force distinctive |
| :--- | :--- | :--- | :--- |
| **Cristallographie X** | Cristal solide ordonné | Aucune (si cristallise) | Très haute résolution atomique (ligands, eau) |
| **RMN** | Solution liquide | $\\lesssim 40\\text{ kDa}$ | **Dynamique en temps réel** à température physiologique |
| **AlphaFold (IA)** | Séquence primaire seule | Rapide jusqu'à complexes moyens | Couverture à l'échelle du protéome entier |

## 5. Résumé clé & Question de vérification
**À retenir :** Chaque méthode éclaire un aspect complémentaire : la cristallographie fige le détail atomique, la RMN observe la danse dynamique en solution et AlphaFold prédit l'architecture 3D depuis la séquence tout en quantifiant son incertitude (pLDDT).
**Question :** Que signifie généralement un score de confiance pLDDT inférieur à 50 sur un tronçon d'une protéine prédite par AlphaFold ?`,

  'Master 2 (M2)::Biologie Structurale & Protéomique::Interactions protéine-protéine et criblage de ligands': `## 1. Définition complète et objectifs pédagogiques
Les protéines agissent rarement isolées : elles forment des réseaux d'**interactions protéine-protéine (PPI)** ou interagissent avec de petites molécules (**ligands**). Mesurer avec précision la thermodynamique et la cinétique de ces liaisons ($K_d, k_{\\text{on}}, k_{\\text{off}}$) est au cœur de la biologie mécanistique et de la conception de médicaments.

## 2. Explication étape par étape
1. **Cartographie des interactomes** : **co-immunoprécipitation (Co-IP / AP-MS)** pour capturer des complexes natifs endogènes ; **marquage de proximité (BioID / TurboID)** pour détecter des interactions transitoires en cellules vivantes ; double hybride en levure (Y2H).
2. **Mesure biophysique des paramètres de liaison ($P + L \\rightleftharpoons PL$)** :
   - **$K_d = \\frac{[P][L]}{[PL]} = \\frac{k_{\\text{off}}}{k_{\\text{on}}}$** : constante de dissociation à l'équilibre (plus $K_d$ est petit, plus l'affinité est forte).
   - **SPR (Résonance Plasmonique de Surface / Biacore)** : mesure sans marquage en temps réel l'association ($k_{\\text{on}}$) et la dissociation ($k_{\\text{off}}$) sur puce capteur.
   - **ITC (Calorimétrie de Titration Isotherme)** : mesure directement en solution la chaleur de réaction pour obtenir $K_d$, la stœchiométrie ($n$), l'enthalpie ($\\Delta H$) et l'entropie ($\\Delta S$).
3. **Criblage de ligands (*Fragment-Based* & virtuel)** : criblage de petits fragments ($<300\\,\\text{Da}$) par RMN, cristallographie ou DSF (*thermal shift*), puis optimisation structurale par chimie médicinale.

## 3. Exemples concrets et généraux
- **Temps de résidence ($1/k_{\\text{off}}$) d'un médicament** : deux candidats peuvent avoir le même $K_d$, mais celui possédant un $k_{\\text{off}}$ très lent reste fixé bien plus longtemps sur sa cible *in vivo* malgré l'élimination plasmatique.
- **TurboID dans les synapses** : une biotine ligase fusionnée à une protéine synaptique marque en 10 minutes toutes les protéines voisines dans un rayon de $10\\,\\text{nm}$, identifiées ensuite sur billes streptavidine par LC-MS/MS.

## 4. Tableau des méthodes biophysiques d'interaction

| Technique | Paramètres mesurés | Marquage requis ? | Atout clé |
| :--- | :--- | :--- | :--- |
| **SPR** | $k_{\\text{on}}$, $k_{\\text{off}}$, $K_d$ | Non (immobilisation 1 partenaire) | Cinétique temps réel à faible quantité |
| **ITC** | $K_d, n, \\Delta H, \\Delta S$ | Non (tout en solution) | Thermodynamique complète |
| **AP-MS / TurboID** | Liste des partenaires in vivo | Étiquette ou biotine | Découverte sans biais dans la cellule |

## 5. Résumé clé & Question de vérification
**À retenir :** L'AP-MS et le marquage de proximité cartographient *qui* interagit dans la cellule, tandis que la SPR et l'ITC quantifient *avec quelle force, stœchiométrie et vitesse* le complexe se forme et se dissocie.
**Question :** Un ligand A a un $K_d = 5\\,\\text{nM}$ et un ligand B un $K_d = 5\\,\\mu\\text{M}$ pour le même récepteur : lequel a la plus forte affinité, et d'un facteur combien ?`,

  'Master 2 (M2)::Thérapie Génique & CRISPR::Ingénierie CRISPR-Cas9, Base Editing et Prime Editing': `## 1. Définition complète et objectifs pédagogiques
Dérivé de l'immunité adaptative bactérienne, le système **CRISPR-Cas9** permet d'éditer précisément n'importe quelle séquence génomique en guidant une endonucléase vers un site choisi grâce à un court **ARN guide (sgRNA)** adjacent à un motif **PAM** (ex : $5'\\text{-NGG-}3'$ pour *SpCas9*). Les outils de nouvelle génération (**Base Editing** et **Prime Editing**) corrigent des mutations sans casser les deux brins d'ADN.

## 2. Explication étape par étape
1. **CRISPR-Cas9 classique (cassure double-brin DSB)** :
   - **NHEJ** (majoritaire) : répare rapidement la coupure mais introduit de petites insertions/délétions (**indels**), idéal pour invalider (*knock-out*) un gène par décalage du cadre de lecture.
   - **HDR** (recombinaison homologue) : utilise une matrice d'ADN donneuse pour insérer précisément une séquence (*knock-in*), mais reste peu efficace hors phases $S/G_2$.
2. **Base Editing (BE)** : fusion d'une **Cas9 nickase (nCas9)** (ne coupant qu'un brin) avec une déaminase : **CBE** convertit $C\\cdot G \\rightarrow T\\cdot A$ et **ABE** convertit $A\\cdot T \\rightarrow G\\cdot C$, sans cassure double-brin et avec très peu d'indels.
3. **Prime Editing (PE, « chercher et remplacer »)** : fusion d'une **nCas9** avec une **transcriptase inverse (RT)** guidée par un **pegRNA** portant à la fois l'adresse cible et la matrice de correction souhaitée. Permet toutes les substitutions ponctuelles, petites insertions et délétions sans cassure double-brin.

## 3. Exemples concrets et généraux
- **Casgevy (thérapie de la drépanocytose / $\\beta$-thalassémie)** : édition *ex vivo* par CRISPR-Cas9 de l'enhancer du gène *BCL11A* dans les cellules souches hématopoïétiques du patient, réactivant la synthèse d'hémoglobine fœtale ($HbF$) protectrice.
- **CRISPRi / CRISPRa** : une **dCas9** catalytiquement morte fusionnée à un domaine répresseur (KRAB) ou activateur (VP64/p65) module réversiblement la transcription d'un gène sans toucher à sa séquence d'ADN.

## 4. Tableau comparatif des générations d'édition CRISPR

| Outil | Coupure de l'ADN | Modifications réalisables | Risque d'indels / réarrangements |
| :--- | :--- | :--- | :--- |
| **Cas9 nucléase** | Cassure double-brin | Knock-out (NHEJ) ou Knock-in (HDR) | Élevé (indels fréquents) |
| **Base Editor (CBE/ABE)** | Simple brin (nick) ou aucune | 4 transitions ($C\\leftrightarrow T$, $A\\leftrightarrow G$) | **Très faible** |
| **Prime Editor (PE)** | Simple brin (nick) | Toutes les 12 substitutions + petites indels | **Très faible** |

## 5. Résumé clé & Question de vérification
**À retenir :** Cas9 classique excelle pour éteindre un gène par NHEJ, alors que le Base Editing et le Prime Editing corrigent avec précision des mutations pathogènes sans déclencher les risques liés aux cassures double-brin.
**Question :** Quel motif court sur l'ADN cible (ex : $5'\\text{-NGG-}3'$) doit impérativement précéder ou suivre le site reconnu par l'ARN guide pour que SpCas9 puisse couper ?`,

  'Master 2 (M2)::Thérapie Génique & CRISPR::Vecteurs viraux thérapeutiques (AAV, lentivirus) et ciblage tissulaire': `## 1. Définition complète et objectifs pédagogiques
Pour délivrer un gène thérapeutique (ou un système CRISPR) à l'intérieur des cellules cibles d'un patient, la thérapie génique utilise principalement des **vecteurs viraux recombinants** rendus incapables de se répliquer (supprimés de leurs gènes pathogènes) : les **AAV (virus adéno-associés)** *in vivo* et les **lentivirus** *ex vivo*.

## 2. Explication étape par étape
1. **Vecteurs AAV (Adeno-Associated Virus)** :
   - Petit virus non enveloppé à ADN simple brin, capacité limitée ($\\approx 4{,}7\\,\\text{kb}$).
   - **Reste majoritairement épisomal** (non intégratif dans le génome hôte), assurant une expression durable dans les cellules qui ne se divisent pas (neurones, rétine, muscle, foie).
   - **Tropisme guidé par le sérotype de capside** : AAV9 franchit la barrière hémato-encéphalique (SNC, cœur), AAV8 cible le foie, AAV2 la rétine.
2. **Vecteurs Lentiviraux (dérivés du VIH sécurisés de 3e génération)** :
   - Enveloppés, capacité plus large ($\\approx 8\\text{–}9\\,\\text{kb}$), infectent cellules en division ou quiescentes.
   - **S'intègrent stablement dans le génome** de la cellule cible : indispensable pour les cellules souches hématopoïétiques ou lymphocytes T en division afin que toutes les cellules filles héritent du transgène.
3. **Sécurité & Ciblage** : promoteurs tissu-spécifiques, séquences cibles de microARN empêchant l'expression hors-cible, et réduction de l'immunogénicité contre les capsides.

## 3. Exemples concrets et généraux
- **Atrophie musculaire spinale (Zolgensma)** : administration intraveineuse unique d'un AAV9 portant une copie fonctionnelle du gène *SMN1* atteignant directement les motoneurones spinaux.
- **Thérapies *ex vivo* par lentivirus** : prélèvement des cellules souches de moelle osseuse du patient, transduction en salle blanche par lentivirus, puis réinjection après conditionnement.

## 4. Tableau comparatif AAV vs Lentivirus en thérapie génique

| Critère | AAV | Lentivirus |
| :--- | :--- | :--- |
| Taille maximale du transgène | $\\approx 4{,}7\\,\\text{kb}$ | $\\approx 8\\text{–}9\\,\\text{kb}$ |
| Devenir dans la cellule | **Épisomal** (non intégratif) | **Intégré** dans l'ADN chromosomique |
| Usage privilégié | *In vivo* (cellules post-mitotiques : rétine, foie, SNC) | *Ex vivo* (cellules souches en division, CAR-T) |

## 5. Résumé clé & Question de vérification
**À retenir :** On choisit l'AAV pour cibler *in vivo* des tissus adultes qui ne se divisent plus sans intégrer le génome, et le lentivirus *ex vivo* lorsque les cellules doivent se multiplier tout en transmettant le gène thérapeutique.
**Question :** Pourquoi un vecteur AAV épisomal perdrait-il progressivement son efficacité s'il était utilisé sur des cellules souches hématopoïétiques en division active ?`,

  'Master 2 (M2)::Thérapie Génique & CRISPR::Thérapies cellulaires CAR-T et ARN messagers thérapeutiques': `## 1. Définition complète et objectifs pédagogiques
Les biothérapies programmables incluent aujourd'hui deux piliers complémentaires : les **cellules CAR-T** (lymphocytes T du patient génétiquement modifiés pour reconnaître et détruire une cible tumorale indépendamment du CMH) et les **ARN messagers thérapeutiques** délivrés par **nanoparticules lipidiques (LNP)**.

## 2. Explication étape par étape
1. **Ingénierie d'un récepteur CAR (Chimeric Antigen Receptor)** :
   - **Domaine extracellulaire scFv** (issu d'un anticorps) : reconnaît un antigène natif de surface (ex : CD19 sur leucémies/lymphomes B, BCMA sur myélome) **sans aucune restriction par le CMH**.
   - **Domaine transmembranaire + domaines intracellulaires** : domaine activateur **CD3$\\zeta$** couplé à un domaine de co-stimulation (**CD28** ou **4-1BB**) assurant prolifération et persistance.
   - Gestion des toxicités spécifiques : syndrome de relargage des cytokines (**CRS**, traité par tocilizumab anti-IL-6R) et neurotoxicité.
2. **Plateforme ARNm–LNP** :
   - Incorporation de nucléosides modifiés (**N1-méthylpseudouridine**) et purification rigoureuse éliminant l'ARN double brin afin d'éviter la réponse inflammatoire innée TLR3/7/8 et maximiser la traduction.
   - Encapsulation dans des **LNP** contenant un **lipide ionisable** (neutre à pH physiologique, positif en endosome acide pour libérer l'ARNm dans le cytosol).

## 3. Exemples concrets et généraux
- **Succès et limites des CAR-T** : rémissions durables spectaculaires dans les hémopathies malignes B (CD19+), tandis que dans les tumeurs solides, l'hétérogénéité antigénique et le microenvironnement immunosuppresseur nécessitent des CAR de nouvelle génération (« *armored CAR* »).
- **Vaccins et protéines thérapeutiques par ARNm-LNP** : en quelques semaines après le séquençage d'un pathogène ou de néoantigènes tumoraux, la séquence d'ARNm synthétique peut être produite sans culture cellulaire lourde.

## 4. Tableau comparatif CAR-T vs ARNm-LNP

| Critère | Thérapie CAR-T | Plateforme ARNm-LNP |
| :--- | :--- | :--- |
| Principe actif | Cellule vivante modifiée (« médicament vivant ») | Transcrit synthétique transitoire encapsulé |
| Intégration génomique | Oui (lentivirus/rétrovirus) | **Non** (traduction purement cytoplasmique) |
| Applications majeures | Cancers hématologiques, maladies auto-immunes | Vaccins infectieux, vaccins néoantigènes, édition *in vivo* |

## 5. Résumé clé & Question de vérification
**À retenir :** Les CAR-T arment les lymphocytes d'un récepteur hybride anticorps-TCR affranchi du CMH, tandis que les ARNm modifiés délivrés par LNP transforment temporairement nos propres cellules en usines de protéines vaccinales ou d'éditeurs CRISPR.
**Question :** Quel problème immunitaire majeur de l'ARN non modifié a été résolu par l'utilisation de la N1-méthylpseudouridine dans les ARNm thérapeutiques ?`,

  'Master 2 (M2)::Pharmacologie Moléculaire & Découverte de Médicaments::Pharmacodynamie, affinité ligand-récepteur et criblage haut débit (HTS)': `## 1. Définition complète et objectifs pédagogiques
La **pharmacodynamie** étudie l'effet biochimique et physiologique d'un médicament sur l'organisme et ses cibles moléculaires, en distinguant l'**affinité** (force de liaison au récepteur) de l'**activité intrinsèque** (capacité à activer la réponse biologique), tandis que le **criblage haut débit (HTS)** identifie de nouvelles molécules têtes de série.

## 2. Explication étape par étape
1. **Courbes dose-réponse et paramètres** :
   - **$EC_{50}$** (puissance) : concentration donnant $50\\,\\%$ de l'effet maximal ($E_{\\max}$, efficacité).
   - **Agoniste plein** ($E_{\\max} = 100\\,\\%$), **agoniste partiel** ($E_{\\max} < 100\\,\\%$), **antagoniste compétitif** (déplace la courbe d'agoniste vers la droite sans réduire $E_{\\max}$), **agoniste inverse** (réduit l'activité basale constitutive d'un GPCR).
   - **Index thérapeutique** : rapport $DL_{50}/DE_{50}$ ou $TD_{50}/ED_{50}$ mesurant la marge de sécurité.
2. **Criblage haut débit (HTS)** : test automatisé de $10^5\\text{ à }10^6$ composés en plaques 384/1536 puits avec essais fluorescents/luminescents robustes (facteur $Z' > 0{,}5$), complété par le criblage virtuel (*docking* + IA) pour filtrer les faux positifs (*PAINS*) et optimiser les touches (*hit-to-lead*).

## 3. Exemples concrets et généraux
- **Buprénorphine (agoniste partiel $\\mu$-opioïde)** : procure une analgésie efficace avec un effet plafond sur la dépression respiratoire, améliorant la sécurité comparée à la morphine (agoniste plein).
- **Règle de Lipinski (Rule of 5)** : guide la chimie médicinale pour concevoir un médicament oral biodisponible ($PM \\le 500$, $\\log P \\le 5$, $\\le 5$ donneurs H, $\\le 10$ accepteurs H).

## 4. Tableau des profils pharmacologiques sur un récepteur

| Classe de ligand | Affinité ($K_d$) | Activité intrinsèque ($\alpha$) | Effet sur la réponse maximale $E_{\\max}$ |
| :--- | :--- | :--- | :--- |
| Agoniste plein | Oui | $\\alpha = 1$ | Atteint $100\\,\\%$ |
| Agoniste partiel | Oui | $0 < \\alpha < 1$ | Plafonne sous $100\\,\\%$ |
| Antagoniste compétitif | Oui | $\\alpha = 0$ | Déplace l'$EC_{50}$ à droite ($E_{\\max}$ inchangé) |

## 5. Résumé clé & Question de vérification
**À retenir :** Une haute affinité ne suffit pas : il faut distinguer puissance ($EC_{50}$), efficacité maximale ($E_{\\max}$) et fenêtre thérapeutique avant d'optimiser un candidat issu du HTS.
**Question :** Quelle est la différence entre la « puissance » ($EC_{50}$) et l'« efficacité » ($E_{\\max}$) d'un médicament ?`,

  'Master 2 (M2)::Pharmacologie Moléculaire & Découverte de Médicaments::Pharmacocinétique (ADME), biomarqueurs et essais cliniques phases I à IV': `## 1. Définition complète et objectifs pédagogiques
La **pharmacocinétique** décrit le devenir d'un médicament dans l'organisme au fil du temps selon quatre étapes (**ADME : Absorption, Distribution, Métabolisme, Élimination**), conditionnant la posologie pour maintenir la concentration plasmatique dans la fenêtre thérapeutique tout au long des **essais cliniques (phases I à IV)**.

## 2. Explication étape par étape
1. **Paramètres ADME clés** :
   - **Biodisponibilité ($F$)** : fraction de la dose administrée atteignant intacte la circulation systémique (influence de l'effet de premier passage hépatique).
   - **Volume de distribution ($V_d$)** et liaison aux protéines plasmatiques (albumine).
   - **Métabolisme hépatique** : Phase I (oxydation par les cytochromes **CYP450**) et Phase II (conjugaison glucuronique/sulfate rendant la molécule hydrosoluble).
   - **Clairance ($Cl$) et Demi-vie ($t_{1/2}$)** : temps pour diminuer de moitié la concentration plasmatique ($t_{1/2} = \\frac{0{,}693 \\cdot V_d}{Cl}$) ; l'état d'équilibre est atteint après $\\approx 5\\,t_{1/2}$.
2. **Développement clinique (Phases I à IV)** :
   - **Phase I** : tolérance, sécurité et pharmacocinétique chez $20\\text{–}80$ volontaires (ou patients en oncologie).
   - **Phase II** : preuve de concept d'efficacité et choix de dose ($100\\text{–}300$ patients).
   - **Phase III** : essai pivot randomisé en double aveugle contre standard ou placebo ($1000+$ patients) avant autorisation de mise sur le marché.
   - **Phase IV** : pharmacovigilance en population réelle post-commercialisation.

## 3. Exemples concrets et généraux
- **Polymorphismes du CYP2D6** : des métaboliseurs lents accumulent certains médicaments jusqu'à la toxicité, tandis que des métaboliseurs ultra-rapides activent brutalement des prodrogues comme la codéine.
- **Biomarqueurs compagnons** : sélectionner les patients d'essai clinique Phase III sur la présence d'une mutation cible (ex : BRAF V600E) augmente drastiquement la taille d'effet et le taux de succès.

## 4. Tableau des 4 phases d'un essai clinique

| Phase | Objectif principal | Taille typique | Critère de passage |
| :--- | :--- | :--- | :--- |
| **Phase I** | Tolérance, dose maximale tolérée, PK | $20\\text{–}80$ sujets | Sécurité acceptable |
| **Phase II** | Efficacité préliminaire & dose optimale | $100\\text{–}300$ patients | Signal d'efficacité biologique/clinique |
| **Phase III** | Bénéfice/risque confirmatoire randomisé | $500\\text{–}5000+$ patients | Supériorité/non-infériorité statistique (AMM) |
| **Phase IV** | Surveillance à long terme | Population réelle | Détection d'effets rares (pharmacovigilance) |

## 5. Résumé clé & Question de vérification
**À retenir :** Le succès d'un médicament exige autant l'optimisation de ses propriétés ADME (stabilité CYP, demi-vie, passage barrières) que la démonstration rigoureuse de sa sécurité et de son bénéfice clinique en phases I à III.
**Question :** Après combien de demi-vies ($t_{1/2}$) la concentration plasmatique d'un médicament administré à intervalles réguliers atteint-elle quasiment son plateau d'équilibre ?`,

  // === DOCTORAT ===
  'Doctorat::Épigénétique & Dynamique de la Chromatine::Code des histones, complexes Polycomb/Trithorax et méthylation de l’ADN': `## 1. Définition complète et objectifs pédagogiques
L'**épigénétique** étudie les modifications transmissibles et réversibles de l'expression des gènes **sans altération de la séquence nucléotidique d'ADN**. Elle s'appuie sur le remodelage de la chromatine par la **méthylation de l'ADN** et les **modifications post-traductionnelles des queues d'histones**, interprétées par un triptyque d'enzymes : *writers* (éditeurs), *erasers* (effaceurs) et *readers* (lecteurs).

## 2. Explication étape par étape
1. **Méthylation de l'ADN (5-méthylcytosine sur dinucléotides CpG)** :
   - Établie *de novo* par **DNMT3A/3B** et maintenue à chaque réplication sur le brin hémiméthylé par **DNMT1/UHRF1**.
   - Les îlots CpG promoteurs hyperméthylés recrutent des protéines MeCP2 et des HDAC, verrouillant une répression transcriptionnelle stable (empreinte parentale, inactivation du chromosome X via *Xist*). Dé-méthylation active via les dioxygénases **TET** (5hmC).
2. **Code des histones (nucléosome : octamère $H2A, H2B, H3, H4 \\times 2$)** :
   - **Acétylation (HAT vs HDAC)** sur les lysines (ex : H3K27ac, H3K9ac) : neutralise la charge $+$ des lysines, relâche la chromatine (euchromatine active) et recrute les lecteurs à **bromodomaine**.
   - **Méthylation des lysines (HMT vs KDM)** : lue par des chromodomaines ; **H3K4me3** (promoteurs actifs), **H3K27me3** (répression facultative), **H3K9me3** (hétérochromatine constitutive via HP1).
3. **Antagonisme Polycomb / Trithorax** : **PRC2** (sous-unité catalytique **EZH2**) dépose H3K27me3 puis **PRC1** compacte la chromatine (mémoire répressive des gènes de développement), contré par les complexes **Trithorax/COMPASS** déposant H3K4me3.

## 3. Exemples concrets et généraux
- **Promoteurs bivalents des cellules souches embryonnaires** : portent simultanément la marque activatrice H3K4me3 et la marque répressive H3K27me3, maintenant les gènes développementaux « en attente prête à être activée ou éteinte » lors de la différenciation.
- **Épidrogues en oncologie** : les inhibiteurs de DNMT (azacitidine) et d'HDAC ou d'EZH2 réactivent les gènes suppresseurs de tumeurs réduits au silence épigénétique.

## 4. Tableau des grandes marques chromatiniennes

| Marque épigénétique | Enzyme éditeur (*Writer*) | État chromatinien associé | Localisation génomique typique |
| :--- | :--- | :--- | :--- |
| **5mC (ADN)** | DNMT1, DNMT3A/B | Répression stable | Promoteurs silencieux, transposons |
| **H3K4me3** | Complexes COMPASS/MLL | Transcription active | Promoteurs actifs |
| **H3K27ac** | p300 / CBP (HAT) | Transcription active | **Enhancers actifs** et promoteurs |
| **H3K27me3** | **PRC2 (EZH2)** | Hétérochromatine facultative | Gènes développementaux réprimés |
| **H3K9me3** | SUV39H1 / SETDB1 | Hétérochromatine constitutive | Centromères, régions répétées |

## 5. Résumé clé & Question de vérification
**À retenir :** L'identité stable d'un neurone ou d'un hépatocyte partageant le même ADN est gravée dans la mémoire chromatinienne par DNMT, Polycomb/Trithorax et le dialogue acétylation/méthylation des histones.
**Question :** Quel mécanisme biochimique explique que l'acétylation des lysines des histones par les HAT ouvre physiquement la chromatine à la transcription ?`,

  'Doctorat::Épigénétique & Dynamique de la Chromatine::Architecture nucléaire 3D, boucles chromatiniennes (Hi-C, CTCF/cohésine)': `## 1. Définition complète et objectifs pédagogiques
Le génome ($\\approx 2\\,\\text{m}$ d'ADN par cellule humaine) n'est pas enroulé aléatoirement dans le noyau ($\\approx 10\\,\\mu\\text{m}$) : il adopte une **organisation hiérarchique tridimensionnelle** dynamique qui rapproche physiquement les *enhancers* distants de leurs promoteurs cibles au sein de **domaines topologiquement associés (TAD)**.

## 2. Explication étape par étape
1. **Cartographie par capture de conformation chromosomique (3C $\\rightarrow$ Hi-C)** : pontage au formaldéhyde *in situ*, digestion enzymatique, ligation de proximité et séquençage haut débit produisant une matrice 2D des fréquences de contact entre tous les loci du génome.
2. **Niveaux d'architecture 3D** :
   - **Territoires chromosomiques** et **compartiments A/B** (A = chromatine active centrale ; B = chromatine répressive périphérique ancrée à la lamine via les **LAD**).
   - **TAD (Domaines Topologiquement Associés, $100\\,\\text{kb}\\text{–}1\\,\\text{Mb}$)** : régions auto-interactives isolant les contacts *enhancer–promoteur*.
3. **Modèle d'extrusion de boucle (Loop Extrusion)** : l'anneau moteur ATP-dépendant de **cohésine** extrude progressivement une boucle d'ADN jusqu'à rencontrer deux sites du facteur **CTCF** orientés de manière **convergente** ($\\rightarrow \\leftarrow$), stabilisant la frontière du TAD.

## 3. Exemples concrets et généraux
- **Rupture d'une frontière de TAD (malformations & cancers)** : une délétion ou hyperméthylation supprimant un site de liaison CTCF permet à un *enhancer* actif d'un TAD voisin d'activer illégitimement un proto-oncogène (*enhancer hijacking*).
- **Séparation de phase liquide-liquide (LLPS)** : les *super-enhancers* concentrent Médiateur, BRD4 et ARN polymérase II dans des condensats biomoléculaires dynamiques optimisant la transcription en rafales (*transcriptional bursting*).

## 4. Tableau des échelles d'organisation 3D du génome

| Échelle | Structure nucléaire | Mécanisme / Acteurs principaux | Détection |
| :--- | :--- | :--- | :--- |
| Nucléosomique ($11\\,\\text{nm}$) | Fibre chromatinienne | Octamères d'histones + remodeleurs SWI/SNF | ATAC-seq, MNase-seq |
| Mésoscopique ($100\\,\\text{kb}\\text{–}1\\,\\text{Mb}$) | **TAD et Boucles** | Extrusion par **cohésine** + butées **CTCF** | **Hi-C**, Micro-C |
| Globale ($>5\\,\\text{Mb}$) | Compartiments A/B & Territoires | Affinité chromatinienne + attachement lamine (LAD) | Hi-C, FISH 3D |

## 5. Résumé clé & Question de vérification
**À retenir :** L'extrusion de boucles par la cohésine stoppée par des motifs CTCF convergents compartimente le génome en TAD, garantissant que chaque *enhancer* n'active que les bons promoteurs de son domaine.
**Question :** Quel effet moléculaire peut provoquer la suppression d'une frontière CTCF séparant un *enhancer* très actif d'un proto-oncogène situé dans le TAD adjacent ?`,

  'Doctorat::Épigénétique & Dynamique de la Chromatine::ARN non codants longs (lncRNA) et épitranscriptomique (m6A)': `## 1. Définition complète et objectifs pédagogiques
Moins de $2\\,\\%$ du génome humain code des protéines, mais plus de $75\\,\\%$ est transcrit en **ARN non codants (ncRNA)**. Aux côtés des petits ARN (miARN, siARN, piARN), les **lncRNA** ($>200\\,\\text{nt}$) agissent comme guides et échafaudages nucléaires, tandis que l'**épitranscriptomique** étudie les modifications chimiques dynamiques des ARN (notamment **$m^6A$**).

## 2. Explication étape par étape
1. **Modes d'action des lncRNA** :
   - **Guide / Échafaudage** : recrutent des complexes chromatiniens comme PRC2 sur des loci spécifiques (ex : **Xist** recouvrant et inactivant tout un chromosome X chez les femelles mammifères ; **HOTAIR**).
   - **Leurre (*decoy* / éponge)** : séquestrent des facteurs de transcription ou des microARN.
   - **ARN activateurs d'*enhancers* (eRNA)** : stabilisent les boucles *enhancer–promoteur*.
2. **Épitranscriptomique ($N^6$-méthyladénosine, $m^6A$)** : modification interne la plus abondante des ARNm eucaryotes, régie par des éditeurs (**METTL3/METTL14**), effaceurs (**FTO, ALKBH5**) et lecteurs (**protéines YTHDF/YTHDC**).
3. **Destins contrôlés par $m^6A$** : export nucléaire, épissage, efficacité de traduction et surtout **vitesse de dégradation** de l'ARNm pour orchestrer les transitions rapides d'état cellulaire.

## 3. Exemples concrets et généraux
- **Inactivation du chromosome X par Xist** : transcrit uniquement depuis le futur X inactif, le lncRNA *Xist* s'étend en *cis* le long du chromosome, recrute SHARP/HDAC3 puis PRC1/PRC2 pour compacter le chromosome en corpuscule de Barr.
- **Rôle de METTL3 dans le devenir des cellules souches** : l'apposition de $m^6A$ sur les transcrits de pluripotence (*Nanog*) permet aux lecteurs YTHDF2 de les dégrader rapidement dès que la cellule doit se différencier.

## 4. Tableau du système $m^6A$ et des classes de ncRNA

| Régulateur | Catégorie | Acteurs moléculaires | Conséquence biologique |
| :--- | :--- | :--- | :--- |
| lncRNA | Guide épigénétique | *Xist*, *HOTAIR* | Silencing chromatinien en *cis* ou *trans* |
| microARN ($\\approx 22\\,\\text{nt}$) | Répression post-transcriptionnelle | Complexe **RISC–Ago2** | Blocage traductionnel / dégradation ARNm |
| Épitranscriptome **$m^6A$** | Writer / Eraser / Reader | **METTL3** / **FTO** / **YTHDF** | Renouvellement rapide et traduction ciblée |

## 5. Résumé clé & Question de vérification
**À retenir :** Les lncRNA pilotent l'adressage spatial des complexes chromatiniens sur l'ADN, tandis que les marques épitranscriptomiques ($m^6A$) dictent la durée de vie et la traduction des ARNm dans le cytosol.
**Question :** Comment le lncRNA *Xist* parvient-il à éteindre tout un chromosome X entier tout en laissant l'autre chromosome X homologue actif dans le même noyau ?`,

  'Doctorat::Cryo-EM & Dynamique Macromoléculaire::Reconstruction 3D par cryo-microscopie électronique haute résolution (SPA)': `## 1. Définition complète et objectifs pédagogiques
La **cryo-microscopie électronique par analyse de particules isolées (SPA cryo-EM)** détermine la structure atomique ($1{,}5\\text{–}3{,}5\\,\\text{Å}$) de grands complexes macromoléculaires (ribosomes, canaux ioniques membranaires, capsides virales) **sans cristallisation**, en figeant des milliers de copies dans une fine couche de **glace vitreuse amorphe**.

## 2. Explication étape par étape
1. **Vitrification (Plunge-freezing)** : dépôt de $3\\,\\mu\\text{L}$ de complexe purifié sur grille, buvardage (*blotting*) jusqu'à $20\\text{–}100\\,\\text{nm}$ d'épaisseur, puis immersion ultra-rapide dans l'éthane liquide ($-180\\,^\\circ\\text{C}$) empêchant la formation de cristaux de glace destructeurs.
2. **Acquisition à faible dose sur détecteurs directs d'électrons (DDD)** : capture de milliers de films (*movies*) corrigeant le mouvement induit par le faisceau (*motion correction*) et la fonction de transfert de contraste (**CTF**).
3. **Pipeline informatique de reconstruction 3D** :
   - Sélection automatisée des particules (*picking*).
   - **Classification 2D** (moyennage pour augmenter le rapport signal/bruit et trier les angles de vue).
   - **Classification 3D** (séparer plusieurs états conformationnels coexistants dans le même échantillon !) et raffinement 3D par théorème de coupe centrale de Fourier (validation par **FSC $= 0{,}143$**).

## 3. Exemples concrets et généraux
- **Structure du splicéosome et des récepteurs GPCR** : longtemps inaccessibles à la cristallographie car trop gros ou flexibles, leurs multiples états fonctionnels ont été résolus en cascade grâce à la classification 3D en cryo-EM.
- **Réparation d'artefacts d'orientation préférentielle** : si les molécules s'collent toutes sous le même angle à l'interface air-eau, la reconstruction 3D s'étire ; on résout cela en inclinant la platine ou en ajoutant des détergents doux.

## 4. Tableau des étapes critiques de la cryo-EM SPA

| Étape | Défi physique / numérique | Solution clé |
| :--- | :--- | :--- |
| Vitrification | Éviter la glace cristalline | Congélation ultrarapide ($>10^4\\,\\text{K/s}$) dans l'éthane liquide |
| Imagerie | Dégâts d'irradiation sur la protéine | Détecteurs directs rapides + imagerie faible dose |
| Reconstruction 3D | Hétérogénéité conformationnelle | Classification 3D bayésienne (RELION, cryoSPARC) |

## 5. Résumé clé & Question de vérification
**À retenir :** En observant des molécules individuelles hydratées dans la glace vitreuse, la cryo-EM permet non seulement d'atteindre la résolution atomique sans cristal, mais aussi de résoudre plusieurs conformations au sein d'un seul tube.
**Question :** Pourquoi doit-on plonger la grille dans l'éthane liquide refroidi plutôt que dans de la glace classique à $-20\\,^\\circ\\text{C}$ ?`,

  'Doctorat::Cryo-EM & Dynamique Macromoléculaire::Tomographie cryo-électronique in situ (cryo-ET) et complexes membranaires': `## 1. Définition complète et objectifs pédagogiques
Alors que la SPA étudie des complexes purifiés hors de leur cellule, la **tomographie cryo-électronique (cryo-ET)** révèle les machines macromoléculaires **directement à l'intérieur de cellules intactes (*in situ*)**, préservant leurs interactions natives avec les membranes et le cytosquelette.

## 2. Explication étape par étape
1. **Amincissement par cryo-FIB-SEM** : les cellules eucaryotes étant trop épaisses ($>1\\,\\mu\\text{m}$) pour les électrons, un faisceau d'ions focalisés (**cryo-FIB**) taille une fenêtre ultra-fine appelée **lamelle** ($100\\text{–}200\\,\\text{nm}$) au cœur de la cellule vitrifiée.
2. **Acquisition d'une série d'inclinaison (*tilt series*)** : l'échantillon est incliné progressivement (ex : de $-60^\\circ$ à $+60^\\circ$) pour enregistrer des projections sous différents angles, puis reconstruit en volume 3D (**tomogramme**) par rétroprojection pondérée.
3. **Subtomogram averaging (STA)** : extraction et alignement 3D de centaines de copies identiques visibles dans le tomogramme (ex : pores nucléaires, ribosomes liés au RE, ATP synthases en dimères sur les crêtes mitochondriales) pour atteindre une résolution sub-nanométrique *in situ*.

## 3. Exemples concrets et généraux
- **Architecture du pore nucléaire humain (NPC)** : combinée aux modèles AlphaFold des nucléoporines, la cryo-ET *in situ* a cartographié comment le pore nucléaire se dilate et se contracte physiologiquement dans le noyau intact.
- **Organisation des photosystèmes dans les thylakoïdes** : visualisation directe de la ségrégation spatiale des complexes PSII, cytochrome $b_6f$ et ATP synthase dans une algue entière vitrifiée.

## 4. Tableau comparatif Cryo-EM SPA vs Cryo-ET *in situ*

| Critère | SPA (Particules isolées) | Cryo-ET (Tomographie cellulaire) |
| :--- | :--- | :--- |
| Préparation | Complexe biochimiquement purifié | **Cellule / tissu vitrifié intact** (+ lamelle FIB) |
| Résolution typique | $1{,}5\\text{–}3{,}5\\,\\text{Å}$ | $10\\text{–}30\\,\\text{Å}$ ($3\\text{–}8\\,\\text{Å}$ par STA) |
| Contexte spatial | Perdu (hors cellule) | **Conservé** (sociologie moléculaire *in situ*) |

## 5. Résumé clé & Question de vérification
**À retenir :** Grâce au duo cryo-FIB et subtomogram averaging, la cryo-ET réalise le pont ultime entre la biologie structurale atomique et la biologie cellulaire dans son environnement natif.
**Question :** À quoi sert le faisceau d'ions focalisés (cryo-FIB) avant d'imager une cellule humaine en tomographie cryo-électronique ?`,

  'Doctorat::Cryo-EM & Dynamique Macromoléculaire::Simulations de dynamique moléculaire et paysages conformationnels': `## 1. Définition complète et objectifs pédagogiques
Les structures expérimentales sont des clichés statiques ou moyennés, alors que la fonction d'une protéine (ouverture d'un canal, allostérie, catalyse) repose sur ses mouvements à l'échelle de la nanoseconde à la milliseconde. Les **simulations de dynamique moléculaire (MD)** intègrent numériquement les équations du mouvement de Newton pour chaque atome dans un solvant explicite.

## 2. Explication étape par étape
1. **Champs de force (*Force Fields* : AMBER, CHARMM)** : fonction d'énergie potentielle sommant termes liés (longueurs de liaison, angles, dièdres) et non liés (van der Waals via Lennard-Jones, électrostatique via Coulomb).
2. **Mise en place du système** : solvatation dans une boîte d'eau explicite (ou bicouche lipidique pour une protéine membranaire), neutralisation ionique ($150\\,\\text{mM NaCl}$), minimisation énergétique, équilibration NVT/NPT, puis production avec un pas de temps de $2\\,\\text{fs}$.
3. **Échantillonnage accéléré et paysages d'énergie libre** : les transitions lentes ($\\mu\\text{s}\\text{–}\\text{ms}$) dépassent la MD classique ; on utilise la **métadynamique**, la MD accélérée ou les **modèles de Markov (MSM)** pour cartographier le **paysage d'énergie libre ($\\Delta G$)**, ses bassins stables et ses barrières de transition.

## 3. Exemples concrets et généraux
- **Raffinage flexible dans une carte Cryo-EM (MDFF)** : guider une simulation MD par le potentiel d'une carte cryo-EM à résolution moyenne permet d'ajuster physiquement les chaînes latérales sans heurts stériques.
- **Poches cryptiques pour le drug design** : la MD révèle l'ouverture transitoire de cavités cachées (« poches cryptiques ») absentes des structures cristallographiques rigides, offrant de nouvelles cibles pour des inhibiteurs allostériques (ex : KRAS G12C).

## 4. Tableau des échelles temporelles et méthodes associées

| Échelle temporelle | Mouvement biologique typique | Approche de simulation adaptée |
| :--- | :--- | :--- |
| $\\text{fs} \\text{–} \\text{ps}$ | Vibrations de liaisons, réactions chimiques | **QM/MM** (mécanique quantique + classique) |
| $\\text{ns} \\text{–} \\mu\\text{s}$ | Réorientation de boucles, fixation locale d'eau | **MD tout-atome classique** sur GPU |
| $\\mu\\text{s} \\text{–} \\text{ms}$ | Transitions allostériques, ouverture de canaux | **Métadynamique, MSM, Coarse-grained** |

## 5. Résumé clé & Question de vérification
**À retenir :** En traduisant les forces atomiques en trajectoires temporelles et en paysages d'énergie libre, la dynamique moléculaire anime les structures statiques pour expliquer les mécanismes allostériques et découvrir des poches thérapeutiques cryptiques.
**Question :** Pourquoi les simulations de dynamique moléculaire tout-atome utilisent-elles généralement un pas d'intégration aussi court que $2\\text{ femtosecondes}$ ($2 \\times 10^{-15}\\,\\text{s}$) ?`,

  'Doctorat::Méthodologie de la Recherche & Rédaction Scientifique::Conception de protocoles expérimentaux contrôlés et reproductibilité': `## 1. Définition complète et objectifs pédagogiques
La crédibilité scientifique repose sur des résultats **robustes, reproductibles et exempts de biais**. Concevoir un protocole de recherche doctoral exige d'anticiper les facteurs confondants, de définir systématiquement les **témoins positifs et négatifs**, et de préserver l'intégrité des données brutes.

## 2. Explication étape par étape
1. **Architecture des contrôles indispensables** :
   - **Témoin négatif / véhicule** : confirme l'absence de signal sans perturbation (ex : DMSO seul, siRNA contrôle brouillé *scramble*).
   - **Témoin positif** : prouve que le dispositif expérimental fonctionne techniquement (si un test échoue même sur le témoin positif, l'expérience entière est non interprétable).
   - **Témoin isotypique / de spécificité** (ex : knock-out génétique pour valider la spécificité d'un anticorps en Western blot ou IF).
2. **Lutte contre les biais cognitifs et techniques** : **randomisation** de l'attribution des groupes, **analyse en aveugle (*blinding*)** lors de la quantification d'images ou de scores cliniques, et pré-enregistrement du critère de jugement principal pour éviter le *p-hacking* ou le *HARKing*.
3. **Traçabilité et principes FAIR** : cahier de laboratoire électronique daté, métadonnées complètes (numéros de lots, clones d'anticorps, lignées authentifiées sans mycoplasmes) et dépôt des jeux de données brutes et scripts d'analyse.

## 3. Exemples concrets et généraux
- **Validation orthogonale d'un résultat** : confirmer l'implication d'un gène découvert par siRNA (risque d'effet hors-cible) à l'aide d'un knock-out CRISPR avec au moins deux ARN guides indépendants puis **sauvetage (*rescue*)** en ré-exprimant le gène résistant.
- **Échec de réplication par mycoplasmes** : une lignée cellulaire contaminée par *Mycoplasma* modifie son métabolisme et son transcriptome sans tuer les cellules ; un test PCR régulier est obligatoire.

## 4. Tableau des biais expérimentaux et parades méthodologiques

| Biais / Risque | Symptôme courant | Parade rigoureuse |
| :--- | :--- | :--- |
| Biais de confirmation | Quantifier les images en connaissant les groupes | **Mesure en aveugle (blinding)** + seuils automatisés |
| Effet hors-cible (CRISPR/siRNA) | Phénotype dû à un autre gène touché par erreur | **$\ge 2$ guides indépendants + expérience de sauvetage** |
| *p-hacking* | Multiplier les tests jusqu'à trouver $p < 0{,}05$ | Hypothèse et taille d'échantillon fixées *a priori* |

## 5. Résumé clé & Question de vérification
**À retenir :** Un résultat n'est scientifiquement solide que s'il inclut témoins positif et négatif valides, réplicats biologiques indépendants, validation orthogonale et mesures réalisées en aveugle.
**Question :** Quelle expérience de « sauvetage » (*rescue*) permet de prouver formellement que le phénotype observé après délétion d'un gène est bien dû à la perte de ce gène et non à un effet hors-cible ?`,

  'Doctorat::Méthodologie de la Recherche & Rédaction Scientifique::Rédaction d’articles scientifiques, revue par les pairs et financement': `## 1. Définition complète et objectifs pédagogiques
La publication évaluée par les pairs (*peer review*) et l'obtention de financements compétitifs constituent les vecteurs par lesquels les découvertes deviennent des connaissances validées et soutenues par la communauté scientifique internationale.

## 2. Explication étape par étape
1. **Structure IMRaD d'un article original** :
   - **Introduction** : entonnoir logique allant du contexte général à la **lacune scientifique précise** (*knowledge gap*) et à la question/hypothèse testée.
   - **Méthodes** : suffisamment précises pour qu'un laboratoire indépendant reproduise chaque étape.
   - **Résultats** : récit factuel guidant le lecteur de figure en figure avec statistiques explicites, sans sur-interprétation.
   - **Discussion** : mise en perspective avec la littérature, mécanisme proposé, **limites honnêtes de l'étude** et perspectives.
2. **Processus d'évaluation par les pairs (*Peer Review*)** : soumission $\\rightarrow$ tri éditorial $\\rightarrow$ rapport détaillé de 2–3 experts anonymes (*reviewers*) $\\rightarrow$ lettre de réponse point par point (*rebuttal*) + expériences de révision $\\rightarrow$ publication ou prépublication ouverte (*bioRxiv*).
3. **Rédaction d'une demande de financement (*Grant*)** : démontrer en une page l'importance du problème, l'originalité de l'hypothèse, la faisabilité étayée par des données préliminaires, l'évaluation des risques (plan B) et l'impact attendu.

## 3. Exemples concrets et généraux
- **Rédiger un titre et un résumé percutants** : le résumé doit condenser en $\\approx 200\\text{ mots}$ contexte, problème, approche, découverte chiffrée principale et portée biologique sans abréviations opaques.
- **Répondre constructivement à un *reviewer*** : même face à une critique sévère, répondre avec courtoisie, données nouvelles à l'appui ou ajustement nuancé du texte sans jamais ignorer une remarque.

## 4. Tableau de rôle de chaque section IMRaD

| Section | Question centrale à laquelle elle répond | Erreur fréquente à éviter |
| :--- | :--- | :--- |
| **Introduction** | *Pourquoi cette question est-elle importante maintenant ?* | Rédiger une revue encyclopédique hors sujet |
| **Méthodes** | *Comment un pair peut-il exactement tout reproduire ?* | Omettre concentrations, souches ou tests statistiques |
| **Résultats** | *Qu'avez-vous exactement observé et mesuré ?* | Mélanger spéculations et faits bruts |
| **Discussion** | *Qu'est-ce que cela change et quelles sont les limites ?* | Répéter les résultats sans interprétation ni critique |

## 5. Résumé clé & Question de vérification
**À retenir :** La clarté d'un article ou d'un projet réside dans la cohérence rigoureuse entre une question précise, des expériences contrôlées qui y répondent directement et une discussion lucide de leurs limites.
**Question :** Quelle est la différence de fonction entre un dépôt de prépublication (comme *bioRxiv*) et une revue scientifique à comité de lecture (*peer-reviewed journal*) ?`,

  // === CHERCHEUR ===
  'Chercheur::Biologie Synthétique & Systèmes::Circuits génétiques synthétiques : interrupteurs bistables et oscillateurs': `## 1. Définition complète et objectifs pédagogiques
La **biologie synthétique** applique les principes de l'ingénierie (modularité, abstraction, standardisation de pièces biologiques) à la conception de **circuits génétiques programmables** dotés de fonctions logiques, de mémoire (**interrupteur bistable / *toggle switch***) ou de rythmes temporels (**oscillateur / *repressilator***).

## 2. Explication étape par étape
1. **Architecture de l'interrupteur bistable (*Toggle Switch*, Gardner & Collins 2000)** : deux répresseurs ($R_1$ et $R_2$) s'inhibent mutuellement ($R_1 \\dashv R_2$ et $R_2 \\dashv R_1$). En présence d'une coopérativité suffisante (coefficient de Hill $n \\ge 2$), le système d'équations différentielles possède **deux états stables** (Haut/Bas ou Bas/Haut) séparés par un point instable, créant une **mémoire cellulaire épigénétique** maintenue après retrait de l'inducteur transitoire.
2. **Oscillateur génétique (*Repressilator*, Elowitz & Leibler 2000)** : boucle de trois répresseurs en anneau ($R_1 \\dashv R_2 \\dashv R_3 \\dashv R_1$). Avec un nombre impair de nœuds répressifs, un retard de transcription/traduction et une dégradation rapide (étiquettes *ssrA*), les concentrations oscillent périodiquement.
3. **Portes logiques et biocapteurs** : construction de portes **AND**, **NOR**, **NOT** (via promoteurs hybrides ou répresseurs CRISPRi/dCas9) pour déclencher une réponse thérapeutique uniquement si plusieurs signaux pathologiques coexistent.

## 3. Exemples concrets et généraux
- **Cellules sentinelles diagnostiques** : des bactéries probiotiques dotées d'un interrupteur bistable mémorisent l'exposition transitoire à un marqueur inflammatoire intestinal (tétrathionate) et restent commutées dans les selles pour lecture non invasive.
- **Horloge synthétique synchronisée** : coupler un oscillateur intracellulaire au *quorum sensing* (lactones homosérines) synchronise des milliers de bactéries pour libérer un médicament par impulsions rythmées.

## 4. Tableau des motifs dynamiques de circuits génétiques

| Motif topologique | Condition mathématique critique | Comportement émergent |
| :--- | :--- | :--- |
| Double boucle négative ($R_1 \\dashv R_2 \\dashv R_1$) | Non-linéarité (Hill $n \\ge 2$) et bilan équilibré | **Bistabilité & Mémoire** (hystérésis) |
| Boucle négative impaire à 3 nœuds | Retard suffisant + dégradation protéique rapide | **Oscillations entretenues** (horloge) |
| Boucle de rétroaction positive directe | Auto-activation coopérative | Verrouillage tout-ou-rien / bimodalité |

## 5. Résumé clé & Question de vérification
**À retenir :** En combinant boucles de rétroaction positive (mémoire bistable) et boucles négatives retardées (oscillations), la biologie synthétique programme des comportements cellulaires dynamiques prévisibles par les systèmes d'équations différentielles.
**Question :** Pourquoi une boucle de deux répresseurs mutuels ne peut-elle pas devenir un interrupteur bistable si les fonctions de répression sont purement linéaires ($n = 1$ sans coopérativité) ?`,

  'Chercheur::Biologie Synthétique & Systèmes::Modélisation stochastique des réseaux de régulation génique': `## 1. Définition complète et objectifs pédagogiques
Dans une cellule unique, de nombreux gènes et facteurs de transcription n'existent qu'en quelques copies ($1\\text{ à }20$ molécules). À si faibles nombres, les équations différentielles déterministes continues échouent : l'expression génique devient intrinsèquement **stochastique (aléatoire)**, produisant des **bouffées transcriptionnelles (*bursts*)** et une variabilité phénotypique entre cellules génétiquement identiques.

## 2. Explication étape par étape
1. **Bruit intrinsèque vs Bruit extrinsèque (Elowitz et al.)** :
   - **Bruit intrinsèque** : fluctuations probabilistes des réactions moléculaires sur un promoteur donné (mesurable par deux gènes rapporteurs CFP/YFP identiques dans la même cellule : corrélation imparfaite).
   - **Bruit extrinsèque** : fluctuations globales partagées par tous les gènes (nombre de ribosomes, phase du cycle cellulaire, énergie).
2. **Modèle télégraphique à 2 états et Master Equation** : un promoteur bascule aléatoirement entre état **OFF** ($k_{\\text{on}}$) et **ON** ($k_{\\text{off}}$) ; chaque ouverture produit une rafale d'ARNm de taille moyenne $b = k_{\\text{tx}}/k_{\\text{off}}$.
3. **Algorithme de Gillespie (SSA — Stochastic Simulation Algorithm)** : méthode exacte de Monte-Carlo simulant réaction par réaction le temps d'attente exponentiel jusqu'au prochain événement et quelle réaction survient.

## 3. Exemples concrets et généraux
- **Persistance bactérienne aux antibiotiques** : même dans une population clonale homogène, le bruit stochastique fait basculer une petite fraction de bactéries dans un état de dormance métabolique qui survit aux antibiotiques sans aucune mutation génétique.
- **Décision lytique vs lysogénique du phage $\\lambda$** : la compétition stochastique entre les protéines CI et Cro en quelques copies explique que deux bactéries identiques infectées de la même manière suivent des destins opposés.

## 4. Tableau comparatif Modélisation Déterministe vs Stochastique

| Critère | Modèle Déterministe (ODE) | Modèle Stochastique (CME / Gillespie) |
| :--- | :--- | :--- |
| Hypothèse centrale | Grands nombres continus (moyenne) | Molécules discrètes et réactions probabilistes |
| Sortie simulée | Une trajectoire unique reproductible | **Distribution de trajectoires** et variance |
| Indispensable quand | Voies métaboliques à milliers de copies | **Promoteurs, facteurs rares, bifurcations cellulaires** |

## 5. Résumé clé & Question de vérification
**À retenir :** L'aléatoire moléculaire n'est pas qu'un défaut de mesure : le bruit intrinsèque génère une diversité phénotypique fonctionnelle (*bet-hedging*) que l'algorithme de Gillespie modélise exactement à l'échelle des molécules individuelles.
**Question :** Comment l'expérience à deux rapporteurs fluorescents (CFP et YFP sous promoteurs identiques dans une même cellule) permet-elle de séparer visuellement le bruit intrinsèque du bruit extrinsèque ?`,

  'Chercheur::Biologie Synthétique & Systèmes::Cellules minimales et ingénierie métabolique par flux balance analysis (FBA)': `## 1. Définition complète et objectifs pédagogiques
L'ingénierie métabolique vise à concevoir des usines cellulaires optimisées (ou des **cellules minimales** ne conservant que les gènes indispensables à la vie) en prédisant la distribution optimale des milliers de réactions biochimiques à l'échelle du génome grâce à l'**analyse de bilan de flux (FBA — Flux Balance Analysis)**.

## 2. Explication étape par étape
1. **Reconstruction métabolique à l'échelle du génome (GEM)** : matrice stœchiométrique $S$ (métabolites $\\times$ réactions) intégrant toutes les enzymes annotées, réactions de transport et équation de **biomasse** (précurseurs nécessaires pour bâtir une nouvelle cellule).
2. **Formulation mathématique de la FBA (Programmation Linéaire)** :
   - Hypothèse d'**état quasi-stationnaire métabolique** : $S \\cdot \\mathbf{v} = \\mathbf{0}$ (conservation de masse, chaque métabolite produit = consommé).
   - Contraintes thermodynamiques et de capacité : $v_i^{\\min} \\le v_i \\le v_i^{\\max}$ (irréversibilité, flux maximal de glucose/$O_2$ capté).
   - Maximisation d'une **fonction objectif $Z = \\mathbf{c}^T \\mathbf{v}$** (typiquement le taux de croissance de biomasse ou le flux de produit industriel).
3. **Applications à l'ingénierie et aux génomes minimaux** : prédiction rapide *in silico* des délétions géniques essentielles ou synthétiquement létales et conception de souches couplant la croissance à la sécrétion du métabolite voulu (ex : OptKnock).

## 3. Exemples concrets et généraux
- **Génome minimal synthétique (JCVI-syn3.0)** : en supprimant systématiquement les gènes non essentiels d'un mycoplasme, une cellule autonome viable n'exige qu'environ $473$ gènes, tout en révélant une centaine de gènes essentiels de fonction encore inconnue.
- **Production microbienne d'artémisinine ou de biocarburants** : la FBA identifie les voies concurrentes consommatrices de NADPH ou d'acétyl-CoA à déléter pour maximiser le rendement molaire du produit ciblé.

## 4. Tableau des composantes d'un modèle FBA

| Élément FBA | Signification biologique | Contrainte mathématique |
| :--- | :--- | :--- |
| Matrice $S$ | Réseau de toutes les réactions stœchiométriques | $S \\cdot \\mathbf{v} = \\mathbf{0}$ (état stationnaire) |
| Bornes $[v_{\\min}, v_{\\max}]$ | Irréversibilité + disponibilité des nutriments | Flux d'entrée (glucose, $O_2$) bornés |
| Fonction objectif $Z$ | Stratégie évolutive ou industrielle | $\\max Z$ (biomasse ou produit ciblé) |

## 5. Résumé clé & Question de vérification
**À retenir :** Sans nécessiter des milliers de constantes cinétiques introuvables, la FBA utilise la stœchiométrie et l'optimisation linéaire pour prédire à l'échelle du génome entier la croissance et les meilleurs détournements métaboliques.
**Question :** Quelle information supplémentaire requiert une simulation cinétique classique (ODE) par rapport à la FBA, et quelle est l'hypothèse centrale qui permet à la FBA de s'en passer ?`,

  'Chercheur::Immuno-oncologie & Médecine Translationnelle::Néoantigènes tumoraux et vaccins personnalisés à ARNm': `## 1. Définition complète et objectifs pédagogiques
Les **néoantigènes** sont des peptides strictement absents du génome sain, créés par des mutations somatiques non synonymes, décalages de cadre de lecture (*indels*) ou épissages aberrants propres aux cellules cancéreuses. Parce qu'ils n'ont jamais subi de tolérance centrale dans le thymus, ils déclenchent des réponses T très puissantes et permettent de concevoir des **vaccins personnalisés à ARNm**.

## 2. Explication étape par étape
1. **Pipeline bioinformatique de découverte** :
   - Séquençage exome (WES) apparié **Tumeur vs Sang sain** pour identifier les mutations somatiques réelles.
   - **RNA-seq tumoral** pour vérifier que le gène muté est effectivement exprimé dans la tumeur.
   - Typage **HLA** du patient et prédiction d'affinité de liaison peptide–CMH I/II (NetMHCpan) + présentation protéasomale et immunogénicité.
2. **Formulation du vaccin personnalisé** : sélection des $15\\text{ à }34$ meilleurs néoépitopes concaténés en tandem dans un seul transcrit synthétique d'**ARNm modifié encapsulé en LNP**.
3. **Synergie clinique** : injecté au patient (souvent en adjuvant après chirurgie ou associé à un **anti-PD-1**), le vaccin amplifie *de novo* des clones T CD4+ et CD8+ polyspécifiques contre les micrométastases résiduelles.

## 3. Exemples concrets et généraux
- **Prévention de la rechute en mélanome ou cancer du pancréas réséqué** : l'association vaccin ARNm personnalisé + pembrolizumab réduit significativement le risque de récidive en érigeant une mémoire T ciblant plusieurs néoantigènes à la fois pour empêcher l'échappement d'un seul clone.
- **Néoantigènes partagés (*public neoantigens*)** : les mutations récurrentes comme *KRAS G12D/V* ou *BRAF V600E* associées à des allèles HLA fréquents ouvrent la voie à des vaccins « sur étagère ».

## 4. Tableau des étapes de conception d'un vaccin néoantigénique

| Étape | Donnée / Algorithme clé | Filtre critique |
| :--- | :--- | :--- |
| Détection somatique | WES Tumeur vs Sain | Exclure les variants germinaux du soi |
| Expression & Clonalité | RNA-seq + VAF | Prioriser les mutations **clonales** fortement exprimées |
| Présentation HLA | Typage HLA + NetMHCpan | Prédire forte affinité sur le **CMH I et II du patient** |

## 5. Résumé clé & Question de vérification
**À retenir :** Les vaccins personnalisés à ARNm transforment le profil mutationnel unique de chaque tumeur en une ordonnance immunologique sur mesure activant des lymphocytes T naïfs de haute affinité.
**Question :** Pourquoi privilégie-t-on les mutations dites « clonales » (présentes dans 100 % des cellules tumorales) plutôt que des mutations sous-clonales lors du choix des néoantigènes vaccinaux ?`,

  'Chercheur::Immuno-oncologie & Médecine Translationnelle::Résistance aux inhibiteurs de points de contrôle et épuisement lymphocytaire T': `## 1. Définition complète et objectifs pédagogiques
Malgré l'essor des inhibiteurs de points de contrôle (anti-PD-1, anti-CTLA-4), la majorité des patients présentent une **résistance primaire** ou développent une **résistance acquise**. Comprendre les mécanismes cellulaires et épigénétiques de l'**épuisement lymphocytaire T (*T cell exhaustion*)** et de la perte de sensibilité tumorale guide les combinaisons thérapeutiques actuelles.

## 2. Explication étape par étape
1. **Spectre de l'épuisement des lymphocytes T (TEX)** : face à une stimulation antigénique chronique, les T CD8+ activent le facteur maître **TOX** et suivent un gradient progressif :
   - **TEX progéniteurs ($T_{\\text{pex}}$, TCF1+ PD-1+)** : conservent une capacité d'auto-renouvellement et représentent **la sous-population qui répond et prolifère** sous blocage anti-PD-1.
   - **TEX terminalement épuisés (TCF1- TIM-3+ LAG-3+ TOX++)** : verrouillés par un remodelage épigénétique rigide de la chromatine, ils ne sont plus réactivables par les seuls anti-PD-1.
2. **Mécanismes tumoraux de résistance acquise** : mutations perte de fonction de **B2M** (perte totale d'expression du CMH I en surface), mutations de la voie **JAK1/JAK2** (insensibilité à l'IFN-$\\gamma$), exclusion immunitaire par la voie **WNT/$\\beta$-caténine** ou stroma fibrotique TGF-$\\beta$.

## 3. Exemples concrets et généraux
- **Association Anti-PD-1 + Anti-LAG-3** : co-cibler deux récepteurs inhibiteurs restaure la fonction effectrice des lymphocytes T dans les tumeurs où PD-1 seul ne suffit plus.
- **Rôle du microbiote intestinal sur la réponse aux ICI** : certaines espèces commensales (*Akkermansia muciniphila*, *Bifidobacterium*) améliorent le recrutement et l'activation des cellules dendritiques intra-tumorales, inversant certaines résistances primaires.

## 4. Tableau des résistances majeures aux immunothérapies

| Mécanisme | Cible altérée | Conséquence fonctionnelle | Piste thérapeutique de contournement |
| :--- | :--- | :--- | :--- |
| Épuisement terminal fixe | TOX, verrouillage chromatine | Absence de prolifération sous anti-PD-1 | Cytokines ingénierées (IL-2 ciblée), CAR-T |
| Perte de présentation | Mutation **B2M** / HLA | Tumeur invisible aux T CD8+ | Activation des cellules **NK** ou anticorps bispécifiques |
| Désert immunitaire | Voie $\\beta$-caténine, TGF-$\\beta$ | T exclus en périphérie tumorale | Anti-TGF-$\\beta$, radiothérapie focale, virus oncolytiques |

## 5. Résumé clé & Question de vérification
**À retenir :** Les anti-PD-1 agissent principalement en amplifiant les progéniteurs $T_{\\text{pex}}$ (TCF1+), mais échouent dès que les T sont épigénétiquement verrouillés en épuisement terminal ou que la tumeur perd son CMH I (B2M).
**Question :** Quel phénotype de lymphocyte T (progéniteur TCF1+ ou terminalement épuisé TOX++ TIM-3+) assure l'essentiel du rebond proliferatif après administration d'un anticorps anti-PD-1 ?`,

  'Chercheur::Immuno-oncologie & Médecine Translationnelle::Biopsies liquides, ADN tumoral circulant (ctDNA) et suivi longitudinal': `## 1. Définition complète et objectifs pédagogiques
La **biopsie liquide** analyse de manière non invasive, par simple prise de sang, les fragments moléculaires relargués par les tumeurs dans la circulation : principalement l'**ADN tumoral circulant (ctDNA)** au sein de l'ADN libre circulant (**cfDNA**), ainsi que les **cellules tumorales circulantes (CTC)** et les vésicules extracellulaires.

## 2. Explication étape par étape
1. **Biologie du cfDNA et du ctDNA** : l'apoptose et la nécrose libèrent des fragments d'ADN protégés autour d'un nucléosome ($\approx 167\\,\\text{pb}$ pour le cfDNA sain ; souvent légèrement plus courts, $\\approx 145\\,\\text{pb}$, pour le ctDNA). Demi-vie plasmatique très brève ($\approx 30\\text{–}120\\,\\text{min}$), offrant une photographie en temps réel.
2. **Détection ultrasensible (sensibilité $< 0{,}01\\,\\%$)** : le ctDNA ne représente parfois qu'une fraction infime du cfDNA total. On utilise le **ddPCR** (PCR digitale en gouttelettes) pour suivre une mutation connue, ou le NGS avec **codes-barres duplex (UMI)** réduisant les erreurs de séquençage sous $10^{-5}$.
3. **Applications cliniques majeures** : détection de la **maladie résiduelle minimale (MRD)** après chirurgie, suivi dynamique de la réponse aux traitements et identification précoce des mutations de résistance (ex : apparition de EGFR T790M/C797S) sans nouvelle biopsie invasive.

## 3. Exemples concrets et généraux
- **Détection de MRD post-chirurgicale** : un patient opéré dont le ctDNA devient négatif a un risque de rechute très faible, tandis qu'un ctDNA positif détecte une récidive moléculaire plusieurs mois avant l'imagerie scanner.
- **Évolution clonale multi-sites** : contrairement à une biopsie tissulaire unique qui ne prélève qu'une zone d'une seule lésion, le ctDNA intègre les mutations provenant simultanément de toutes les métastases d'un patient.

## 4. Tableau comparatif Biopsie tissulaire vs Biopsie liquide (ctDNA)

| Critère | Biopsie tissulaire | Biopsie liquide (ctDNA) |
| :--- | :--- | :--- |
| Caractère invasif | Chirurgie / ponction | **Simple prélèvement sanguin répétable** |
| Hétérogénéité spatiale | Limitée au fragment prélevé | **Capture toutes les métastases simultanément** |
| Histologie & architecture TME | **Seule à la fournir** | Absente (profil moléculaire uniquement) |

## 5. Résumé clé & Question de vérification
**À retenir :** Grâce à sa demi-vie très courte et au séquençage corrigé par UMI, le ctDNA révèle en temps réel la charge tumorale résiduelle et l'émergence de sous-clones résistants bien avant les signes radiologiques.
**Question :** Pourquoi la demi-vie très courte du ctDNA dans le sang (moins de 2 heures) est-elle un atout majeur pour évaluer l'efficacité d'un traitement ?`,

  'Chercheur::IA Scientifique & Biologie Computationnelle Avancée::Modèles de langage protéiques (PLM) et conception de novo d’enzymes': `## 1. Définition complète et objectifs pédagogiques
Tout comme les grands modèles de langage apprennent la grammaire d'une langue humaine sur des milliards de phrases, les **modèles de langage protéiques (PLM)** (ex : ESM, ProtTrans) s'entraînent sur des centaines de millions de séquences naturelles pour capturer les lois biophysiques de repliement, d'évolution et de catalyse, permettant aujourd'hui la **conception *de novo* de protéines et d'enzymes inédites**.

## 2. Explication étape par étape
1. **Apprentissage auto-supervisé sur séquences** : par masquage aléatoire d'acides aminés (*Masked Language Modeling*), les couches d'attention du PLM apprennent implicitement quels résidus sont en contact 3D (co-évolution) et quelles mutations conservent ou améliorent la stabilité (*zero-shot fitness prediction*).
2. **Conception *de novo* orientée structure (Diffusion générative : RFdiffusion + ProteinMPNN)** :
   - Partant d'un site actif catalytique ou d'une interface de liaison cible, un modèle de **diffusion équivariante 3D** génère un squelette protéique inédit (*backbone*) parfaitement adapté géométriquement.
   - La conception inverse (*inverse folding*, ex : **ProteinMPNN**) calcule ensuite la séquence optimale d'acides aminés qui se repliera fidèlement dans ce squelette avec une solubilité élevée.

## 3. Exemples concrets et généraux
- **Création d'inhibiteurs thérapeutiques sur mesure** : génération en quelques jours *in silico* de mini-protéines hyperstables de $60\\text{ acides aminés}$ se liant avec une affinité picomolaire à une cible virale ou tumorale précise sans passer par l'immunisation animale.
- **Évolution dirigée accélérée d'enzymes** : un PLM suggère directement les $5\\text{ à }10$ combinaisons de mutations augmentant la thermostabilité ou l'activité catalytique d'une enzyme plastique-dégradante (PETase), réduisant de plusieurs ordres de grandeur le nombre de variants à tester au laboratoire.

## 4. Tableau des briques d'IA générative en ingénierie des protéines

| Brique logicielle | Entrée | Sortie | Rôle dans le design *de novo* |
| :--- | :--- | :--- | :--- |
| **PLM (ESM)** | Séquence primaire | Embeddings & vraisemblance de mutations | Évaluer l'effet évolutif des mutations |
| **RFdiffusion** | Cible 3D / motif catalytique | Squelette 3D inédit (*backbone*) | Sculpter une forme géométrique complémentaire |
| **ProteinMPNN** | Squelette 3D | Séquence optimale d'acides aminés | Trouver la séquence qui stabilise le repliement |

## 5. Résumé clé & Question de vérification
**À retenir :** Le couplage entre modèles génératifs de géométrie 3D (diffusion), conception inverse de séquence (ProteinMPNN) et validation prédictive (AlphaFold/PLM) transforme la biologie des protéines d'une science d'observation en une véritable discipline d'ingénierie rationnelle.
**Question :** Quel problème résout spécifiquement un modèle d'*inverse folding* (comme ProteinMPNN) après qu'un modèle de diffusion a dessiné un squelette protéique 3D ?`,

  'Chercheur::IA Scientifique & Biologie Computationnelle Avancée::Intégration multi-omique spatiale et jumeaux numériques cellulaires': `## 1. Définition complète et objectifs pédagogiques
La biologie contemporaine ne sépare plus les couches moléculaires ni leur géométrie tissulaire : la **transcriptomique et protéomique spatiales** conservent les coordonnées $(x, y)$ de chaque cellule dans le tissu intact, tandis que l'**intégration multi-omique** et les **jumeaux numériques cellulaires** visent à prédire virtuellement la réponse d'une cellule ou d'un organe entier à une perturbation.

## 2. Explication étape par étape
1. **Technologies spatiales haute résolution** :
   - **Capture sur lames à codes-barres spatiaux** (Visium HD, Stereo-seq) : capture l'ensemble du transcriptome avec résolution sub-cellulaire.
   - **Imagerie par hybridation cyclique *in situ*** (MERFISH, Xenium, CosMx) : détecte jusqu'à des milliers de transcrits individuels directement dans le tissu à la résolution sub-micronique.
2. **Intégration multi-omique (scRNA + scATAC + Protéomique + Spatial)** : méthodes d'apprentissage de représentations latentes conjointes (MOFA+, scVI/MultiVI, graphes hétérogènes) reliant accessibilité de la chromatine, réseaux de facteurs de transcription et dialogues cellule-cellule dépendants de la distance.
3. **Vers les jumeaux numériques cellulaires (*Virtual Cells*)** : modèles de fondation multimodaux prédisant l'état transcriptionnel et phénotypique complet résultant d'un knock-out génétique ou d'une combinaison de molécules non encore testée expérimentalement (*in silico perturbation*).

## 3. Exemples concrets et généraux
- **Cartographie des niches immunitaires tumorales** : en combinant spatial transcriptomics et immunophénotypage multiplexé, on observe à l'échelle du micron pourquoi certaines régions riches en structures lymphoïdes tertiaires répondent à l'immunothérapie alors que les zones hypoxiques adjacentes restent réfractaires.
- **Criblage virtuel combinatoire** : tester expérimentalement toutes les paires de knock-outs parmi $20\\,000$ gènes représente $200\\text{ millions}$ d'expériences ; un jumeau numérique prédit les combinaisons synthétiquement létales les plus prometteuses avant validation ciblée.

## 4. Tableau de convergence multi-omique spatiale

| Couche mesurée | Ce qu'elle révèle | Contrainte principale |
| :--- | :--- | :--- |
| Épigénomique (scATAC-seq) | Enhancers ouverts et régulation potentielle | Signal binaire creux |
| Transcriptomique spatiale | Expression génique + **architecture tissulaire exacte** | Compromis couverture vs résolution |
| Protéomique / Métabolomique spatiale | Effecteurs réels et gradients métaboliques | Moins de cibles quantifiées simultanément |

## 5. Résumé clé & Question de vérification
**À retenir :** En restituant le contexte spatial natif des tissus et en fusionnant épigénome, transcriptome et protéome dans des modèles génératifs, l'intégration multi-omique pose les fondations des cellules virtuelles prédictives.
**Question :** Quelle information biologique capitale perdue lors de la dissociation cellulaire d'un scRNA-seq classique est restaurée par la transcriptomique spatiale ?`,
};
