import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-white">
          <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-xl border border-rose-500/30 rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mb-6">
              <AlertTriangle className="w-8 h-8 text-rose-500" />
            </div>
            <h1 className="text-xl font-bold mb-2">Engine Diagnostics & Recovery</h1>
            <p className="text-sm text-slate-400 mb-8 leading-relaxed">
              A critical runtime exception occurred in the Revenue Intelligence Engine. 
              {this.state.error?.message && <span className="block mt-4 font-mono text-xs text-rose-400 p-3 bg-rose-500/10 rounded-xl border border-rose-500/20">{this.state.error.message}</span>}
            </p>
            <button 
              onClick={this.handleReset}
              className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white py-3.5 px-4 rounded-xl font-bold uppercase tracking-wider transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
            >
              <RefreshCcw className="w-4 h-4" />
              Reset State & Reboot Engine
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
