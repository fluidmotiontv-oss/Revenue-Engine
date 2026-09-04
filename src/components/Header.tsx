import { Zap, Sparkles, Bot } from 'lucide-react';

interface Props {
  onToggleCopilot: () => void;
}

export function Header({ onToggleCopilot }: Props) {
  const handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-8 bg-slate-950/80 backdrop-blur-md text-white border-b border-slate-800 shadow-lg shrink-0 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight hidden sm:block">
            REVENUE ENGINE<span className="text-cyan-400 font-normal underline decoration-2 underline-offset-4 ml-1 italic">AI</span>
          </h1>
          <h1 className="text-xl font-bold tracking-tight sm:hidden">
            RE<span className="text-cyan-400 font-normal underline decoration-2 ml-1 italic">AI</span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={handleReset} className="text-[10px] uppercase tracking-wider text-slate-500 hover:text-rose-400 font-bold transition-colors">
            Reset Data
          </button>
          <button onClick={onToggleCopilot} className="flex items-center gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors">
            <Bot className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Copilot</span>
            <Sparkles className="w-3 h-3 text-cyan-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
