package com.proyecto_backend.FoodHub.security;

import com.proyecto_backend.FoodHub.dto.AuthRequest;
import com.proyecto_backend.FoodHub.model.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody Usuario usuario) {
        return authService.register(usuario);
    }

    @PostMapping("/login")
    public String login(@RequestBody AuthRequest request) {
        return authService.authenticate(request.getCorreo(), request.getContrasena());
    }
}
