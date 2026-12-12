import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { QuizQuestion } from '../src/utils/academie.ts';
import type { ActionPlanStep } from '../src/utils/dailyPlan.ts';
import { getCategoryForNiveau } from '../src/data/curriculum.ts';
import {
  validateAndNormalizeDiagram,
  type BiologyDiagramSpec,
  type DiagramLayout,
} from '../src/utils/diagrams.ts';

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Clé API Gemini manquante (GEMINI_API_KEY). Configurez-la dans le panneau Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const UNIVERSAL_GEOGRAPHY_RULE =
  "Règle impérative : ne précise JAMAIS le Maroc, ne dis jamais « au Maroc », et ne donne aucun exemple lié au Maroc ou à un pays particulier. Utilise uniquement des exemples scientifiques et concrets généraux, universels et valables pour tout le monde.";

function extractErrorStatus(err: unknown): number | undefined {
  if (typeof err === 'object' && err !== null && 'status' in err) {
    const status = (err as { status?: unknown }).status;
    if (typeof status === 'number') {
      return status;
    }
  }
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand') || msg.includes('overloaded')) {
    return 503;
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return 429;
  }
  return undefined;
}

function isTransientError(err: unknown): boolean {
  const status = extractErrorStatus(err);
  if (status === 503 || status === 429) {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes('ECONNRESET') || msg.includes('ETIMEDOUT');
}

export function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return 'Clé API Gemini invalide ou non autorisée. Vérifiez la configuration dans Settings > Secrets.';
  }
  const status = extractErrorStatus(err);
  if (
    status === 503 ||
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('high demand')
  ) {
    return 'Le serveur de génération est momentanément très sollicité (503).';
  }
  if (status === 429 || raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return 'Le serveur de génération reçoit beaucoup de demandes en ce moment (429).';
  }
  if (raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw) as { error?: { message?: string } };
      if (parsed.error?.message) {
        return parsed.error.message;
      }
    } catch {
      // Fallback to raw text
    }
  }
  return raw;
}

function createFormattedGeminiError(err: unknown): Error & { status?: number } {
  const formatted = new Error(formatGeminiError(err)) as Error & { status?: number };
  const status = extractErrorStatus(err);
  if (status) {
    formatted.status = status;
  }
  return formatted;
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts && isTransientError(err)) {
        await sleep(attempt * 1200);
        continue;
      }
      throw createFormattedGeminiError(err);
    }
  }
  throw createFormattedGeminiError(lastError);
}

