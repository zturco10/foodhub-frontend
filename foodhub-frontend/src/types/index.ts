export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: 'CLIENTE' | 'KIOSKERO' | 'ADMIN';
}

export interface AuthRequest {
  correo: string;
  contrasena: string;
}

export interface AuthResponse {
  token: string;
}

export interface UsuarioRegisterDTO {
  nombre: string;
  correo: string;
  contrasena: string;
  rol: 'CLIENTE' | 'KIOSKERO' | 'ADMIN';
}

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  vendedorId?: number;
  categoriaIds?: number[];
  menuId?: number;
  kioskoIds?: number[];
}

export interface Categoria {
  id: number;
  nombre: string;
}

export interface Kiosko {
  id: number;
  nombre: string;
  ubicacion: string;
  horario: string;
  descripcion: string;
  productoIds?: number[];
}

export interface Menu {
  id: number;
  tipo: 'ECONOMICO' | 'ESTUDIANTIL' | 'EJECUTIVO' | 'SALUDABLE';
  dia: string;
  precio: number;
  productoIds?: number[];
}

export interface Resena {
  id: number;
  calificacion: number;
  comentario: string;
  productoId: number;
  usuarioId: number;
  fechaCreacion?: string;
}


