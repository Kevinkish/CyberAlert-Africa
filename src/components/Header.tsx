/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Header() {
  return (
    <header className="border-b-2 border-slate-900 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl font-extrabold tracking-tighter text-slate-900">AFRIGUARD AI</h1>
            <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Expertise Cybersécurité en Afrique Subsaharienne</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:block px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest">
              Statut: Sécurisé
            </div>
            <button className="px-4 py-2 border-2 border-slate-900 bg-white text-slate-900 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">
              Scanner nouveau
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

