package com.proyecto_backend.FoodHub.service;

import com.proyecto_backend.FoodHub.model.Kiosko;
import com.proyecto_backend.FoodHub.repository.KioskoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class KioskoService {

    private final KioskoRepository kioskoRepository;

    public KioskoService(KioskoRepository kioskoRepository) {
        this.kioskoRepository = kioskoRepository;
    }

    public List<Kiosko> listarTodos() {
        return kioskoRepository.findAll();
    }

    public Optional<Kiosko> buscarPorId(Long id) {
        return kioskoRepository.findById(id);
    }

    public Kiosko guardar(Kiosko kiosko) {
        return kioskoRepository.save(kiosko);
    }

    public void eliminar(Long id) {
        kioskoRepository.deleteById(id);
    }

    public Kiosko buscarPorNombre(String nombre) {
        return kioskoRepository.findByNombre(nombre);
    }
}
