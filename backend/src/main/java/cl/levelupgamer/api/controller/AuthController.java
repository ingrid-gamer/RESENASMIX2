package cl.levelupgamer.api.controller;

import cl.levelupgamer.api.dto.AuthRequest;
import cl.levelupgamer.api.dto.AuthResponse;
import cl.levelupgamer.api.dto.RegisterRequest;
import cl.levelupgamer.api.dto.UsuarioDTO;
import cl.levelupgamer.api.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService service;
    public AuthController(AuthService service) { this.service = service; }

    @PostMapping("/login") public AuthResponse login(@Valid @RequestBody AuthRequest request) { return service.login(request); }
    @PostMapping("/register") public AuthResponse register(@Valid @RequestBody RegisterRequest request) { return service.register(request); }

    @GetMapping("/me")
    @PreAuthorize("!hasRole('VENDEDOR')")
    public UsuarioDTO me(Authentication authentication) { return service.me(authentication.getName()); }

    @PostMapping("/refresh")
    public AuthResponse refresh(HttpServletRequest request) {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        String token = header != null && header.startsWith("Bearer ") ? header.substring(7).trim() : null;
        return service.refresh(token);
    }
}
