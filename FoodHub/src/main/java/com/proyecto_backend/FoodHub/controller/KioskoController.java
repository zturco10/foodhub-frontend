package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Kiosko;
import com.proyecto_backend.FoodHub.service.KioskoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kioskos")
@CrossOrigin(origins = "*") // Permite peticiones desde cualquier origen (útil para el frontend)
public class KioskoController {

    private final KioskoService kioskoService;

    public KioskoController(KioskoService kioskoService) {
        this.kioskoService = kioskoService;
    }

    // ✅ Listar todos los kioskos
    @GetMapping
    public ResponseEntity<List<Kiosko>> listarTodos() {
        List<Kiosko> kioskos = kioskoService.listarTodos();
        return ResponseEntity.ok(kioskos);
    }

    // ✅ Buscar kiosko por ID
    @GetMapping("/{id}")
    public ResponseEntity<Kiosko> obtenerPorId(@PathVariable Long id) {
        return kioskoService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Buscar kiosko por nombre
    @GetMapping("/nombre/{nombre}")
    public ResponseEntity<Kiosko> obtenerPorNombre(@PathVariable String nombre) {
        Kiosko kiosko = kioskoService.buscarPorNombre(nombre);
        if (kiosko != null) {
            return ResponseEntity.ok(kiosko);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ Crear un nuevo kiosko
    @PostMapping
    public ResponseEntity<Kiosko> crear(@RequestBody Kiosko kiosko) {
        Kiosko nuevoKiosko = kioskoService.guardar(kiosko);
        return ResponseEntity.ok(nuevoKiosko);
    }

    // ✅ Actualizar kiosko existente
    @PutMapping("/{id}")
    public ResponseEntity<Kiosko> actualizar(@PathVariable Long id, @RequestBody Kiosko kiosko) {
        return kioskoService.buscarPorId(id)
                .map(k -> {
                    k.setNombre(kiosko.getNombre());
                    k.setUbicacion(kiosko.getUbicacion());
                    k.setHorario(kiosko.getHorario());
                    k.setDescripcion(kiosko.getDescripcion());
                    k.setProductos(kiosko.getProductos());
                    Kiosko actualizado = kioskoService.guardar(k);
                    return ResponseEntity.ok(actualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Eliminar kiosko por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        return kioskoService.buscarPorId(id)
                .map(k -> {
                    kioskoService.eliminar(id);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
