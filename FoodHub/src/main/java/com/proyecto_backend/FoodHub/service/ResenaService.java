package com.proyecto_backend.FoodHub.service;

import com.proyecto_backend.FoodHub.model.Resena;
import com.proyecto_backend.FoodHub.repository.ResenaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ResenaService {

    @Autowired
    private ResenaRepository resenaRepository;

    // 🔹 Crear o actualizar una reseña
    public Resena guardarResena(Resena resena) {
        return resenaRepository.save(resena);
    }

    // 🔹 Obtener todas las reseñas
    public List<Resena> obtenerTodas() {
        return resenaRepository.findAll();
    }

    // 🔹 Obtener reseña por ID
    public Optional<Resena> obtenerPorId(Long id) {
        return resenaRepository.findById(id);
    }

    // 🔹 Eliminar reseña
    public void eliminarResena(Long id) {
        resenaRepository.deleteById(id);
    }

    // 🔹 Buscar reseñas por producto
    public List<Resena> obtenerPorProducto(Long productoId) {
        return resenaRepository.findByProductoId(productoId);
    }

    // 🔹 Buscar reseñas por usuario
    public List<Resena> obtenerPorUsuario(Long usuarioId) {
        return resenaRepository.findByUsuarioId(usuarioId);
    }

    // 🔹 Buscar reseñas por calificación específica
    public List<Resena> obtenerPorCalificacion(int calificacion) {
        return resenaRepository.findByCalificacion(calificacion);
    }
}
