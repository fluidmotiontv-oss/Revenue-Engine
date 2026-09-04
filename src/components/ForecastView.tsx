import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import { loadData, saveData } from '../utils/storage';
import { ForecastMetrics } from '../types';

const DEFAULT_METRICS: ForecastMetrics = {
  winRate: 25,
  cycleLength: 45,
  avgDealSize: 15000,
};

export function ForecastView() {
  const [metrics, setMetrics] = useState<ForecastMetrics>(() => loadData('d9_forecast_metrics', DEFAULT_METRICS));
  
  useEffect(() => {
    saveData('d9_forecast_metrics', metrics);
  }, [metrics]);

  const activePipelineValue = 2500000; 
  const safeWinRate = metrics.winRate || 1;
  const safeCycle = metrics.cycleLength || 30;
  const projectedRevenue = (activePipelineValue * (safeWinRate / 100)) / (safeCycle / 30);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val || 0);

  return (
    <div className="flex flex-col space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
         <h2 className="text-xl font-bold text-white flex items-center gap-2">
           <TrendingUp className="w-5 h-5 text-cyan-400" />
           Forecast Simulator
         </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col gap-4 shadow-lg">
           <div className="flex justify-between items-center text-sm">
             <span className="text-slate-400 font-medium">Win Rate</span>
             <span className="font-mono font-bold text-cyan-400">{metrics.winRate}%</span>
           </div>
           <input 
             type="range" min="1" max="100" 
             value={metrics.winRate} 
             onChange={e => setMetrics({...metrics, winRate: parseInt(e.target.value) || 1})}
             className="w-full accent-cyan-500" 
           />
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col gap-4 shadow-lg">
           <div className="flex justify-between items-center text-sm">
             <span className="text-slate-400 font-medium">Sales Cycle</span>
             <span className="font-mono font-bold text-cyan-400">{metrics.cycleLength} Days</span>
           </div>
           <input 
             type="range" min="15" max="180" 
             value={metrics.cycleLength} 
             onChange={e => setMetrics({...metrics, cycleLength: parseInt(e.target.value) || 15})}
             className="w-full accent-cyan-500" 
           />
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col gap-4 shadow-lg">
           <div className="flex justify-between items-center text-sm">
             <span className="text-slate-400 font-medium">Avg Deal Size</span>
             <span className="font-mono font-bold text-cyan-400">{formatCurrency(metrics.avgDealSize)}</span>
           </div>
           <input 
             type="range" min="1000" max="100000" step="1000"
             value={metrics.avgDealSize} 
             onChange={e => setMetrics({...metrics, avgDealSize: parseInt(e.target.value) || 1000})}
             className="w-full accent-cyan-500" 
           />
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 lg:p-16 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-[200px] bg-cyan-500/20 blur-[100px] pointer-events-none" />
         
         <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-500 mb-6 flex items-center gap-2 relative z-10">
           <BarChart3 className="w-4 h-4" /> Projected Monthly Revenue
         </p>
         <h1 className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tighter mb-6 relative z-10">
           {formatCurrency(projectedRevenue)}
         </h1>
         <p className="text-slate-400 text-sm max-w-md relative z-10 leading-relaxed">
           Based on <span className="text-white font-mono font-bold">{formatCurrency(activePipelineValue)}</span> active pipeline scaled by dynamic deal velocity and closure metrics.
         </p>
      </div>
    </div>
  );
}
