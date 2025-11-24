import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiLogOut, FiUser } from 'react-icons/fi';

import Button from './Button';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Productos', href: '/productos' },
  { label: 'Kioskos', href: '/kioskos' },
  { label: 'Menús', href: '/menus' },
  { label: 'Reseñas', href: '/resenas' },
];

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-base-200 bg-base-100/70 backdrop-blur">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="btn btn-ghost gap-2 text-2xl font-black text-primary">
          <FiShoppingBag className="text-3xl" />
          FoodHub
        </Link>

        <div className="hidden items-center gap-2 text-sm font-medium lg:flex">
          {navItems.map(item => (
            <Link
              key={item.href}
              to={item.href}
              className="btn btn-ghost btn-sm text-base-content hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
                <div className="bg-primary text-primary-content rounded-full">
                  <FiUser />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu dropdown-content menu-sm z-[1] mt-3 w-56 rounded-box bg-base-100 p-3 shadow"
              >
                <li className="text-xs font-semibold text-base-content/70">Sesión activa</li>
                <li className="text-sm font-medium">{user?.correo}</li>
                {user?.rol && <li className="text-xs uppercase text-primary">{user.rol}</li>}
                <li className="mt-2">
                  <button onClick={handleLogout} className="btn btn-error btn-sm text-white">
                    <FiLogOut />
                    Salir
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn btn-ghost btn-sm">
              Iniciar Sesión
            </Link>
            <Button className="hidden lg:inline-flex" onClick={() => navigate('/register')}>
              Crear cuenta
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}

