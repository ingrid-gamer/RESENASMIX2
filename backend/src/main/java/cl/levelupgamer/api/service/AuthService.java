package cl.levelupgamer.api.service;

import cl.levelupgamer.api.dto.AuthRequest;
import cl.levelupgamer.api.dto.AuthResponse;
import cl.levelupgamer.api.dto.RegisterRequest;
import cl.levelupgamer.api.dto.UsuarioDTO;
import cl.levelupgamer.api.exception.ResourceNotFoundException;
import cl.levelupgamer.api.model.Usuario;
import cl.levelupgamer.api.repository.UsuarioRepository;
import cl.levelupgamer.api.security.JwtUtil;
import cl.levelupgamer.api.util.RunValidator;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Locale;

@Service
public class AuthService {
    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthService(UsuarioRepository repository, PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
        this.repository = repository; this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager; this.jwtUtil = jwtUtil;
    }

    public AuthResponse login(AuthRequest request) {
        String correo = request.correo().trim().toLowerCase(Locale.ROOT);
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(correo, request.password()));
        Usuario usuario = repository.findByCorreoIgnoreCase(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return response(usuario);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String correo = request.correo().trim().toLowerCase(Locale.ROOT);
        String run = request.run().trim().toUpperCase(Locale.ROOT);
        if (!RunValidator.isValid(run)) throw new IllegalArgumentException("El RUN no es válido (dígito verificador módulo 11)");
        if (repository.existsByRunIgnoreCase(run)) throw new IllegalArgumentException("El RUN ya está registrado");
        if (repository.existsByCorreoIgnoreCase(correo)) throw new IllegalArgumentException("El correo ya está registrado");
        Usuario usuario = new Usuario();
        usuario.setRun(run);
        usuario.setNombre(request.nombre().trim());
        usuario.setApellidos(request.apellidos().trim());
        usuario.setCorreo(correo);
        usuario.setPassword(passwordEncoder.encode(request.password()));
        usuario.setFechaNacimiento(request.fechaNacimiento());
        usuario.setRegion(request.region());
        usuario.setComuna(request.comuna());
        usuario.setDireccion(request.direccion().trim());
        usuario.setRol("CLIENTE");
        return response(repository.save(usuario));
    }

    @Transactional(readOnly = true)
    public UsuarioDTO me(String correo) {
        return UsuarioDTO.from(repository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado")));
    }

    public AuthResponse refresh(String oldToken) {
        if (oldToken == null || !jwtUtil.validateToken(oldToken)) throw new IllegalArgumentException("Token inválido o expirado");
        String correo = jwtUtil.extractCorreo(oldToken);
        Usuario usuario = repository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return response(usuario);
    }

    private AuthResponse response(Usuario usuario) {
        return new AuthResponse(jwtUtil.generateToken(usuario.getCorreo(), usuario.getRol()),
                "Bearer", jwtUtil.getExpirationSeconds(), UsuarioDTO.from(usuario));
    }
}
