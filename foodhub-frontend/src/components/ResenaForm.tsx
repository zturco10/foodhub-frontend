import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { resenasApi } from '../api/resenas';
import Button from './Button';
import Card from './Card';
import type { Resena, Producto } from '../types';
import { FiX, FiStar } from 'react-icons/fi';

interface ResenaFormProps {
  resena?: Resena | null;
  productos: Producto[];
  onClose: () => void;
}

export default function ResenaForm({ resena, productos, onClose }: ResenaFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [calificacion, setCalificacion] = useState(resena?.calificacion || 0);
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<Partial<Resena>>();

  useEffect(() => {
    if (resena) {
      setValue('calificacion', resena.calificacion);
      setValue('comentario', resena.comentario);
      setValue('productoId', resena.productoId);
      setCalificacion(resena.calificacion);
    }
  }, [resena, setValue]);

  const onSubmit = async (data: Partial<Resena>) => {
    setError('');
    setLoading(true);
    try {
      const resenaData = { ...data, calificacion };
      if (resena) {
        await resenasApi.update(resena.id, resenaData);
      } else {
        await resenasApi.create(resenaData);
      }
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar la reseña');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {resena ? 'Editar Reseña' : 'Nueva Reseña'}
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
          {!resena && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Producto *
              </label>
              <select
                {...register('productoId', { required: 'El producto es requerido' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Selecciona un producto</option>
                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre}
                  </option>
                ))}
              </select>
              {errors.productoId && (
                <p className="text-red-500 text-sm mt-1">{errors.productoId.message}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Calificación *
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setCalificacion(star)}
                  className="focus:outline-none"
                >
                  <FiStar
                    className={`text-3xl ${
                      star <= calificacion
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-gray-600">{calificacion}/5</span>
            </div>
            <input
              type="hidden"
              {...register('calificacion', { required: 'La calificación es requerida' })}
              value={calificacion}
            />
            {errors.calificacion && (
              <p className="text-red-500 text-sm mt-1">{errors.calificacion.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Comentario *
            </label>
            <textarea
              {...register('comentario', { required: 'El comentario es requerido' })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Escribe tu opinión sobre el producto..."
            />
            {errors.comentario && (
              <p className="text-red-500 text-sm mt-1">{errors.comentario.message}</p>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || calificacion === 0}>
              {loading ? 'Guardando...' : resena ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}


