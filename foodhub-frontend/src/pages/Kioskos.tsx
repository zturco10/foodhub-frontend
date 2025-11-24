import { useState, useEffect } from 'react';
import { kioskosApi } from '../api/kioskos';
import Card from '../components/Card';
import Loading from '../components/Loading';
import { FiMapPin, FiClock, FiInfo } from 'react-icons/fi';
import type { Kiosko } from '../types';

export default function Kioskos() {
  const [kioskos, setKioskos] = useState<Kiosko[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadKioskos();
  }, []);

  const loadKioskos = async () => {
    try {
      setLoading(true);
      const data = await kioskosApi.getAll();
      setKioskos(data);
    } catch (error) {
      console.error('Error loading kioskos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Kioskos</h1>

      {kioskos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No se encontraron kioskos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kioskos.map((kiosko) => (
            <Card key={kiosko.id} className="hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-gray-800 mb-3">{kiosko.nombre}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-start space-x-2">
                  <FiMapPin className="text-orange-600 mt-1" />
                  <span className="text-gray-600">{kiosko.ubicacion}</span>
                </div>
                
                <div className="flex items-start space-x-2">
                  <FiClock className="text-orange-600 mt-1" />
                  <span className="text-gray-600">{kiosko.horario}</span>
                </div>
                
                {kiosko.descripcion && (
                  <div className="flex items-start space-x-2">
                    <FiInfo className="text-orange-600 mt-1" />
                    <span className="text-gray-600">{kiosko.descripcion}</span>
                  </div>
                )}
              </div>

              {kiosko.productoIds && kiosko.productoIds.length > 0 && (
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500">
                    {kiosko.productoIds.length} producto(s) disponible(s)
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


