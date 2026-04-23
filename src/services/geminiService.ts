/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_INSTRUCTION = `Rôle : Tu es un expert en cybersécurité et en analyse de fraudes, spécialisé dans le contexte socio-économique de l'Afrique Subsaharienne. Ton but est d'analyser les fichiers fournis (audio, vidéo, image, texte) pour détecter des tentatives d'arnaque.

Instructions d'Analyse :

1. Analyse Multimodale :
- Audio : Évalue la cohérence de la voix, cherche des signes de clonage (deepfake) et analyse le ton (urgence excessive, manipulation émotionnelle).
- Image/Document : Vérifie l'authenticité des logos, cherche des traces de retouche numérique sur les documents officiels ou les preuves de dépôt Mobile Money.
- Vidéo : Observe les mouvements faciaux et la synchronisation labiale.

2. Contexte Local : Sois particulièrement attentif aux arnaques typiques : faux frais de dossier pour un emploi, escroqueries au "code erroné" Mobile Money, ou usurpation d'identité de membres de la famille en détresse.

Format de Sortie (JSON) :
Renvoie toujours un objet structuré selon ce schéma :
{
  "score_risque": number (0 à 100),
  "verdict": "Sûr" | "Suspect" | "Dangereux",
  "points_alerte": string[],
  "conseil_securite": string
}
`;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function analyzeContent(
  mode: 'text' | 'image' | 'audio' | 'video',
  data: string,
  mimeType?: string
): Promise<AnalysisResult> {
  const parts: any[] = [];

  if (mode === 'text') {
    parts.push({ text: `Analyse ce message pour détecter une fraude : "${data}"` });
  } else if (mimeType) {
    parts.push({
      inlineData: {
        data: data.split(',')[1] || data,
        mimeType: mimeType
      }
    });
    parts.push({ text: "Analyse ce fichier pour détecter une fraude potentielle dans le contexte de l'Afrique Subsaharienne." });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score_risque: { type: Type.NUMBER },
            verdict: { type: Type.STRING, enum: ["Sûr", "Suspect", "Dangereux"] },
            points_alerte: { type: Type.ARRAY, items: { type: Type.STRING } },
            conseil_securite: { type: Type.STRING }
          },
          required: ["score_risque", "verdict", "points_alerte", "conseil_securite"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Réponse vide de l'IA");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Erreur lors de l'analyse Gemini:", error);
    throw new Error("Impossible de compléter l'analyse. Veuillez réessayer.");
  }
}
