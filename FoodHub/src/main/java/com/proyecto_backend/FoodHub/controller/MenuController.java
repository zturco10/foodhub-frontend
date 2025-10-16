package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Menu;
import com.proyecto_backend.FoodHub.service.MenuService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/menus")
@CrossOrigin(origins = "*")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<Menu> listarMenus() {
        return menuService.listarTodos();
    }

    @GetMapping("/{id}")
    public Optional<Menu> obtenerPorId(@PathVariable Long id) {
        return menuService.buscarPorId(id);
    }

    @PostMapping
    public Menu crearMenu(@RequestBody Menu menu) {
        return menuService.guardar(menu);
    }

    @DeleteMapping("/{id}")
    public void eliminarMenu(@PathVariable Long id) {
        menuService.eliminar(id);
    }
}
