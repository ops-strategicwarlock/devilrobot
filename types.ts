
export interface OsintNode {
  id: string;
  name: string;
  description?: string;
  url?: string;
  children?: OsintNode[];
  category?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface InvestigationState {
  currentPath: string[];
  history: string[];
}
