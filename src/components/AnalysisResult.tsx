/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle, CheckCircle2, ShieldAlert, Bug, Lightbulb, ArrowRight, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AnalysisResult as ResultType, Verdict } from '../types';

interface AnalysisResultProps {
  result: ResultType;
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  const verdictConfig: Record<Verdict, { icon: any; color: string; bg: string; text: string; borderColor: string }> = {
    'Sûr': { 
      icon: CheckCircle2, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50', 
      borderColor: 'border-emerald-600',
      text: 'Aucune anomalie critique détectée par nos algorithmes.' 
    },
    'Suspect': { 
      icon: AlertTriangle, 
      color: 'text-amber-600', 
      bg: 'bg-amber-50', 
      borderColor: 'border-amber-600',
      text: 'Indicateurs atypiques identifiés. Une vérification manuelle est conseillée.' 
    },
    'Dangereux': { 
      icon: ShieldAlert, 
      color: 'text-red-600', 
      bg: 'bg-red-50', 
      borderColor: 'border-red-600',
      text: 'Tentative de fraude confirmée. Interrompez tout contact immédiatement.' 
    }
  };

  const config = verdictConfig[result.verdict];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Result Card */}
      <div className={`brutal-border brutal-shadow bg-white p-8 md:p-10 flex flex-col md:flex-row items-center gap-10`}>
        <div className="relative w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-slate-100 shrink-0 border-2 border-slate-900">
          <div 
            className="absolute inset-0"
            style={{ 
              background: `conic-gradient(${result.score_risque > 70 ? '#ef4444' : result.score_risque > 30 ? '#f59e0b' : '#10b981'} ${result.score_risque}%, #f1f5f9 ${result.score_risque}% 100%)` 
            }}
          />
          <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
            <span className="text-4xl font-black mono tracking-tighter text-slate-900">{result.score_risque}</span>
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Score de Risque Global</h3>
          <p className={`text-4xl font-extrabold tracking-tighter uppercase mb-2 ${config.color}`}>
            {result.verdict}
          </p>
          <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide leading-relaxed">
            {config.text}
          </p>
        </div>

        <button className="p-4 border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-all group">
          <Share2 className="w-5 h-5 text-slate-900 group-hover:text-white transition-colors" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Alert Points */}
        <div className="bg-slate-50 border-2 border-slate-900 p-8 flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b-2 border-slate-900 pb-4">
            <Bug className="w-5 h-5 text-slate-900" />
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-900">Anomalies de sécurité</h4>
          </div>
          <ul className="space-y-4">
            {result.points_alerte.map((point, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className={`mt-1 min-w-[8px] h-[8px] border border-slate-900 ${result.verdict === 'Dangereux' ? 'bg-red-500' : 'bg-amber-500'}`} />
                <p className="text-sm font-semibold leading-tight text-slate-800">{point}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Security Advice */}
        <div className="bg-slate-900 text-white p-8 flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-24 h-24 border border-white/10 rounded-full" />
          
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <Lightbulb className="w-5 h-5 text-white" />
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Action Conseillée</h4>
          </div>
          <p className="text-sm font-medium leading-relaxed flex-1 italic">
            "{result.conseil_securite}"
          </p>
          
          <button className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
            Signaler l'arnaque
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-300 uppercase tracking-widest pt-4">
        <span>Généré par AfriGuard Engine v2.4</span>
        <span>Certificat Trust #839-C</span>
      </div>
    </motion.div>
  );
}