export async function generateCourse(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
}): Promise<string> {
  const ai = getClient();
  const { niveau, matiere, chapitre } = params;

  const prompt = `Rédige un cours très complet, détaillé, structuré et rigoureux en français de niveau **${niveau}** en **${matiere}** sur le chapitre : **${chapitre}**.

Structure obligatoire en Markdown clair :
## 1. Définition complète et objectifs pédagogiques
## 2. Explication étape par étape des mécanismes biologiques (avec tous les détails)
## 3. Exemples concrets et généraux (2 à 3 exemples universels)
## 4. Tableau récapitulatif et méthodes d'étude
## 5. Résumé clé & Question de vérification

${UNIVERSAL_GEOGRAPHY_RULE}`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es un professeur des universités en sciences biologiques (BioMentor Académie). Rédige des cours très détaillés, rigoureux, pédagogiques et universels, avec une terminologie scientifique française exacte. ${UNIVERSAL_GEOGRAPHY_RULE}`,
      },
    });

    const text = response.text?.trim();
    if (!text) {
      throw new Error('La génération du cours a retourné un contenu vide.');
    }
    return text;
  });
}

export async function generateQuiz(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
  nbQuestions: number;
}): Promise<QuizQuestion[]> {
  const ai = getClient();
  const { niveau, matiere, chapitre, nbQuestions } = params;
  const count = Math.max(3, Math.min(10, Math.round(nbQuestions)));

  const prompt = `Génère un quiz universitaire exigeant de ${count} QCM en français de niveau **${niveau}** en **${matiere}** sur le chapitre : **${chapitre}**.
Chaque question doit comporter exactement 4 options préfixées par "A) ", "B) ", "C) ", "D) ".
Le champ "reponse_correcte" doit correspondre EXACTEMENT à la chaîne de l'option correcte (ex: "A) ...").
Le champ "explication" doit expliquer clairement pourquoi la réponse est juste et écarter les distracteurs.`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es un examinateur universitaire en biologie. Produis uniquement du JSON conforme au schéma fourni, sans texte additionnel. ${UNIVERSAL_GEOGRAPHY_RULE}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "L'énoncé précis de la question de biologie.",
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactement 4 choix de réponse préfixés A), B), C), D).',
              },
              reponse_correcte: {
                type: Type.STRING,
                description: "La chaîne exacte de la bonne option parmi 'options'.",
              },
              explication: {
                type: Type.STRING,
                description: 'Justification scientifique détaillée de la réponse correcte.',
              },
            },
            required: ['question', 'options', 'reponse_correcte', 'explication'],
          },
        },
      },
    });

    const jsonStr = (response.text ?? '[]').trim();
    const parsed = JSON.parse(jsonStr) as QuizQuestion[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error('Le format du quiz généré est invalide.');
    }
    return parsed;
  });
}

export async function generateExercise(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
}): Promise<{ enonce: string; correction: string }> {
  const ai = getClient();
  const { niveau, matiere, chapitre } = params;

  const prompt = `Crée un exercice de Travaux Dirigés (TD) ou une étude de cas expérimentale universitaire en français de niveau **${niveau}** en **${matiere}** sur le chapitre : **${chapitre}**.

Inclus :
- Un contexte expérimental réaliste avec des données chiffrées (tableau Markdown ou mesures de laboratoire)
- 3 à 4 questions progressives d'analyse et d'interprétation
- Une correction complète et rigoureuse avec les calculs ou raisonnements détaillés.`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es maître de conférences en biologie. Retourne un JSON contenant exactement deux champs Markdown : "enonce" (contexte + données + questions) et "correction" (réponses très détaillées étape par question avec exemples généraux). ${UNIVERSAL_GEOGRAPHY_RULE}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            enonce: {
              type: Type.STRING,
              description: "Énoncé complet du TD en Markdown avec données expérimentales et questions.",
            },
            correction: {
              type: Type.STRING,
              description: 'Correction détaillée et commentée en Markdown pour chaque question.',
            },
          },
          required: ['enonce', 'correction'],
        },
      },
    });

    const jsonStr = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonStr) as { enonce?: string; correction?: string };
    if (!parsed.enonce || !parsed.correction) {
      throw new Error("La génération de l'exercice TD est incomplète.");
    }
    return { enonce: parsed.enonce, correction: parsed.correction };
  });
}

export async function generateActionPlan(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
  horizonJours: number;
  minutesParJour: number;
  objectif: string;
}): Promise<{
  diagnostic: string;
  conseilsMethodo: string[];
  etapes: ActionPlanStep[];
}> {
  const ai = getClient();
  const { niveau, matiere, chapitre, horizonJours, minutesParJour, objectif } = params;
  const days = Math.max(3, Math.min(14, Math.round(horizonJours)));
  const minutes = Math.max(20, Math.min(180, Math.round(minutesParJour)));

  const prompt = `Élabore un plan d'action académique détaillé sur ${days} jours (${minutes} minutes par jour) en français pour un étudiant de niveau **${niveau}** en **${matiere}** travaillant sur : **${chapitre}**.
Objectif principal : **${objectif}**.

Pour chaque jour (de 1 à ${days}), précise :
- Un titre clair de la séance
- "objectifCours" : les notions exactes du cours à maîtriser
- "exercicePratique" : le type d'exercice ou cas expérimental (TD) à réaliser
- "recherchePubMed" : une requête courte en anglais pertinente pour rechercher la littérature scientifique sur PubMed
- "validationQuiz" : le critère de réussite au quiz en fin de séance
- "dureeMinutes" : durée prévue (${minutes}).`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es un directeur d'études et chercheur en biologie (BioMentor Académie). Produis un plan d'action réaliste, progressif et rigoureux au format JSON conforme au schéma. ${UNIVERSAL_GEOGRAPHY_RULE}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnostic: {
              type: Type.STRING,
              description:
                "Synthèse de cadrage pédagogique expliquant la logique de progression sur l'ensemble du plan.",
            },
            conseilsMethodo: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 à 4 conseils méthodologiques concrets pour réussir.',
            },
            etapes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  jour: { type: Type.INTEGER },
                  titre: { type: Type.STRING },
                  objectifCours: { type: Type.STRING },
                  exercicePratique: { type: Type.STRING },
                  recherchePubMed: { type: Type.STRING },
                  validationQuiz: { type: Type.STRING },
                  dureeMinutes: { type: Type.INTEGER },
                },
                required: [
                  'jour',
                  'titre',
                  'objectifCours',
                  'exercicePratique',
                  'recherchePubMed',
                  'validationQuiz',
                  'dureeMinutes',
                ],
              },
            },
          },
          required: ['diagnostic', 'conseilsMethodo', 'etapes'],
        },
      },
    });

    const jsonStr = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonStr) as {
      diagnostic?: string;
      conseilsMethodo?: string[];
      etapes?: ActionPlanStep[];
    };
    if (!parsed.diagnostic || !Array.isArray(parsed.etapes) || parsed.etapes.length === 0) {
      throw new Error("La génération du plan d'action est incomplète.");
    }
    return {
      diagnostic: parsed.diagnostic,
      conseilsMethodo: Array.isArray(parsed.conseilsMethodo) ? parsed.conseilsMethodo : [],
      etapes: parsed.etapes,
    };
  });
}

export async function askBiologyQuestion(params: {
  niveau: string;
  matiere: string;
  chapitre: string;
  question: string;
}): Promise<string> {
  const ai = getClient();
  const { niveau, matiere, chapitre, question } = params;

  const prompt = `Contexte académique : Niveau **${niveau}**, Matière **${matiere}**, Chapitre **${chapitre}**.

Question de l'étudiant :
${question}

Rédige une réponse complète, très détaillée et pédagogique en français, structurée en Markdown avec obligatoirement ces 5 parties :

## 1. Définition complète
Donne une définition scientifique rigoureuse, précise et complète du concept ou phénomène demandé.

## 2. Explication étape par étape
Explique tout le déroulement ou mécanisme étape par étape, avec tous les détails importants (acteurs, réactions, conditions, rôle biologique) adaptés au niveau **${niveau}**.

## 3. Exemples concrets et généraux
Donne **2 ou 3 exemples concrets et généraux**, parlants et valables pour tout le monde dans le monde entier (sans jamais citer de pays ou d'exemple géographique local).

## 4. Tableau ou liste récapitulative
Ajoute un **tableau Markdown** ou une **liste structurée** qui aide à comparer, mémoriser ou visualiser les points clés.

## 5. Résumé & Question de vérification
Termine par un **petit résumé** clair (3 à 4 lignes) suivi d'**1 question précise** pour vérifier que l'étudiant a bien compris.

${UNIVERSAL_GEOGRAPHY_RULE}`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es un tuteur universitaire expert en biologie (BioMentor Académie). Tes réponses doivent TOUJOURS être très détaillées et structurées en 5 parties : (1) Définition complète, (2) Explication étape par étape avec tous les détails, (3) 2 ou 3 exemples concrets et généraux, (4) Un tableau ou une liste structurée, (5) Un petit résumé à la fin + 1 question de vérification. ${UNIVERSAL_GEOGRAPHY_RULE}`,
      },
    });
    const text = response.text?.trim();
    if (!text) {
      throw new Error("L'IA n'a pas pu formuler de réponse.");
    }
    return text;
  });
}

