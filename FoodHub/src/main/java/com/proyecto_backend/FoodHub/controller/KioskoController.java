package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Kiosko;
import com.proyecto_backend.FoodHub.service.KioskoService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/kioskos")
@CrossOrigin(origins = "*")
public class KioskoController {

    private final KioskoService kioskoService;

    public KioskoController(KioskoService kioskoService) {
        this.kioskoService = kioskoService;
    }

    @GetMapping
    public List<Kiosko> listarKioskos() {
        return kioskoService.listarTodos();
    }

    @GetMapping("/{id}")
    public Optional<Kiosko> obtenerPorId(@PathVariable Long id) {
        return kioskoService.buscarPorId(id);
    }

    @PostMapping
    public Kiosko crearKiosko(@RequestBody Kiosko kiosko) {
        return kioskoService.guardar(kiosko);
    }

    @DeleteMapping("/{id}")
    public void eliminarKiosko(@PathVariable Long id) {
        kioskoService.eliminar(id);
    }
}
