import { useState, useEffect } from 'react';
import { menusApi } from '../api/menus';
import Card from '../components/Card';
import Loading from '../components/Loading';
import type { Menu } from '../types';

const DIAS_SEMANA = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];
const TIPOS_MENU = {
  ECONOMICO: 'Económico',
  ESTUDIANTIL: 'Estudiantil',
  EJECUTIVO: 'Ejecutivo',
  SALUDABLE: 'Saludable',
};

export default function Menus() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string>('');

  useEffect(() => {
    loadMenus();
  }, []);

  const loadMenus = async () => {
    try {
      setLoading(true);
      const data = await menusApi.getAll();
      setMenus(data);
    } catch (error) {
      console.error('Error loading menus:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMenuByDay = async (dia: string) => {
    try {
      setLoading(true);
      const menu = await menusApi.getByDay(dia);
      setMenus([menu]);
    } catch (error) {
      console.error('Error loading menu by day:', error);
      setMenus([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDayChange = (dia: string) => {
    setSelectedDay(dia);
    if (dia) {
      loadMenuByDay(dia);
    } else {
      loadMenus();
    }
  };

  if (loading && menus.length === 0) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Menús</h1>

      {/* Filter by Day */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Filtrar por día:
        </label>
        <select
          value={selectedDay}
          onChange={(e) => handleDayChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Todos los días</option>
          {DIAS_SEMANA.map((dia) => (
            <option key={dia} value={dia}>
              {dia.charAt(0) + dia.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      {menus.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No se encontraron menús</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menus.map((menu) => (
            <Card key={menu.id} className="hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">
                  {TIPOS_MENU[menu.tipo] || menu.tipo}
                </h3>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                  {menu.dia.charAt(0) + menu.dia.slice(1).toLowerCase()}
                </span>
              </div>
              
              <div className="mb-4">
                <p className="text-2xl font-bold text-orange-600">
                  S/ {menu.precio.toFixed(2)}
                </p>
              </div>

              {menu.productoIds && menu.productoIds.length > 0 && (
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500">
                    {menu.productoIds.length} producto(s) incluido(s)
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


