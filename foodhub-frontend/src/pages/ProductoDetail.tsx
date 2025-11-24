import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productosApi } from '../api/productos';
import { resenasApi } from '../api/resenas';
import Card from '../components/Card';
import Loading from '../components/Loading';
import { FiArrowLeft, FiStar } from 'react-icons/fi';
import type { Producto, Resena } from '../types';

export default function ProductoDetail() {
  const { id } = useParams<{ id: string }>();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadProducto();
      loadResenas();
    }
  }, [id]);

  const loadProducto = async () => {
    try {
      setLoading(true);
      const data = await productosApi.getById(Number(id));
      setProducto(data);
    } catch (error) {
      console.error('Error loading producto:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadResenas = async () => {
    try {
      const data = await resenasApi.getByProducto(Number(id));
      setResenas(data);
    } catch (error) {
      console.error('Error loading resenas:', error);
    }
  };

  const renderStars = (calificacion: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={i < calificacion ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  const promedioCalificacion = resenas.length > 0
    ? resenas.reduce((sum, r) => sum + r.calificacion, 0) / resenas.length
    : 0;

  if (loading) {
    return <Loading />;
  }

  if (!producto) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">Producto no encontrado</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/productos"
        className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-6"
      >
        <FiArrowLeft className="mr-2" />
        Volver a productos
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{producto.nombre}</h1>
          <p className="text-2xl font-bold text-orange-600 mb-4">
            S/ {producto.precio.toFixed(2)}
          </p>
          <p className="text-gray-600 mb-6">{producto.descripcion}</p>
          
          {resenas.length > 0 && (
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center space-x-2 mb-2">
                {renderStars(Math.round(promedioCalificacion))}
                <span className="text-gray-600">
                  {promedioCalificacion.toFixed(1)} ({resenas.length} reseña{resenas.length !== 1 ? 's' : ''})
                </span>
              </div>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Reseñas</h2>
          {resenas.length === 0 ? (
            <p className="text-gray-600">No hay reseñas para este producto aún.</p>
          ) : (
            <div className="space-y-4">
              {resenas.map((resena) => (
                <div key={resena.id} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex items-center space-x-2 mb-2">
                    {renderStars(resena.calificacion)}
                    <span className="text-sm text-gray-500">
                      {resena.calificacion}/5
                    </span>
                  </div>
                  <p className="text-gray-800 mb-2">{resena.comentario}</p>
                  {resena.fechaCreacion && (
                    <p className="text-sm text-gray-500">
                      {new Date(resena.fechaCreacion).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}


