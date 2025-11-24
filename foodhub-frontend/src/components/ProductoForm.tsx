import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { productosApi } from '../api/productos';
import Button from './Button';
import Card from './Card';
import type { Producto, Categoria } from '../types';
import { FiX } from 'react-icons/fi';

interface ProductoFormProps {
  producto?: Producto | null;
  categorias: Categoria[];
  onClose: () => void;
}

export default function ProductoForm({ producto, categorias, onClose }: ProductoFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedCategorias, setSelectedCategorias] = useState<number[]>(producto?.categoriaIds || []);
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<Partial<Producto>>();

  useEffect(() => {
    if (producto) {
      setValue('nombre', producto.nombre);
      setValue('precio', producto.precio);
      setValue('descripcion', producto.descripcion);
      setSelectedCategorias(producto.categoriaIds || []);
    }
  }, [producto, setValue]);

  const handleCategoriaChange = (categoriaId: number) => {
    setSelectedCategorias(prev => 
      prev.includes(categoriaId)
        ? prev.filter(id => id !== categoriaId)
        : [...prev, categoriaId]
    );
  };

  const onSubmit = async (data: Partial<Producto>) => {
    setError('');
    setLoading(true);
    try {
      const productoData = { ...data, categoriaIds: selectedCategorias };
      if (producto) {
        await productosApi.update(producto.id, productoData);
      } else {
        await productosApi.create(productoData);
      }
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {producto ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <FiX className="text-2xl" />
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Nombre *
            </label>
            <input
              type="text"
              {...register('nombre', { required: 'El nombre es requerido' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            {errors.nombre && (
              <p className="text-red-500 text-sm mt-1">{errors.nombre.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Precio *
            </label>
            <input
              type="number"
              step="0.01"
              {...register('precio', { 
                required: 'El precio es requerido',
                min: { value: 0, message: 'El precio debe ser mayor a 0' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
            {errors.precio && (
              <p className="text-red-500 text-sm mt-1">{errors.precio.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Descripción
            </label>
            <textarea
              {...register('descripcion')}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Categorías
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {categorias.map((cat) => (
                <label key={cat.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategorias.includes(cat.id)}
                    onChange={() => handleCategoriaChange(cat.id)}
                    className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm">{cat.nombre}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Guardando...' : producto ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

