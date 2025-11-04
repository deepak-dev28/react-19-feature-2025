export interface AnalysisHistoryItem {
  id: string;
  textSnippet: string;
  fullText: string;
  result: string;
  createdAt: number;
  wordCount: number;
  timestamp: number;
  input: string;
  model: string;
}

export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  isAdmin: boolean;
  loginTime: string;
  logoutTime?: string;
  phone?: string;
  address?: string;
  status?: "Active" | "Inactive";
  password?: string;
  photo?: string;
  role?: string; // Added role property for user type
  joinDate?: string;
}
