package cl.levelupgamer.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AuthRequest(
        @NotBlank(message = "El correo es obligatorio") @Email @Size(max = 100)
        @Pattern(regexp = "(?i)^[A-Z0-9._%+-]+@(duoc\\.cl|profesor\\.duoc\\.cl|gmail\\.com)$", message = "Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com") String correo,
        @NotBlank(message = "La contraseña es obligatoria")
        @Size(min = 4, max = 10, message = "La contraseña debe tener entre 4 y 10 caracteres") String password
) { }
