import axios from 'axios';
import API_BASE_URL, { getAuthHeaders } from './config';
import type { Categoria } from '../types';

export const categoriasApi = {
  getAll: async (): Promise<Categoria[]> => {
    const response = await axios.get<Categoria[]>(
      `${API_BASE_URL}/categorias`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getById: async (id: number): Promise<Categoria> => {
    const response = await axios.get<Categoria>(
      `${API_BASE_URL}/categorias/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  create: async (categoria: Partial<Categoria>): Promise<Categoria> => {
    const response = await axios.post<Categoria>(
      `${API_BASE_URL}/categorias`,
      categoria,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  update: async (id: number, categoria: Partial<Categoria>): Promise<Categoria> => {
    const response = await axios.put<Categoria>(
      `${API_BASE_URL}/categorias/${id}`,
      categoria,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/categorias/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};


