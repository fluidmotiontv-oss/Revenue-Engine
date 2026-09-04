export interface Lead {
  id: string;
  name: string;
  company: string;
  industry: string;
  size: 'SMB' | 'Mid-Market' | 'Enterprise';
  intentScore: number;
  revenueStage: 'Awareness' | 'Consideration' | 'Decision';
  calculatedScore: number;
}

export interface DealAnalysis {
  riskLevel: 'Low' | 'Medium' | 'High';
  missingStakeholders: string[];
  nextActions: string[];
}

export interface ForecastMetrics {
  winRate: number;
  cycleLength: number;
  avgDealSize: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}
