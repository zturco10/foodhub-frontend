package com.proyecto_backend.FoodHub.repository;

import com.proyecto_backend.FoodHub.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public class ProductoRepository extends JpaRepository<Producto,Long> {
    public Producto findByNombre(String nombre);
}
