import { useState } from 'react';
import { Header } from './components/Header';
import { LeadEngine } from './components/LeadEngine';
import { DealAnalyzer } from './components/DealAnalyzer';
import { ForecastView } from './components/ForecastView';
import { Settings } from './components/Settings';
import { Copilot } from './components/Copilot';

export default function App() {
  const [activeTab, setActiveTab] = useState<'leads' | 'deals' | 'forecast' | 'settings'>('leads');
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white font-sans selection:bg-indigo-500/30 selection:text-white relative overflow-hidden">
      <Header onToggleCopilot={() => setIsCopilotOpen(!isCopilotOpen)} />
      
      <main className="max-w-7xl mx-auto w-full flex-grow flex flex-col px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="flex items-center gap-2 mb-8 border-b border-slate-800 pb-4 overflow-x-auto no-scrollbar scroll-smooth">
          {(['leads', 'deals', 'forecast', 'settings'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900 border border-transparent'
              }`}
            >
              {tab === 'leads' && 'Lead Engine'}
              {tab === 'deals' && 'Deal Analyzer'}
              {tab === 'forecast' && 'Forecast Simulator'}
              {tab === 'settings' && 'Settings'}
            </button>
          ))}
        </div>

        <div className="flex-grow">
          {activeTab === 'leads' && <LeadEngine />}
          {activeTab === 'deals' && <DealAnalyzer />}
          {activeTab === 'forecast' && <ForecastView />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>

      {/* Global Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[150px] pointer-events-none rounded-full" />

      <Copilot isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} />
    </div>
  );
}
