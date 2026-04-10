export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  tags: string[];
  language: 'en' | 'ta' | 'mixed';
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface Decision {
  id: string;
  noteId: string;
  title: string;
  pros: string[];
  cons: string[];
  riskLevel: 'low' | 'medium' | 'high';
  actionSuggestions: string[];
  confidence: number;
  createdAt: string;
}

export interface Analytics {
  noteId: string;
  wordCount: number;
  readingTime: number;
  sentiment: string;
  keywords: string[];
  lastAccessed: string;
}

export interface AIResponse {
  type: 'grammar' | 'rewrite' | 'summary' | 'decision';
  content: string;
  language: string;
  metadata?: any;
}