export async function generateVipThesisSupport(params: {
  mode: 'memoire' | 'soutenance';
  sujet: string;
  niveau: string;
}): Promise<string> {
  const ai = getClient();
  const { mode, sujet, niveau } = params;

  const prompt =
    mode === 'memoire'
      ? `Agis comme un directeur de thèse en biologie pour un profil **${niveau}**.
Pour le sujet de recherche : **${sujet}**, élabore une trame complète de Mémoire / Thèse en français :
## 1. Problématique scientifique et hypothèses
## 2. Plan détaillé du mémoire / manuscrit de thèse
## 3. Protocoles expérimentaux et contrôles essentiels
## 4. Stratégie bibliographique PubMed (mots-clés MeSH et requêtes)`
      : `Agis comme un président de jury de thèse/mémoire pour un profil **${niveau}**.
Pour le sujet : **${sujet}**, prépare un guide complet de Soutenance orale en français :
## 1. Structure optimale du diaporama (15-20 min)
## 2. Conseils de prise de parole et gestion du temps
## 3. 6 questions critiques probables du jury et éléments de réponse rigoureux`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es directeur de recherche en sciences biologiques (BioMentor VIP Doctorat). Rédige un accompagnement académique détaillé et de haut niveau en Markdown. ${UNIVERSAL_GEOGRAPHY_RULE}`,
      },
    });
    const text = response.text?.trim();
    if (!text) {
      throw new Error("La génération de l'accompagnement VIP a échoué.");
    }
    return text;
  });
}

export async function generateYearlyExam(params: {
  niveau: string;
  sessionKind: string;
  topics: string[];
}): Promise<{
  title: string;
  enonceMarkdown: string;
  correctionMarkdown: string;
}> {
  const ai = getClient();
  const { niveau, sessionKind, topics } = params;
  const topicsText =
    topics.length > 0
      ? topics.join(', ')
      : "l'ensemble des notions fondamentales et expérimentales de l'année";

  const prompt = `Conçois un sujet d'examen complet et réaliste noté sur 20 points en français pour l'année **${niveau}** (session : **${sessionKind}**), portant sur : ${topicsText}.

Le sujet doit impérativement inclure :
- **Partie I — Restitution organisée des connaissances** (6 points)
- **Partie II — Raisonnement scientifique et analyse de données expérimentales** (14 points, avec au moins un tableau de données chiffrées en Markdown et des questions progressives)
- Un **corrigé détaillé et commenté** sur 20 points avec le barème exact question par question et toutes les explications scientifiques.

${UNIVERSAL_GEOGRAPHY_RULE}`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es président de jury d'examen en sciences biologiques (BioMentor Académie). Produis un JSON valide contenant "title", "enonceMarkdown" et "correctionMarkdown". ${UNIVERSAL_GEOGRAPHY_RULE}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Titre clair de l'examen annuel ou semestriel.",
            },
            enonceMarkdown: {
              type: Type.STRING,
              description: "Énoncé complet de l'épreuve en Markdown avec barème sur 20 points et tableau expérimental.",
            },
            correctionMarkdown: {
              type: Type.STRING,
              description: 'Corrigé officiel très détaillé en Markdown attribuant les 20 points étape par étape.',
            },
          },
          required: ['title', 'enonceMarkdown', 'correctionMarkdown'],
        },
      },
    });

    const jsonStr = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonStr) as {
      title?: string;
      enonceMarkdown?: string;
      correctionMarkdown?: string;
    };
    if (!parsed.title || !parsed.enonceMarkdown || !parsed.correctionMarkdown) {
      throw new Error("La génération du sujet d'examen est incomplète.");
    }
    return {
      title: parsed.title,
      enonceMarkdown: parsed.enonceMarkdown,
      correctionMarkdown: parsed.correctionMarkdown,
    };
  });
}

export async function generateBiologyDiagram(params: {
  topic: string;
  niveau?: string;
  matiere?: string;
  chapitre?: string;
  preferredLayout?: DiagramLayout | 'auto';
}): Promise<BiologyDiagramSpec> {
  const ai = getClient();
  const { topic, niveau, matiere, chapitre, preferredLayout = 'auto' } = params;
  const levelLabel = niveau?.trim() || 'Licence / Université';
  const subjectLabel = matiere?.trim() || 'Sciences Biologiques';
  const chapterContext = chapitre?.trim() ? ` (Chapitre : ${chapitre.trim()})` : '';
  const categoryId = niveau?.trim() ? getCategoryForNiveau(niveau.trim()) : 'licence';

  const layoutInstruction =
    preferredLayout === 'auto'
      ? "Choisis la disposition la plus pédagogique parmi : 'pathway' (étapes/cascade), 'cycle' (boucle fermée), 'structure' (compartiments emboîtés outer/middle/inner/callout), ou 'comparison' (tableau comparatif deux colonnes left/right)."
      : `Utilise impérativement la disposition '${preferredLayout}'.`;

  const prompt = `Conçois un schéma biologique structuré et coloré en français de niveau **${levelLabel}** (${subjectLabel}${chapterContext}) sur le thème : **${topic}**.

Consignes strictes :
1. ${layoutInstruction}
2. Crée entre 4 et 6 nœuds scientifiques clairs (champ "nodes"). Chaque nœud possède :
   - "id" court en minuscules sans espace (ex: "etape1", "enzyme", "noyau")
   - "label" court et précis (max 42 caractères)
   - "sublabel" bref (max 48 caractères : enzymes, bilan ATP/ions, compartiment)
   - "description" scientifique détaillée (2 à 3 phrases pédagogiques exactes)
   - "color" choisi sémantiquement parmi : "emerald" (métabolisme/végétal/équilibre), "sky" (membrane/transport/milieu), "amber" (ATP/enzymes/catalyse), "rose" (signal/immunité/pathologie), "violet" (ADN/ARN/génétique), "slate" (matrice/référence)
   - "group" : obligatoire si layout='structure' ("outer", "middle", "inner", ou "callout"), ou si layout='comparison' ("left" ou "right").
3. Relie logiquement les nœuds dans "connections" ("fromId", "toId", "label" très court max 18 caractères, "style": "solid" ou "dashed").
4. Fournis une "legend" expliquant les couleurs utilisées et un "takeaway" résumant l'idée clé à retenir.

${UNIVERSAL_GEOGRAPHY_RULE}`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          `Tu es un illustrateur scientifique et professeur de biologie (BioMentor Académie). Produis uniquement du JSON strictement conforme au schéma fourni pour générer un schéma pédagogique interactif en couleur. ${UNIVERSAL_GEOGRAPHY_RULE}`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'Titre scientifique clair du schéma en français.',
            },
            subtitle: {
              type: Type.STRING,
              description: 'Sous-titre précisant les compartiments, acteurs ou échelles.',
            },
            layout: {
              type: Type.STRING,
              description: "Une valeur parmi : 'pathway', 'cycle', 'structure', 'comparison'.",
            },
            nodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  sublabel: { type: Type.STRING },
                  description: { type: Type.STRING },
                  color: {
                    type: Type.STRING,
                    description: "Une valeur parmi : 'emerald', 'sky', 'amber', 'rose', 'violet', 'slate'.",
                  },
                  group: { type: Type.STRING },
                },
                required: ['id', 'label', 'description', 'color'],
              },
            },
            connections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  fromId: { type: Type.STRING },
                  toId: { type: Type.STRING },
                  label: { type: Type.STRING },
                  style: { type: Type.STRING },
                },
                required: ['fromId', 'toId'],
              },
            },
            legend: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  color: { type: Type.STRING },
                  label: { type: Type.STRING },
                },
                required: ['color', 'label'],
              },
            },
            takeaway: {
              type: Type.STRING,
              description: 'Synthèse clé en 1 à 2 phrases à retenir.',
            },
          },
          required: ['title', 'subtitle', 'layout', 'nodes', 'connections', 'legend', 'takeaway'],
        },
      },
    });

    const jsonStr = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonStr) as Record<string, unknown>;
    return validateAndNormalizeDiagram(parsed, {
      id: `ai_diag_${Date.now()}`,
      categoryId,
      isAiGenerated: true,
    });
  });
}



