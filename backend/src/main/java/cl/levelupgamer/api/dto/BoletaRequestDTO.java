package cl.levelupgamer.api.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;
import java.util.List;

public record BoletaRequestDTO(
        @NotBlank(message = "La calle y número son obligatorios") @Size(max = 200) String calle,
        @Size(max = 100) String departamento,
        @NotBlank(message = "La región es obligatoria") @Size(max = 100) String region,
        @NotBlank(message = "La comuna es obligatoria") @Size(max = 100) String comuna,
        @Size(max = 500) String indicaciones,
        @Pattern(regexp = "(?i)^$|^LEVELUP10$", message = "Cupón no válido") String codigoCupon,
        @NotEmpty(message = "El carrito no puede estar vacío") List<@Valid CompraLineaRequestDTO> items
) { }
