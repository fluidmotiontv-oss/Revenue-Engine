import { useState } from 'react';
import { FileText, ShieldCheck, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { DealAnalysis } from '../types';

export function DealAnalyzer() {
  const [notes, setNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<DealAnalysis | null>(null);

  const analyzeDeal = () => {
    const text = notes || '';
    if (!text.trim()) return;
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const lowerNotes = text.toLowerCase();
      let riskLevel: 'Low' | 'Medium' | 'High' = 'Medium';
      let missing: string[] = ['Economic Buyer', 'Champion', 'Timeline'];
      
      if (lowerNotes.includes('budget approved') || lowerNotes.includes('signed')) {
        riskLevel = 'Low';
        missing = [];
      } else if (lowerNotes.includes('competitor') || lowerNotes.includes('frozen') || lowerNotes.includes('delayed')) {
        riskLevel = 'High';
      }

      if (lowerNotes.includes('ceo') || lowerNotes.includes('cfo')) {
        missing = missing.filter(m => m !== 'Economic Buyer');
      }
      if (lowerNotes.includes('vp') || lowerNotes.includes('director')) {
        missing = missing.filter(m => m !== 'Champion');
      }
      if (lowerNotes.includes('q3') || lowerNotes.includes('q4') || lowerNotes.includes('next month')) {
        missing = missing.filter(m => m !== 'Timeline');
      }

      setAnalysis({
        riskLevel,
        missingStakeholders: missing.length ? missing : ['None detected'],
        nextActions: [
          'Schedule technical deep dive with engineering lead',
          'Send personalized ROI business case to CFO',
          'Identify firm implementation timeline'
        ]
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          MEDDPICC Analyzer
        </h2>
        <p className="text-sm text-slate-400">Paste call transcripts, emails, or CRM notes below to evaluate deal health.</p>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="e.g., Met with John (VP Eng) today. They like the product but the CFO is blocking budget until Q3..."
          className="flex-grow min-h-[300px] bg-slate-900 border border-slate-800 rounded-2xl p-5 text-sm text-slate-200 outline-none focus:border-emerald-500/50 resize-none transition-colors shadow-inner"
        />
        <button
          onClick={analyzeDeal}
          disabled={isAnalyzing || !notes?.trim()}
          className="py-3.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:bg-emerald-500/20 disabled:text-emerald-500 shadow-lg"
        >
          {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
          {isAnalyzing ? 'Analyzing Pipeline...' : 'Analyze Deal Health'}
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col h-full relative overflow-hidden shadow-xl">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

        <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-4 mb-6">
          Diagnostic Report
        </h3>

        {!analysis && !isAnalyzing && (
           <div className="flex-grow flex flex-col items-center justify-center text-center opacity-50">
             <FileText className="w-16 h-16 text-slate-600 mb-4" />
             <p className="text-slate-400 text-sm font-medium">Awaiting deal context to run intelligence...</p>
           </div>
        )}

        {isAnalyzing && (
           <div className="flex-grow flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 border-2 border-slate-800 border-t-emerald-500 rounded-full animate-spin mb-6" />
             <p className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 animate-pulse">Running MEDDPICC Extraction...</p>
           </div>
        )}

        {analysis && !isAnalyzing && (
          <div className="flex flex-col space-y-8 relative z-10">
            <div>
               <p className="text-[10px] text-slate-500 mb-3 uppercase tracking-widest font-bold">Risk Level</p>
               <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-bold text-sm uppercase tracking-wide ${
                 analysis.riskLevel === 'Low' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                 analysis.riskLevel === 'High' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
                 'bg-amber-500/10 border-amber-500/30 text-amber-400'
               }`}>
                 {analysis.riskLevel === 'Low' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                 {analysis.riskLevel} Risk
               </div>
            </div>

            <div>
               <p className="text-[10px] text-slate-500 mb-3 uppercase tracking-widest font-bold">Missing Stakeholders</p>
               <div className="flex flex-wrap gap-2">
                 {(analysis.missingStakeholders || []).map((s, i) => (
                   <span key={i} className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 shadow-sm">
                     {s}
                   </span>
                 ))}
               </div>
            </div>

            <div>
               <p className="text-[10px] text-slate-500 mb-3 uppercase tracking-widest font-bold">Recommended Next Actions</p>
               <ul className="space-y-3">
                 {(analysis.nextActions || []).map((action, i) => (
                   <li key={i} className="flex items-start gap-3 text-sm text-slate-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 shadow-sm">
                     <span className="text-emerald-400 font-bold mt-0.5"><CheckCircle className="w-4 h-4" /></span> {action}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
