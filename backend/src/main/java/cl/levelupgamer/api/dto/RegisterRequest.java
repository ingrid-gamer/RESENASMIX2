package cl.levelupgamer.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record RegisterRequest(
        @NotBlank(message = "El RUN es obligatorio")
        @Pattern(regexp = "(?i)^[0-9]{6,8}[0-9k]$", message = "El RUN debe tener entre 7 y 9 caracteres, sin puntos ni guion") String run,
        @NotBlank(message = "El nombre es obligatorio") @Size(max = 50) String nombre,
        @NotBlank(message = "Los apellidos son obligatorios") @Size(max = 100) String apellidos,
        @NotBlank(message = "El correo es obligatorio") @Email @Size(max = 100)
        @Pattern(regexp = "(?i)^[A-Z0-9._%+-]+@(duoc\\.cl|profesor\\.duoc\\.cl|gmail\\.com)$", message = "Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com") String correo,
        @NotBlank(message = "La contraseña es obligatoria") @Size(min = 4, max = 10, message = "La contraseña debe tener entre 4 y 10 caracteres") String password,
        LocalDate fechaNacimiento,
        @Size(max = 100) String region,
        @Size(max = 100) String comuna,
        @NotBlank(message = "La dirección es obligatoria") @Size(max = 300) String direccion
) { }
