/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Verdict = 'Sûr' | 'Suspect' | 'Dangereux';

export interface AnalysisResult {
  score_risque: number;
  verdict: Verdict;
  points_alerte: string[];
  conseil_securite: string;
}

export type InputMode = 'text' | 'image' | 'audio' | 'video';

export interface AnalysisInput {
  mode: InputMode;
  text?: string;
  file?: {
    data: string;
    mimeType: string;
    name: string;
  };
}
