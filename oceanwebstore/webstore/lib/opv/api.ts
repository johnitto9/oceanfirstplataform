// API service para conectar con backend OPV
const OPV_BACKEND_URL = process.env.NEXT_PUBLIC_OPV_BACKEND_URL || 'http://localhost:4000';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  email: string;
  id?: string;
}

export interface AuthResponse {
  message: string;
  user?: User;
}

export interface Session {
  sessionId: string;
  createdAt: string;
  report: {
    resumen_ejecutivo: any;
    detalle_operaciones: any[];
  };
}

class OPVApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = OPV_BACKEND_URL;
  }

  // Autenticación
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error en login');
    }

    return response.json();
  }

  async logout(): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error en logout');
    }
  }

  async getMe(): Promise<{ user: User }> {
    const response = await fetch(`${this.baseUrl}/api/auth/me`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('No autenticado');
    }

    return response.json();
  }

  // Sesiones
  async getSessions(): Promise<Session[]> {
    const response = await fetch(`${this.baseUrl}/api/sessions`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error obteniendo sesiones');
    }

    return response.json();
  }

  async getSession(code: string): Promise<Session> {
    const response = await fetch(`${this.baseUrl}/api/sessions/${code}`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error obteniendo sesión');
    }

    return response.json();
  }

  async createSession(formData: FormData): Promise<{ message: string; sessionCode: string; sessionId: string }> {
    const response = await fetch(`${this.baseUrl}/api/sessions`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Error creando sesión');
    }

    return response.json();
  }

  async deleteSession(sessionId: string): Promise<{ message: string }> {
    const response = await fetch(`${this.baseUrl}/api/sessions/${sessionId}`, {
      method: 'DELETE',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error eliminando sesión');
    }

    return response.json();
  }

  // Búsqueda
  async searchOperations(query: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/api/operations/search?q=${encodeURIComponent(query)}`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error en búsqueda');
    }

    return response.json();
  }

  // Archivos
  getFileUrl(fileId: string): string {
    return `${this.baseUrl}/api/files/${fileId}`;
  }

  // Debug
  async getDbStatus(): Promise<{ sessions: number; operations: number; files: number }> {
    const response = await fetch(`${this.baseUrl}/api/debug/db-status`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error obteniendo estado de DB');
    }

    return response.json();
  }
}

export const opvApi = new OPVApiService();
