package cl.levelupgamer.api.dto;

import cl.levelupgamer.api.model.DetalleBoleta;
import java.math.BigDecimal;

public record DetalleBoletaDTO(Long id, Long productoId, String codigoProducto, String nombre,
                               Integer cantidad, BigDecimal precioUnitario, BigDecimal subtotal) {
    public static DetalleBoletaDTO from(DetalleBoleta detalle) {
        return new DetalleBoletaDTO(detalle.getId(), detalle.getProducto().getId(),
                detalle.getProducto().getCodigoProducto(), detalle.getProducto().getNombre(),
                detalle.getCantidad(), detalle.getPrecioUnitario(), detalle.getSubtotal());
    }
}
