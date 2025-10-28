package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.dto.KioskoDTO; // Importar DTO
import com.proyecto_backend.FoodHub.service.KioskoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/kioskos")
@CrossOrigin(origins = "*")
public class KioskoController {

    private final KioskoService kioskoService;

    public KioskoController(KioskoService kioskoService) {
        this.kioskoService = kioskoService;
    }

    @GetMapping
    @PreAuthorize("permitAll()") // ✅ AÑADIDO (Cualquiera puede ver la lista)
    public ResponseEntity<List<KioskoDTO>> listarTodos() {
        List<KioskoDTO> kioskos = kioskoService.listarTodos();
        return ResponseEntity.ok(kioskos);
    }

    @GetMapping("/{id}")
    @PreAuthorize("permitAll()") // ✅ AÑADIDO (Cualquiera puede ver un kiosko)
    public ResponseEntity<KioskoDTO> obtenerPorId(@PathVariable Long id) {
        return kioskoService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/nombre/{nombre}")
    @PreAuthorize("permitAll()") // ✅ AÑADIDO (Cualquiera puede buscar)
    public ResponseEntity<KioskoDTO> obtenerPorNombre(@PathVariable String nombre) {
        KioskoDTO kiosko = kioskoService.buscarPorNombre(nombre);
        if (kiosko != null) {
            return ResponseEntity.ok(kiosko);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')") // (Este ya estaba)
    public ResponseEntity<KioskoDTO> crear(@RequestBody KioskoDTO kioskoDTO) {
        KioskoDTO nuevoKiosko = kioskoService.guardar(kioskoDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevoKiosko);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'KIOSKERO')") // ✅ AÑADIDO (Admin o Kioskero pueden actualizar)
    public ResponseEntity<KioskoDTO> actualizar(@PathVariable Long id, @RequestBody KioskoDTO kioskoDTO) {
        // NOTA: Para un 'KIOSKERO', idealmente añadiríamos en el 'service'
        // una validación para que solo pueda editar SU kiosko.
        // Por ahora, la seguridad de roles está aplicada.

        kioskoDTO.setId(id); // Asignamos el ID de la URL al DTO
        KioskoDTO actualizado = kioskoService.guardar(kioskoDTO);
        return ResponseEntity.ok(actualizado);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')") // ✅ AÑADIDO (Solo Admin puede borrar)
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        kioskoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}