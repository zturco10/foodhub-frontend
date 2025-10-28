package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Menu;
import com.proyecto_backend.FoodHub.service.MenuService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menus")
@CrossOrigin(origins = "*") // permite peticiones desde el frontend
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    // ✅ Listar todos los menús
    @GetMapping
    public ResponseEntity<List<Menu>> listarTodos() {
        List<Menu> menus = menuService.listarTodos();
        return ResponseEntity.ok(menus);
    }

    // ✅ Buscar por ID
    @GetMapping("/{id}")
    public ResponseEntity<Menu> obtenerPorId(@PathVariable Long id) {
        return menuService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Buscar por día
    @GetMapping("/dia/{dia}")
    public ResponseEntity<Menu> obtenerPorDia(@PathVariable String dia) {
        Menu menu = menuService.buscarPorDia(dia);
        if (menu != null) {
            return ResponseEntity.ok(menu);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ Crear nuevo menú
    @PostMapping
    public ResponseEntity<Menu> crear(@RequestBody Menu menu) {
        Menu nuevo = menuService.guardar(menu);
        return ResponseEntity.ok(nuevo);
    }

    // ✅ Actualizar menú existente
    @PutMapping("/{id}")
    public ResponseEntity<Menu> actualizar(@PathVariable Long id, @RequestBody Menu menu) {
        return menuService.buscarPorId(id)
                .map(m -> {
                    m.setTipo(menu.getTipo());
                    m.setDia(menu.getDia());
                    m.setPrecio(menu.getPrecio());
                    m.setProductos(menu.getProductos());
                    Menu actualizado = menuService.guardar(m);
                    return ResponseEntity.ok(actualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Eliminar menú
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return menuService.buscarPorId(id)
                .map(m -> {
                    menuService.eliminar(id);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
