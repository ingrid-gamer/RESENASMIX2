package cl.levelupgamer.api.dto;

import cl.levelupgamer.api.model.Usuario;
import java.time.LocalDate;

public record UsuarioDTO(
        Long id, String run, String nombre, String apellidos, String correo,
        LocalDate fechaNacimiento, String region, String comuna, String direccion, String rol
) {
    public static UsuarioDTO from(Usuario usuario) {
        return new UsuarioDTO(usuario.getId(), usuario.getRun(), usuario.getNombre(), usuario.getApellidos(),
                usuario.getCorreo(), usuario.getFechaNacimiento(), usuario.getRegion(), usuario.getComuna(),
                usuario.getDireccion(), usuario.getRol());
    }
}
