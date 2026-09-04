import { useState, useMemo } from 'react';
import { Filter, Users, Building, Target, ChevronRight } from 'lucide-react';
import { Lead } from '../types';

const INITIAL_LEADS: Lead[] = [
  { id: '1', name: 'Alice Smith', company: 'Acme Corp', industry: 'SaaS', size: 'Mid-Market', intentScore: 85, revenueStage: 'Consideration', calculatedScore: 0 },
  { id: '2', name: 'Bob Jones', company: 'Globex', industry: 'Manufacturing', size: 'Enterprise', intentScore: 92, revenueStage: 'Decision', calculatedScore: 0 },
  { id: '3', name: 'Charlie Day', company: 'Initech', industry: 'Software', size: 'SMB', intentScore: 45, revenueStage: 'Awareness', calculatedScore: 0 },
];

export function LeadEngine() {
  const [industryFilter, setIndustryFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');

  const leads = useMemo(() => {
    return INITIAL_LEADS.map(lead => {
      let score = lead.intentScore || 0;
      if (lead.size === 'Enterprise') score += 10;
      if (lead.revenueStage === 'Decision') score += 20;
      return { ...lead, calculatedScore: Math.min(100, score) };
    }).filter(lead => {
      if (industryFilter !== 'All' && lead.industry !== industryFilter) return false;
      if (sizeFilter !== 'All' && lead.size !== sizeFilter) return false;
      return true;
    }).sort((a, b) => (b.calculatedScore || 0) - (a.calculatedScore || 0));
  }, [industryFilter, sizeFilter]);

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
         <h2 className="text-xl font-bold text-white flex items-center gap-2">
           <Users className="w-5 h-5 text-indigo-400" />
           Lead Prospecting
         </h2>
      </div>
      
      <div className="flex gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-2 text-sm">
           <Filter className="w-4 h-4 text-slate-400" />
           <span className="text-slate-300 font-medium">Filters:</span>
        </div>
        <select 
          className="bg-slate-950 border border-slate-700 text-sm text-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500 transition-colors"
          value={industryFilter}
          onChange={e => setIndustryFilter(e.target.value)}
        >
          <option value="All">All Industries</option>
          <option value="SaaS">SaaS</option>
          <option value="Manufacturing">Manufacturing</option>
          <option value="Software">Software</option>
        </select>
        <select 
          className="bg-slate-950 border border-slate-700 text-sm text-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500 transition-colors"
          value={sizeFilter}
          onChange={e => setSizeFilter(e.target.value)}
        >
          <option value="All">All Sizes</option>
          <option value="SMB">SMB</option>
          <option value="Mid-Market">Mid-Market</option>
          <option value="Enterprise">Enterprise</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leads.map(lead => (
          <div key={lead.id} className="p-5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl transition-all shadow-lg group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[50px] group-hover:bg-indigo-500/10 transition-colors pointer-events-none" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <h3 className="text-lg font-bold text-white">{lead.company}</h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 font-medium">
                  <Building className="w-3.5 h-3.5 text-cyan-400" /> {lead.industry} • {lead.size}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-indigo-500/30 flex flex-col items-center justify-center bg-indigo-500/10 shadow-inner">
                <span className="text-lg font-black text-indigo-400 leading-none">{lead.calculatedScore}</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm border-t border-slate-800 pt-4 mt-4 relative z-10">
               <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                 <Target className="w-4 h-4 text-emerald-400" />
                 {lead.revenueStage}
               </span>
               <button className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-xs font-bold uppercase tracking-wider transition-colors">
                 Enrich <ChevronRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        ))}
        {leads.length === 0 && (
          <div className="col-span-full p-8 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
            No leads match the selected criteria.
          </div>
        )}
      </div>
    </div>
  );
}
