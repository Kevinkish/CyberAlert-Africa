/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import AnalysisForm from './components/AnalysisForm';
import AnalysisResult from './components/AnalysisResult';
import { analyzeContent } from './services/geminiService';
import { AnalysisResult as ResultType, InputMode } from './types';
import { ShieldAlert, Database, Fingerprint, Activity } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResultType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (mode: InputMode, data: string, mimeType?: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await analyzeContent(mode, data, mimeType);
      setResult(response);
      setTimeout(() => {
        document.getElementById('analysis-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Une erreur critique est survenue lors de l'accès au moteur d'analyse.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc] selection:bg-slate-900 selection:text-white">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-16 pb-12">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-widest border border-red-200">
                  Alerte Fraude Active
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Update: 17:17 GMT
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[0.9]">
                SCANNEZ.<br />
                <span className="text-slate-300">ANALYSEZ.</span><br />
                PROTÉGEZ.
              </h1>
              <p className="text-lg font-semibold text-slate-500 max-w-xl uppercase tracking-wide leading-relaxed">
                Système d'analyse spectrographique et textuelle par IA pour la détection de manipulations en Afrique Subsaharienne.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Form area */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left col: Meta info */}
            <div className="lg:col-span-4 space-y-12 order-2 lg:order-1">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-l-2 border-slate-900 pl-4 py-1">Infrastructure</h4>
                <div className="grid grid-cols-1 gap-2">
                  <div className="p-4 bg-white border border-slate-200 flex items-center gap-4 group hover:border-slate-900 transition-colors">
                    <Database className="w-5 h-5 text-slate-900" />
                    <div>
                      <p className="text-[10px] font-bold uppercase">Base de données</p>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Connecté: Région Ouest</p>
                    </div>
                  </div>
                  <div className="p-4 bg-white border border-slate-200 flex items-center gap-4 group hover:border-slate-900 transition-colors">
                    <Fingerprint className="w-5 h-5 text-slate-900" />
                    <div>
                      <p className="text-[10px] font-bold uppercase">Identification</p>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Auth: Multi-factor</p>
                    </div>
                  </div>
                  <div className="p-4 bg-white border border-slate-200 flex items-center gap-4 group hover:border-slate-900 transition-colors">
                    <Activity className="w-5 h-5 text-slate-900" />
                    <div>
                      <p className="text-[10px] font-bold uppercase">Performance</p>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Latence: 0.1s</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-900 text-white space-y-4 shadow-[8px_8px_0px_rgba(15,23,42,0.1)]">
                <ShieldAlert className="w-10 h-10 text-white mb-4" />
                <h3 className="text-xl font-black tracking-tight leading-none uppercase">Alerte Orange Money</h3>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-widest leading-loose">
                  Nouvelle vague de SMS frauduleux détectée en Côte d'Ivoire et au Sénégal. Soyez vigilants sur les transferts erronés.
                </p>
              </div>
            </div>

            {/* Right col: Main analysis loop */}
            <div className="lg:col-span-8 space-y-12 order-1 lg:order-2">
              <AnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
              
              <div id="analysis-result">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6 bg-red-100 border-2 border-red-600 text-red-600 text-[10px] font-bold uppercase tracking-widest text-center"
                    >
                      {error}
                    </motion.div>
                  )}

                  {result && <AnalysisResult result={result} />}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


