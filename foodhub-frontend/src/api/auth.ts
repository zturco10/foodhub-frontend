import axios from 'axios';
import API_BASE_URL, { setAuthToken, removeAuthToken } from './config';
import type { AuthRequest, AuthResponse, UsuarioRegisterDTO } from '../types';

export const authApi = {
  login: async (credentials: AuthRequest): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse | string>(
      `${API_BASE_URL}/auth/login`,
      credentials
    );
    // El backend devuelve el token directamente como string
    const token = typeof response.data === 'string' ? response.data : response.data.token;
    setAuthToken(token);
    return { token };
  },

  register: async (userData: UsuarioRegisterDTO): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse | string>(
      `${API_BASE_URL}/auth/register`,
      userData
    );
    // El backend devuelve el token directamente como string
    const token = typeof response.data === 'string' ? response.data : response.data.token;
    setAuthToken(token);
    return { token };
  },

  logout: (): void => {
    removeAuthToken();
  },
};

