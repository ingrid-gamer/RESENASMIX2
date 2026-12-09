package cl.levelupgamer.api.service;

import cl.levelupgamer.api.dto.UsuarioDTO;
import cl.levelupgamer.api.dto.UsuarioRequestDTO;
import cl.levelupgamer.api.exception.ResourceNotFoundException;
import cl.levelupgamer.api.model.Usuario;
import cl.levelupgamer.api.repository.UsuarioRepository;
import cl.levelupgamer.api.util.RunValidator;
import org.springframework.lang.NonNull;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.Set;

@Service
public class UsuarioService {
    private static final Set<String> ROLES = Set.of("ADMINISTRADOR", "VENDEDOR", "CLIENTE");
    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository repository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<UsuarioDTO> findAll() { return repository.findAll().stream().map(UsuarioDTO::from).toList(); }

    @Transactional(readOnly = true)
    public UsuarioDTO findById(@NonNull Long id) { return UsuarioDTO.from(getEntity(id)); }

    @Transactional
    public UsuarioDTO create(UsuarioRequestDTO request) {
        validateRun(request.run());
        validateCorreo(request.correo());
        validateRole(request.rol());
        if (request.password() == null || request.password().length() < 4 || request.password().length() > 10)
            throw new IllegalArgumentException("La contraseña debe tener entre 4 y 10 caracteres");
        if (repository.existsByRunIgnoreCase(request.run())) throw new IllegalArgumentException("El RUN ya está registrado");
        if (repository.existsByCorreoIgnoreCase(request.correo())) throw new IllegalArgumentException("El correo ya está registrado");
        Usuario usuario = new Usuario();
        apply(usuario, request);
        usuario.setPassword(passwordEncoder.encode(request.password()));
        return UsuarioDTO.from(repository.save(Objects.requireNonNull(usuario)));
    }

    @Transactional
    public UsuarioDTO update(@NonNull Long id, UsuarioRequestDTO request) {
        Usuario usuario = getEntity(id);
        validateRun(request.run());
        validateCorreo(request.correo());
        validateRole(request.rol());
        repository.findByCorreoIgnoreCase(request.correo()).filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> { throw new IllegalArgumentException("El correo ya está registrado"); });
        if (repository.existsByRunIgnoreCase(request.run()) && !usuario.getRun().equalsIgnoreCase(request.run()))
            throw new IllegalArgumentException("El RUN ya está registrado");
        apply(usuario, request);
        if (request.password() != null && !request.password().isBlank()) {
            if (request.password().length() < 4 || request.password().length() > 10)
                throw new IllegalArgumentException("La contraseña debe tener entre 4 y 10 caracteres");
            usuario.setPassword(passwordEncoder.encode(request.password()));
        }
        return UsuarioDTO.from(repository.save(usuario));
    }

    @Transactional
    public void delete(@NonNull Long id) { repository.delete(getEntity(id)); }

    @Transactional(readOnly = true)
    public @NonNull Usuario getEntity(@NonNull Long id) {
        return Objects.requireNonNull(repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + id)));
    }

    private void apply(Usuario usuario, UsuarioRequestDTO request) {
        usuario.setRun(request.run().toUpperCase(Locale.ROOT));
        usuario.setNombre(request.nombre().trim());
        usuario.setApellidos(request.apellidos().trim());
        usuario.setCorreo(request.correo().trim().toLowerCase(Locale.ROOT));
        usuario.setFechaNacimiento(request.fechaNacimiento());
        usuario.setRegion(request.region());
        usuario.setComuna(request.comuna());
        usuario.setDireccion(request.direccion().trim());
        usuario.setRol(request.rol().toUpperCase(Locale.ROOT));
    }

    private void validateRun(String run) {
        if (!RunValidator.isValid(run)) throw new IllegalArgumentException("El RUN no es válido (dígito verificador módulo 11)");
    }
    private void validateCorreo(String correo) {
        if (correo == null || !correo.matches("(?i)^[A-Z0-9._%+-]+@(duoc\\.cl|profesor\\.duoc\\.cl|gmail\\.com)$"))
            throw new IllegalArgumentException("El correo debe usar @duoc.cl, @profesor.duoc.cl o @gmail.com");
    }
    private void validateRole(String role) {
        if (role == null || !ROLES.contains(role.toUpperCase(Locale.ROOT))) throw new IllegalArgumentException("Rol no válido");
    }
}
