import { Link } from 'react-router-dom';
import type { Producto } from '../types';
import { FiShoppingCart, FiEdit, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

interface ProductoCardProps {
  producto: Producto;
  onDelete?: (id: number) => void;
  onEdit?: (producto: Producto) => void;
}

export default function ProductoCard({ producto, onDelete, onEdit }: ProductoCardProps) {
  const { isAuthenticated } = useAuth();
  const canEdit = isAuthenticated;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{producto.nombre}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{producto.descripcion}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-orange-600">
          S/ {producto.precio.toFixed(2)}
        </span>
        <div className="flex items-center space-x-2">
          {canEdit && onEdit && (
            <button
              onClick={() => onEdit(producto)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
              title="Editar"
            >
              <FiEdit />
            </button>
          )}
          {canEdit && onDelete && (
            <button
              onClick={() => onDelete(producto.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded transition"
              title="Eliminar"
            >
              <FiTrash2 />
            </button>
          )}
          <Link
            to={`/productos/${producto.id}`}
            className="p-2 text-orange-600 hover:bg-orange-50 rounded transition"
            title="Ver detalles"
          >
            <FiShoppingCart />
          </Link>
        </div>
      </div>
    </div>
  );
}

