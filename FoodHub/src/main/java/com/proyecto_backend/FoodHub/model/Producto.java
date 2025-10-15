package com.proyecto_backend.FoodHub.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "Productos")

public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nombre;
    private double precio;

    @ManyToMany(mappedBy = "productos", cascade = CascadeType.ALL)
    private List<Kiosko> kioskos = new ArrayList<>();

    @ManyToOne
    private Usuario vendedor;

    @ManyToMany
    private List<Categoria> categorias = new ArrayList<>();
}
