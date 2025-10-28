package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Resena;
import com.proyecto_backend.FoodHub.service.ResenaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resenas")
@CrossOrigin(origins = "*")
public class ResenaController {

    @Autowired
    private ResenaService resenaService;

    // 🔹 Crear reseña
    @PostMapping
    public ResponseEntity<Resena> crearResena(@RequestBody Resena resena) {
        return ResponseEntity.ok(resenaService.guardarResena(resena));
    }

    // 🔹 Obtener todas las reseñas
    @GetMapping
    public ResponseEntity<List<Resena>> obtenerTodas() {
        return ResponseEntity.ok(resenaService.obtenerTodas());
    }

    // 🔹 Obtener reseña por ID
    @GetMapping("/{id}")
    public ResponseEntity<Resena> obtenerPorId(@PathVariable Long id) {
        return resenaService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Obtener reseñas por producto
    @GetMapping("/producto/{productoId}")
    public ResponseEntity<List<Resena>> obtenerPorProducto(@PathVariable Long productoId) {
        return ResponseEntity.ok(resenaService.obtenerPorProducto(productoId));
    }

    // 🔹 Obtener reseñas por usuario
    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<Resena>> obtenerPorUsuario(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(resenaService.obtenerPorUsuario(usuarioId));
    }

    // 🔹 Obtener reseñas por calificación
    @GetMapping("/calificacion/{valor}")
    public ResponseEntity<List<Resena>> obtenerPorCalificacion(@PathVariable int valor) {
        return ResponseEntity.ok(resenaService.obtenerPorCalificacion(valor));
    }

    // 🔹 Actualizar reseña
    @PutMapping("/{id}")
    public ResponseEntity<Resena> actualizarResena(@PathVariable Long id, @RequestBody Resena nuevaResena) {
        return resenaService.obtenerPorId(id)
                .map(resenaExistente -> {
                    resenaExistente.setComentario(nuevaResena.getComentario());
                    resenaExistente.setCalificacion(nuevaResena.getCalificacion());
                    return ResponseEntity.ok(resenaService.guardarResena(resenaExistente));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Eliminar reseña
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarResena(@PathVariable Long id) {
        resenaService.eliminarResena(id);
        return ResponseEntity.noContent().build();
    }
}
