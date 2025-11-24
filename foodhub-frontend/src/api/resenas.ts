import axios from 'axios';
import API_BASE_URL, { getAuthHeaders } from './config';
import type { Resena } from '../types';

export const resenasApi = {
  getAll: async (): Promise<Resena[]> => {
    const response = await axios.get<Resena[]>(
      `${API_BASE_URL}/resenas`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getById: async (id: number): Promise<Resena> => {
    const response = await axios.get<Resena>(
      `${API_BASE_URL}/resenas/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getByProducto: async (productoId: number): Promise<Resena[]> => {
    const response = await axios.get<Resena[]>(
      `${API_BASE_URL}/resenas/producto/${productoId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getByUsuario: async (usuarioId: number): Promise<Resena[]> => {
    const response = await axios.get<Resena[]>(
      `${API_BASE_URL}/resenas/usuario/${usuarioId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getByCalificacion: async (valor: number): Promise<Resena[]> => {
    const response = await axios.get<Resena[]>(
      `${API_BASE_URL}/resenas/calificacion/${valor}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  create: async (resena: Partial<Resena>): Promise<Resena> => {
    const response = await axios.post<Resena>(
      `${API_BASE_URL}/resenas`,
      resena,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  update: async (id: number, resena: Partial<Resena>): Promise<Resena> => {
    const response = await axios.put<Resena>(
      `${API_BASE_URL}/resenas/${id}`,
      resena,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/resenas/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};


