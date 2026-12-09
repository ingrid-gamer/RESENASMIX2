package cl.levelupgamer.api.dto;

import cl.levelupgamer.api.model.Boleta;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record BoletaDTO(
        Long id, String codigoOrden, String numeroCompra, LocalDateTime fecha,
        Long usuarioId, String nombreCliente, String apellidosCliente, String correoCliente,
        String calle, String departamento, String region, String comuna, String indicaciones,
        BigDecimal subtotal, BigDecimal descuento, BigDecimal total, String estado, List<DetalleBoletaDTO> items
) {
    public static BoletaDTO from(Boleta boleta) {
        String nombre = boleta.getUsuario().getNombre();
        String apellidos = boleta.getUsuario().getApellidos();
        List<DetalleBoletaDTO> items = boleta.getDetalles().stream().map(DetalleBoletaDTO::from).toList();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (DetalleBoletaDTO item : items) {
            subtotal = subtotal.add(item.subtotal());
        }
        return new BoletaDTO(boleta.getId(), boleta.getCodigoOrden(), boleta.getNumeroCompra(), boleta.getFecha(),
                boleta.getUsuario().getId(), nombre, apellidos, boleta.getUsuario().getCorreo(),
                boleta.getCalle(), boleta.getDepartamento(), boleta.getRegion(), boleta.getComuna(),
                boleta.getIndicaciones(), subtotal,
                boleta.getDescuento(), boleta.getTotal(), boleta.getEstado(),
                items);
    }
}
