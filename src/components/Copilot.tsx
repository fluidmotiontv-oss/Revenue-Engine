import { useState, useEffect, useRef } from 'react';
import { Bot, Mic, MicOff, Send, Download, X } from 'lucide-react';
import { ChatMessage } from '../types';
import { loadData, saveData } from '../utils/storage';
import Markdown from 'react-markdown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function Copilot({ isOpen, onClose }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadData('d9_copilot_chat', []));
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveData('d9_copilot_chat', messages);
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const text = input || '';
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text, timestamp: Date.now() };
    setMessages(prev => [...(prev || []), userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiText = `I've analyzed your pipeline based on "${userMsg.text}". \n\nWe have **3 deals at high risk**. I recommend reviewing the MEDDPICC scorecard for the Acme Corp opportunity to identify missing stakeholders.`;
      const aiMsg: ChatMessage = { id: (Date.now()+1).toString(), role: 'assistant', text: aiText, timestamp: Date.now() };
      setMessages(prev => [...(prev || []), aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const toggleVoice = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      setTimeout(() => {
        setInput(prev => (prev || '') + ' Which deals in my pipeline are at high risk of slipping this quarter?');
        setIsListening(false);
      }, 2000);
    }
  };

  const downloadReport = (type: 'json' | 'txt') => {
    const safeMsgs = messages || [];
    const dataStr = type === 'json' 
      ? JSON.stringify(safeMsgs, null, 2)
      : safeMsgs.map(m => `[${(m.role || 'unknown').toUpperCase()}]: ${m.text || ''}`).join('\n\n');
    
    const dataUri = `data:text/${type === 'json' ? 'json' : 'plain'};charset=utf-8,` + encodeURIComponent(dataStr);
    const exportFileDefaultName = `revenue-report.${type}`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className={`fixed inset-y-0 right-0 w-full sm:w-[450px] bg-slate-950/95 backdrop-blur-3xl border-l border-slate-800 shadow-2xl flex flex-col z-50 transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 shadow-inner">
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h2 className="font-bold text-white tracking-tight leading-tight">Revenue Copilot</h2>
            <p className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold">Online & Ready</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth">
        {(!messages || messages.length === 0) && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
             <Bot className="w-16 h-16 text-slate-600" />
             <p className="text-sm text-slate-400 max-w-[200px] leading-relaxed font-medium">Ask me to analyze your pipeline, draft outreach emails, or forecast revenue.</p>
          </div>
        )}
        {(messages || []).map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 text-sm shadow-sm ${
              msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700/50'
            }`}>
              <div className="prose prose-sm prose-invert prose-p:leading-relaxed prose-a:text-indigo-300 max-w-none">
                <Markdown>{msg.text || ''}</Markdown>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="bg-slate-800 border border-slate-700/50 rounded-2xl rounded-bl-none p-5 flex gap-1.5 items-center shadow-sm">
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.15s'}} />
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}} />
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-5 bg-slate-900/80 backdrop-blur-md border-t border-slate-800 flex flex-col gap-4">
         <div className="flex gap-3">
            <button onClick={() => downloadReport('json')} className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-[10px] uppercase tracking-widest font-bold rounded-lg border border-slate-800 transition-all shadow-sm">
              <Download className="w-3.5 h-3.5" /> JSON Report
            </button>
            <button onClick={() => downloadReport('txt')} className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-[10px] uppercase tracking-widest font-bold rounded-lg border border-slate-800 transition-all shadow-sm">
              <Download className="w-3.5 h-3.5" /> TXT Summary
            </button>
         </div>
         <div className="relative flex items-center shadow-inner rounded-xl bg-slate-950 border border-slate-800 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask Copilot..."
              className="w-full bg-transparent pl-4 pr-24 py-4 text-sm text-white focus:outline-none placeholder:text-slate-600"
            />
            <div className="absolute right-2 flex items-center gap-1">
              <button 
                onClick={toggleVoice}
                className={`p-2 rounded-lg transition-all ${isListening ? 'bg-rose-500/20 text-rose-400' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
              >
                {isListening ? (
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <Mic className="relative inline-flex rounded-full h-4 w-4" />
                  </span>
                ) : <MicOff className="w-4 h-4" />}
              </button>
              <button 
                onClick={handleSend}
                disabled={!input?.trim()}
                className="p-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white rounded-lg transition-colors shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
         </div>
      </div>
    </div>
  );
}
