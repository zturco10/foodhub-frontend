package com.proyecto_backend.FoodHub.service;

import com.proyecto_backend.FoodHub.model.Menu;
import com.proyecto_backend.FoodHub.repository.MenuRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuService {

    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    // ✅ Listar todos los menús
    public List<Menu> listarTodos() {
        return menuRepository.findAll();
    }

    // ✅ Buscar por ID
    public Optional<Menu> buscarPorId(Long id) {
        return menuRepository.findById(id);
    }

    // ✅ Buscar por día
    public Menu buscarPorDia(String dia) {
        return menuRepository.findByDia(dia);
    }

    // ✅ Guardar (crear o actualizar)
    public Menu guardar(Menu menu) {
        return menuRepository.save(menu);
    }

    // ✅ Eliminar por ID
    public void eliminar(Long id) {
        menuRepository.deleteById(id);
    }
}
