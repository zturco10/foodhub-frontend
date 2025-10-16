package com.proyecto_backend.FoodHub.repository;

import com.proyecto_backend.FoodHub.model.Usuario;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public class UsuarioRepository extends JpaRepository<Usuario, Long> {
    public Usuario findByCorreo(String correo);

    abstract Example<? extends Usuario> Id(Long id) {
        return null;
    }
}
