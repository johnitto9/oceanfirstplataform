// services/apiService.ts
import { ValidationReport, OperationDetail } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Auth
export const login = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
};

export const logout = async () => {
  const res = await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
  return res.json();
};

export const getMe = async () => {
  const res = await fetch(`${API_URL}/auth/me`, {
    credentials: 'include',
  });
  if (!res.ok) return null;
  return res.json();
};

// Sessions
export const saveSession = async (report: ValidationReport, files: {
  vouchers: File[];
  bankStatements: File[];
  debtReport: File;
}): Promise<{ sessionCode: string; sessionId: string }> => {
  const formData = new FormData();
  formData.append('report', JSON.stringify(report));
  
  files.vouchers.forEach(f => formData.append('vouchers', f));
  files.bankStatements.forEach(f => formData.append('bankStatements', f));
  formData.append('debtReport', files.debtReport);
  
  const res = await fetch(`${API_URL}/sessions`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  
  if (!res.ok) throw new Error('Failed to save session');
  return res.json();
};

export const getAllSessions = async () => {
  const res = await fetch(`${API_URL}/sessions`, {
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Failed to fetch sessions');
  return res.json();
};

export const getSessionByCode = async (code: string) => {
  const res = await fetch(`${API_URL}/sessions/${code}`, {
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Session not found');
  return res.json();
};

// Operations
export const searchOperations = async (query: string): Promise<OperationDetail[]> => {
  const res = await fetch(`${API_URL}/operations/search?q=${encodeURIComponent(query)}`, {
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Search failed');
  return res.json();
};

// Files
export const getFileUrl = (fileId: string) => {
  return `${API_URL}/files/${fileId}`;
};
