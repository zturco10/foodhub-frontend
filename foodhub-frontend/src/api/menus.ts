import axios from 'axios';
import API_BASE_URL, { getAuthHeaders } from './config';
import type { Menu } from '../types';

export const menusApi = {
  getAll: async (): Promise<Menu[]> => {
    const response = await axios.get<Menu[]>(
      `${API_BASE_URL}/menus`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getById: async (id: number): Promise<Menu> => {
    const response = await axios.get<Menu>(
      `${API_BASE_URL}/menus/${id}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getByDay: async (dia: string): Promise<Menu> => {
    const response = await axios.get<Menu>(
      `${API_BASE_URL}/menus/dia/${dia}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  create: async (menu: Partial<Menu>): Promise<Menu> => {
    const response = await axios.post<Menu>(
      `${API_BASE_URL}/menus`,
      menu,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  update: async (id: number, menu: Partial<Menu>): Promise<Menu> => {
    const response = await axios.put<Menu>(
      `${API_BASE_URL}/menus/${id}`,
      menu,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/menus/${id}`, {
      headers: getAuthHeaders(),
    });
  },
};


