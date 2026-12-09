package cl.levelupgamer.api.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record ProductoRequestDTO(
        @NotBlank(message = "El código del producto es obligatorio") @Size(min = 3, max = 40) String codigoProducto,
        @NotBlank(message = "El nombre es obligatorio") @Size(max = 100) String nombre,
        @Size(max = 500) String descripcion,
        @NotNull(message = "El precio es obligatorio") @DecimalMin("0.00") BigDecimal precio,
        @NotNull(message = "El stock es obligatorio") @Min(0) Integer stock,
        @Min(0) Integer stockCritico,
        @Size(max = 2048) String imagen,
        Boolean enOferta,
        @DecimalMin("0.00") BigDecimal precioOferta,
        @NotNull(message = "La categoría es obligatoria") Long categoriaId
) { }
