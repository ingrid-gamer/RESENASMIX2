package cl.levelupgamer.api.service;

import cl.levelupgamer.api.dto.BoletaDTO;
import cl.levelupgamer.api.dto.BoletaRequestDTO;
import cl.levelupgamer.api.dto.CompraLineaRequestDTO;
import cl.levelupgamer.api.exception.ResourceNotFoundException;
import cl.levelupgamer.api.model.Boleta;
import cl.levelupgamer.api.model.DetalleBoleta;
import cl.levelupgamer.api.model.Producto;
import cl.levelupgamer.api.model.Usuario;
import cl.levelupgamer.api.repository.BoletaRepository;
import cl.levelupgamer.api.repository.ProductoRepository;
import cl.levelupgamer.api.repository.UsuarioRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class BoletaService {
    private final BoletaRepository boletaRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProductoRepository productoRepository;

    public BoletaService(BoletaRepository boletaRepository, UsuarioRepository usuarioRepository,
                         ProductoRepository productoRepository) {
        this.boletaRepository = boletaRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
    }

    @Transactional
    public BoletaDTO create(String correo, BoletaRequestDTO request) {
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        Boleta boleta = new Boleta();
        boleta.setCodigoOrden("ORDER" + UUID.randomUUID().toString().replace("-", "").substring(0, 10).toUpperCase());
        boleta.setNumeroCompra("#PENDIENTE-" + UUID.randomUUID().toString().substring(0, 8));
        boleta.setFecha(LocalDateTime.now());
        boleta.setUsuario(usuario);
        boleta.setCalle(request.calle().trim());
        boleta.setDepartamento(request.departamento());
        boleta.setRegion(request.region().trim());
        boleta.setComuna(request.comuna().trim());
        boleta.setIndicaciones(request.indicaciones());
        boleta.setEstado("PENDIENTE");

        BigDecimal total = BigDecimal.ZERO;
        List<DetalleBoleta> detalles = new ArrayList<>();
        for (CompraLineaRequestDTO item : request.items()) {
            Producto producto = productoRepository.findByIdForUpdate(item.productoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado: " + item.productoId()));
            if (producto.getStock() < item.cantidad()) {
                throw new IllegalArgumentException("Stock insuficiente para " + producto.getNombre()
                        + ". Disponible: " + producto.getStock());
            }
            BigDecimal unitario = producto.getPrecioFinal();
            BigDecimal subtotal = unitario.multiply(BigDecimal.valueOf(item.cantidad()));
            producto.setStock(producto.getStock() - item.cantidad());
            DetalleBoleta detalle = new DetalleBoleta();
            detalle.setBoleta(boleta);
            detalle.setProducto(producto);
            detalle.setCantidad(item.cantidad());
            detalle.setPrecioUnitario(unitario);
            detalle.setSubtotal(subtotal);
            detalles.add(detalle);
            total = total.add(subtotal);
        }
        BigDecimal descuento = "LEVELUP10".equalsIgnoreCase(request.codigoCupon())
                ? total.multiply(new BigDecimal("0.10")).setScale(0, java.math.RoundingMode.HALF_UP)
                : BigDecimal.ZERO;
        boleta.setDescuento(descuento);
        boleta.setTotal(total.subtract(descuento));
        boleta.setDetalles(detalles);
        boleta.setEstado("EXITOSA");
        Boleta saved = boletaRepository.save(boleta);
        String datePart = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
        saved.setNumeroCompra("#" + datePart + String.format("%05d", saved.getId()));
        saved = boletaRepository.save(saved);
        return BoletaDTO.from(saved);
    }

    @Transactional(readOnly = true)
    public List<BoletaDTO> findAll() {
        return boletaRepository.findAllByOrderByFechaDesc().stream().map(BoletaDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public List<BoletaDTO> findMine(String correo) {
        Usuario usuario = usuarioRepository.findByCorreoIgnoreCase(correo)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return boletaRepository.findByUsuarioIdOrderByFechaDesc(usuario.getId()).stream().map(BoletaDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public List<BoletaDTO> findByUsuarioId(@NonNull Long usuarioId) {
        if (!usuarioRepository.existsById(usuarioId)) throw new ResourceNotFoundException("Usuario no encontrado: " + usuarioId);
        return boletaRepository.findByUsuarioIdOrderByFechaDesc(usuarioId).stream().map(BoletaDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public BoletaDTO findById(@NonNull Long id) {
        Boleta boleta = boletaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Boleta no encontrada: " + id));
        return BoletaDTO.from(boleta);
    }
}
