export interface AnalysisHistoryItem {
  id: string;
  textSnippet: string;
  fullText: string;
  result: string;
  createdAt: number;
  wordCount: number;
  timestamp: number;
  input: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  loginTime: string;
  phone?: string;
  address?: string;
  status?: string;
  password?: string;
  photo?: string;
  role?: string; // Added role property for user type
}
