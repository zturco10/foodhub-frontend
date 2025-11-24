import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { authApi } from '../api/auth';
import { getAuthToken } from '../api/config';
import type { AuthRequest, UsuarioRegisterDTO } from '../types';
import { jwtDecode } from 'jwt-decode';

interface AuthContextType {
  isAuthenticated: boolean;
  user: { correo: string; rol?: string } | null;
  login: (credentials: AuthRequest) => Promise<void>;
  register: (userData: UsuarioRegisterDTO) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ correo: string; rol?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        // El JWT solo contiene el correo como subject, el rol se obtiene del backend
        setUser({ correo: decoded.sub || decoded.correo });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error decoding token:', error);
        authApi.logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials: AuthRequest) => {
    const response = await authApi.login(credentials);
    if (response.token) {
      try {
        const decoded: any = jwtDecode(response.token);
        setUser({ correo: decoded.sub || decoded.correo });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  };

  const register = async (userData: UsuarioRegisterDTO) => {
    const response = await authApi.register(userData);
    if (response.token) {
      try {
        const decoded: any = jwtDecode(response.token);
        setUser({ correo: decoded.sub || decoded.correo, rol: userData.rol });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    }
  };

  const logout = () => {
    authApi.logout();
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

