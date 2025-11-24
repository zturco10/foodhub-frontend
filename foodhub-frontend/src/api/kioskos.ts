import axios from 'axios';
import API_BASE_URL, { getAuthHeaders } from './config';
import type { Kiosko } from '../types';

export const kioskosApi = {
  getAll: async (): Promise<Kiosko[]> => {
    const response = await axios.get<Kiosko[]>(
      `${API_BASE_URL}/kioskos`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getById: async (id: number): Promise<Kiosko> => {
    const response = await axios.get<Kiosko>(
      `${API_BASE_URL}/kioskos/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  create: async (kiosko: Partial<Kiosko>): Promise<Kiosko> => {
    const response = await axios.post<Kiosko>(
      `${API_BASE_URL}/kioskos`,
      kiosko,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  update: async (id: number, kiosko: Partial<Kiosko>): Promise<Kiosko> => {
    const response = await axios.put<Kiosko>(
      `${API_BASE_URL}/kioskos/${id}`,
      kiosko,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/kioskos/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};


