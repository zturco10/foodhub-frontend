package com.proyecto_backend.FoodHub.controller;

import com.proyecto_backend.FoodHub.model.Resena;
import com.proyecto_backend.FoodHub.service.ResenaService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/resenas")
@CrossOrigin(origins = "*")
public class ResenaController {

    private final ResenaService resenaService;

    public ResenaController(ResenaService resenaService) {
        this.resenaService = resenaService;
    }

    @GetMapping
    public List<Resena> listarResenas() {
        return resenaService.listarTodos();
    }

    @GetMapping("/{id}")
    public Optional<Resena> obtenerPorId(@PathVariable Long id) {
        return resenaService.buscarPorId(id);
    }

    @PostMapping
    public Resena crearResena(@RequestBody Resena resena) {
        return resenaService.guardar(resena);
    }

    @DeleteMapping("/{id}")
    public void eliminarResena(@PathVariable Long id) {
        resenaService.eliminar(id);
    }

    @GetMapping("/producto/{productoId}")
    public List<Resena> obtenerPorProducto(@PathVariable Long productoId) {
        return resenaService.buscarPorProducto(productoId);
    }
    
    @GetMapping("/usuario/{usuarioId}")
    public List<Resena> obtenerPorUsuario(@PathVariable Long usuarioId) {
        return resenaService.buscarPorUsuario(usuarioId);
    }
}
