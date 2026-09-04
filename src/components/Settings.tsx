import { DollarSign } from 'lucide-react';

export function Settings() {
  return (
    <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-xl">
      <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
        <DollarSign className="w-5 h-5 text-emerald-400" />
        System Settings
      </h2>
      <p className="text-sm text-slate-400 mb-8 max-w-lg leading-relaxed">
        Configure your regional preferences, default currency for forecasting, and AI engine parameters.
      </p>
      
      <div className="space-y-6 max-w-xl">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Base Currency</label>
          <select className="bg-slate-950 border border-slate-800 text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-colors shadow-inner">
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Intelligence Level</label>
          <select className="bg-slate-950 border border-slate-800 text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-colors shadow-inner">
            <option value="high">High Velocity (Deep Analysis)</option>
            <option value="standard">Standard (Balanced)</option>
            <option value="fast">Fast (Synthesized)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
