import axios from 'axios';
import API_BASE_URL, { getAuthHeaders } from './config';
import type { Producto } from '../types';

export const productosApi = {
  getAll: async (): Promise<Producto[]> => {
    const response = await axios.get<Producto[]>(
      `${API_BASE_URL}/productos`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getById: async (id: number): Promise<Producto> => {
    const response = await axios.get<Producto>(
      `${API_BASE_URL}/productos/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  search: async (nombre?: string, precioMax?: number): Promise<Producto[]> => {
    const params = new URLSearchParams();
    if (nombre) params.append('nombre', nombre);
    if (precioMax) params.append('precioMax', precioMax.toString());
    
    const response = await axios.get<Producto[]>(
      `${API_BASE_URL}/productos/buscar?${params.toString()}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  create: async (producto: Partial<Producto>): Promise<Producto> => {
    const response = await axios.post<Producto>(
      `${API_BASE_URL}/productos`,
      producto,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  update: async (id: number, producto: Partial<Producto>): Promise<Producto> => {
    const response = await axios.put<Producto>(
      `${API_BASE_URL}/productos/${id}`,
      producto,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/productos/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};


