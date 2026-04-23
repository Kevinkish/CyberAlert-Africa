/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 border-slate-900 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl font-extrabold tracking-tighter text-slate-900">AFRIGUARD AI</h1>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Security Division</span>
            </div>
            <p className="text-sm font-semibold text-slate-500 max-w-sm leading-relaxed uppercase tracking-wide">
              Protocole de protection citoyenne contre la cybercriminalité régionale. 
              Surveillance algorithmique des communications et documents.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold mb-6 uppercase tracking-[0.2em] text-slate-400">Index</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-slate-900">
              <li><a href="#" className="hover:underline underline-offset-4">Confidentialité</a></li>
              <li><a href="#" className="hover:underline underline-offset-4">Conditions</a></li>
              <li><a href="#" className="hover:underline underline-offset-4">Rapports</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-6 uppercase tracking-[0.2em] text-slate-400">Contact</h4>
            <ul className="space-y-4 text-[10px] font-bold tracking-widest text-slate-900">
              <li>EML: kevinkish117@gmail.com</li>
              <li>TEL: +243991617472</li>
              <li>LOC: Bukavu / DRC</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
          <p>© 2026 AFRIGUARD AI. ALL RIGHTS RESERVED.</p>
          <p>ENGINE: GEMINI-3-FLASH-PREVIEW</p>
        </div>
      </div>
    </footer>
  );
}

