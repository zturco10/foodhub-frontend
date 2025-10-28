package com.proyecto_backend.FoodHub.service;

import com.proyecto_backend.FoodHub.dto.ProductoDTO;
import com.proyecto_backend.FoodHub.exception.ResourceNotFoundException;
import com.proyecto_backend.FoodHub.model.*;
import com.proyecto_backend.FoodHub.repository.*;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final UsuarioRepository usuarioRepository;
    private final CategoriaRepository categoriaRepository;
    private final MenuRepository menuRepository;
    // KioskoRepository no es necesario aquí para guardar,
    // porque Kiosko es el dueño de la relación N:M.

    public ProductoService(ProductoRepository productoRepository, UsuarioRepository usuarioRepository, CategoriaRepository categoriaRepository, MenuRepository menuRepository) {
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
        this.menuRepository = menuRepository;
    }

    public List<ProductoDTO> listarTodos() {
        return productoRepository.findAll().stream()
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    public ProductoDTO buscarPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + id));
        return convertirADTO(producto);
    }

    public ProductoDTO guardar(ProductoDTO dto) {
        Producto producto;
        if (dto.getId() != null) {
            producto = productoRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con ID: " + dto.getId()));
        } else {
            producto = new Producto();
        }

        producto.setNombre(dto.getNombre());
        producto.setPrecio(dto.getPrecio());
        producto.setDescripcion(dto.getDescripcion());

        // Asignar Vendedor (Usuario)
        if (dto.getVendedorId() != null) {
            Usuario vendedor = usuarioRepository.findById(dto.getVendedorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Vendedor no encontrado con ID: " + dto.getVendedorId()));
            producto.setVendedor(vendedor);
        }

        // Asignar Categorías (N:M)
        if (dto.getCategoriaIds() != null && !dto.getCategoriaIds().isEmpty()) {
            List<Categoria> categorias = categoriaRepository.findAllById(dto.getCategoriaIds());
            producto.setCategorias(categorias);
        } else {
            producto.setCategorias(Collections.emptyList());
        }

        // Asignar a un Menú (Opcional)
        if (dto.getMenuId() != null) {
            Menu menu = menuRepository.findById(dto.getMenuId())
                    .orElseThrow(() -> new ResourceNotFoundException("Menú no encontrado con ID: " + dto.getMenuId()));
            producto.setMenu(menu);
        } else {
            producto.setMenu(null);
        }

        // La relación con Kiosko se maneja desde KioskoService, no aquí.

        Producto guardado = productoRepository.save(producto);
        return convertirADTO(guardado);
    }

    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new ResourceNotFoundException("No se puede eliminar. Producto no existe con ID: " + id);
        }
        productoRepository.deleteById(id);
    }

    public ProductoDTO buscarPorNombre(String nombre) {
        Producto producto = productoRepository.findByNombre(nombre);
        if (producto == null) {
            throw new ResourceNotFoundException("Producto no encontrado con nombre: " + nombre);
        }
        return convertirADTO(producto);
    }

    // --- Helper de Conversión ---
    private ProductoDTO convertirADTO(Producto producto) {
        ProductoDTO dto = new ProductoDTO();
        dto.setId(producto.getId());
        dto.setNombre(producto.getNombre());
        dto.setPrecio(producto.getPrecio());
        dto.setDescripcion(producto.getDescripcion());

        if (producto.getVendedor() != null) {
            dto.setVendedorId(producto.getVendedor().getId());
        }
        if (producto.getMenu() != null) {
            dto.setMenuId(producto.getMenu().getId());
        }
        if (producto.getCategorias() != null) {
            dto.setCategoriaIds(producto.getCategorias().stream()
                    .map(Categoria::getId)
                    .collect(Collectors.toList()));
        }
        if (producto.getKioskos() != null) {
            dto.setKioskoIds(producto.getKioskos().stream()
                    .map(Kiosko::getId)
                    .collect(Collectors.toList()));
        }
        return dto;
    }
}