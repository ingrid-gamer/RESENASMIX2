package cl.levelupgamer.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Entity
@Table(name = "PRODUCTO", uniqueConstraints = @UniqueConstraint(name = "uk_producto_codigo", columnNames = "codigo_producto"))
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El código del producto es obligatorio")
    @Size(min = 3, message = "El código debe tener al menos 3 caracteres")
    @Column(name = "codigo_producto", nullable = false, length = 40)
    private String codigoProducto;

    @NotBlank(message = "El nombre es obligatorio")
    @Size(max = 100, message = "El nombre no puede superar 100 caracteres")
    @Column(nullable = false, length = 100)
    private String nombre;

    @Size(max = 500, message = "La descripción no puede superar 500 caracteres")
    @Column(length = 500)
    private String descripcion;

    @NotNull(message = "El precio es obligatorio")
    @DecimalMin(value = "0.00", message = "El precio no puede ser negativo")
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal precio;

    @NotNull(message = "El stock es obligatorio")
    @Min(value = 0, message = "El stock no puede ser negativo")
    @Column(nullable = false)
    private Integer stock;

    @Min(value = 0, message = "El stock crítico no puede ser negativo")
    private Integer stockCritico;

    @Column(length = 2048)
    private String imagen;

    @Column(nullable = false)
    private Boolean enOferta = false;

    @DecimalMin(value = "0.00", message = "El precio de oferta no puede ser negativo")
    @Column(precision = 12, scale = 2)
    private BigDecimal precioOferta;

    @NotNull(message = "La categoría es obligatoria")
    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;

    @Transient
    public boolean isStockBajo() {
        return stockCritico != null && stock != null && stock <= stockCritico;
    }

    @Transient
    public BigDecimal getPrecioFinal() {
        return Boolean.TRUE.equals(enOferta) && precioOferta != null ? precioOferta : precio;
    }
}
