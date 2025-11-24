import { useState, useEffect } from 'react';
import { resenasApi } from '../api/resenas';
import { productosApi } from '../api/productos';
import Card from '../components/Card';
import Loading from '../components/Loading';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { FiStar, FiPlus } from 'react-icons/fi';
import type { Resena, Producto } from '../types';
import ResenaForm from '../components/ResenaForm';

export default function Resenas() {
  const { isAuthenticated } = useAuth();
  const [resenas, setResenas] = useState<Resena[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProducto, setSelectedProducto] = useState<number | ''>('');
  const [showForm, setShowForm] = useState(false);
  const [editingResena, setEditingResena] = useState<Resena | null>(null);

  useEffect(() => {
    loadResenas();
    loadProductos();
  }, []);

  const loadResenas = async () => {
    try {
      setLoading(true);
      const data = await resenasApi.getAll();
      setResenas(data);
    } catch (error) {
      console.error('Error loading resenas:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProductos = async () => {
    try {
      const data = await productosApi.getAll();
      setProductos(data);
    } catch (error) {
      console.error('Error loading productos:', error);
    }
  };

  const handleProductoFilter = async (productoId: number | '') => {
    setSelectedProducto(productoId);
    try {
      setLoading(true);
      if (productoId) {
        const data = await resenasApi.getByProducto(productoId);
        setResenas(data);
      } else {
        await loadResenas();
      }
    } catch (error) {
      console.error('Error filtering resenas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (resena: Resena) => {
    setEditingResena(resena);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingResena(null);
    loadResenas();
  };

  const renderStars = (calificacion: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={i < calificacion ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  if (loading && resenas.length === 0) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Reseñas</h1>
        {isAuthenticated && (
          <Button onClick={() => setShowForm(true)}>
            <FiPlus className="inline mr-2" />
            Nueva Reseña
          </Button>
        )}
      </div>

      {/* Filter by Producto */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Filtrar por producto:
        </label>
        <select
          value={selectedProducto}
          onChange={(e) => handleProductoFilter(e.target.value ? Number(e.target.value) : '')}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          <option value="">Todos los productos</option>
          {productos.map((producto) => (
            <option key={producto.id} value={producto.id}>
              {producto.nombre}
            </option>
          ))}
        </select>
      </div>

      {resenas.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No se encontraron reseñas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {resenas.map((resena) => (
            <Card key={resena.id} className="hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {renderStars(resena.calificacion)}
                    <span className="text-gray-600 text-sm">
                      {resena.calificacion}/5
                    </span>
                  </div>
                  <p className="text-gray-800 mb-2">{resena.comentario}</p>
                  <p className="text-sm text-gray-500">
                    Producto ID: {resena.productoId}
                    {resena.fechaCreacion && ` • ${new Date(resena.fechaCreacion).toLocaleDateString()}`}
                  </p>
                </div>
                {isAuthenticated && (
                  <Button
                    variant="secondary"
                    onClick={() => handleEdit(resena)}
                    className="ml-4"
                  >
                    Editar
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Resena Form Modal */}
      {showForm && (
        <ResenaForm
          resena={editingResena}
          productos={productos}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
}

