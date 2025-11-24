import { useState, useEffect } from 'react';
import { productosApi } from '../api/productos';
import { categoriasApi } from '../api/categorias';
import ProductoCard from '../components/ProductoCard';
import Button from '../components/Button';
import Loading from '../components/Loading';
import { useAuth } from '../context/AuthContext';
import { FiPlus, FiSearch } from 'react-icons/fi';
import type { Producto, Categoria } from '../types';
import ProductoForm from '../components/ProductoForm';

export default function Productos() {
  const { isAuthenticated } = useAuth();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [precioMax, setPrecioMax] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProducto, setEditingProducto] = useState<Producto | null>(null);

  useEffect(() => {
    loadProductos();
    loadCategorias();
  }, []);

  const loadProductos = async () => {
    try {
      setLoading(true);
      const data = await productosApi.getAll();
      setProductos(data);
    } catch (error) {
      console.error('Error loading productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategorias = async () => {
    try {
      const data = await categoriasApi.getAll();
      setCategorias(data);
    } catch (error) {
      console.error('Error loading categorias:', error);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const data = await productosApi.search(
        searchTerm || undefined,
        precioMax ? parseFloat(precioMax) : undefined
      );
      setProductos(data);
    } catch (error) {
      console.error('Error searching productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      await productosApi.delete(id);
      loadProductos();
    } catch (error) {
      console.error('Error deleting producto:', error);
      alert('Error al eliminar el producto');
    }
  };

  const handleEdit = (producto: Producto) => {
    setEditingProducto(producto);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProducto(null);
    loadProductos();
  };

  if (loading && productos.length === 0) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Productos</h1>
        {isAuthenticated && (
          <Button onClick={() => setShowForm(true)}>
            <FiPlus className="inline mr-2" />
            Nuevo Producto
          </Button>
        )}
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="w-full md:w-48">
            <input
              type="number"
              placeholder="Precio máximo..."
              value={precioMax}
              onChange={(e) => setPrecioMax(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <Button onClick={handleSearch}>
            <FiSearch className="inline mr-2" />
            Buscar
          </Button>
          <Button variant="secondary" onClick={loadProductos}>
            Limpiar
          </Button>
        </div>
      </div>

      {/* Productos Grid */}
      {productos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No se encontraron productos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((producto) => (
            <ProductoCard
              key={producto.id}
              producto={producto}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Producto Form Modal */}
      {showForm && (
        <ProductoForm
          producto={editingProducto}
          categorias={categorias}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
}

