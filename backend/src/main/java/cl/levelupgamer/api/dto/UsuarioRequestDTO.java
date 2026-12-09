package cl.levelupgamer.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record UsuarioRequestDTO(
        @NotBlank(message = "El RUN es obligatorio") @Pattern(regexp = "(?i)^[0-9]{6,8}[0-9k]$") String run,
        @NotBlank(message = "El nombre es obligatorio") @Size(max = 50) String nombre,
        @NotBlank(message = "Los apellidos son obligatorios") @Size(max = 100) String apellidos,
        @NotBlank(message = "El correo es obligatorio") @Email @Size(max = 100)
        @Pattern(regexp = "(?i)^[A-Z0-9._%+-]+@(duoc\\.cl|profesor\\.duoc\\.cl|gmail\\.com)$") String correo,
        @Pattern(regexp = "^$|^.{4,10}$", message = "La contraseña debe tener entre 4 y 10 caracteres") String password,
        LocalDate fechaNacimiento,
        @Size(max = 100) String region,
        @Size(max = 100) String comuna,
        @NotBlank(message = "La dirección es obligatoria") @Size(max = 300) String direccion,
        @NotBlank(message = "El rol es obligatorio") String rol
) { }
