package cl.levelupgamer.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CategoriaRequestDTO(
        @NotBlank(message = "El nombre de la categoría es obligatorio") @Size(max = 80) String nombre,
        @Size(max = 500) String descripcion,
        @Size(max = 2048) String imagen
) { }
