package com.proyecto_backend.FoodHub.service;

import com.proyecto_backend.FoodHub.model.Categoria;
import com.proyecto_backend.FoodHub.repository.CategoriaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public CategoriaService(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    // ✅ Listar todas las categorías
    public List<Categoria> listarTodas() {
        return categoriaRepository.findAll();
    }

    // ✅ Buscar categoría por ID
    public Optional<Categoria> buscarPorId(Long id) {
        return categoriaRepository.findById(id);
    }

    // ✅ Buscar categoría por nombre
    public Categoria buscarPorNombre(String nombre) {
        return categoriaRepository.findByNombre(nombre);
    }

    // ✅ Guardar o actualizar categoría
    public Categoria guardar(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    // ✅ Eliminar categoría por ID
    public void eliminar(Long id) {
        categoriaRepository.deleteById(id);
    }
}
