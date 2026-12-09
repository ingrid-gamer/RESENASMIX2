package cl.levelupgamer.api.service;

import cl.levelupgamer.api.dto.ProductoRequestDTO;
import cl.levelupgamer.api.exception.ResourceNotFoundException;
import cl.levelupgamer.api.model.Categoria;
import cl.levelupgamer.api.model.Producto;
import cl.levelupgamer.api.repository.CategoriaRepository;
import cl.levelupgamer.api.repository.ProductoRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Objects;

@Service
public class ProductoService {
    private final ProductoRepository repository;
    private final CategoriaRepository categoriaRepository;
    public ProductoService(ProductoRepository repository, CategoriaRepository categoriaRepository) {
        this.repository = repository; this.categoriaRepository = categoriaRepository;
    }

    @Transactional(readOnly = true) public List<Producto> findAll() { return repository.findAll(); }
    @Transactional(readOnly = true) public Producto findById(@NonNull Long id) { return getEntity(id); }
    @Transactional(readOnly = true) public List<Producto> findByCategoria(@NonNull Long id) {
        if (!categoriaRepository.existsById(id)) throw new ResourceNotFoundException("Categoría no encontrada: " + id);
        return repository.findByCategoriaIdOrderByNombreAsc(id);
    }
    @Transactional(readOnly = true) public List<Producto> findOfertas() { return repository.findByEnOfertaTrueOrderByNombreAsc(); }
    @Transactional(readOnly = true) public List<Producto> findCriticos() { return repository.findProductosCriticos(); }

    @Transactional public Producto create(ProductoRequestDTO request) {
        if (repository.existsByCodigoProductoIgnoreCase(request.codigoProducto().trim())) throw new IllegalArgumentException("El código de producto ya existe");
        Producto producto = new Producto(); apply(producto, request); return repository.save(Objects.requireNonNull(producto));
    }

    @Transactional public Producto update(@NonNull Long id, ProductoRequestDTO request) {
        Producto producto = getEntity(id);
        repository.findByCodigoProductoIgnoreCase(request.codigoProducto().trim()).filter(p -> !p.getId().equals(id))
                .ifPresent(p -> { throw new IllegalArgumentException("El código de producto ya existe"); });
        apply(producto, request); return repository.save(producto);
    }

    @Transactional public void delete(@NonNull Long id) { repository.delete(getEntity(id)); }

    @Transactional(readOnly = true)
    public @NonNull Producto getEntity(@NonNull Long id) {
        return Objects.requireNonNull(repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado: " + id)));
    }

    private void apply(Producto producto, ProductoRequestDTO request) {
        Categoria categoria = categoriaRepository.findById(Objects.requireNonNull(request.categoriaId()))
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada: " + request.categoriaId()));
        if (Boolean.TRUE.equals(request.enOferta())) {
            if (request.precioOferta() == null) throw new IllegalArgumentException("Debes indicar el precio de oferta");
            if (request.precioOferta().compareTo(request.precio()) > 0) throw new IllegalArgumentException("El precio de oferta no puede superar el precio normal");
        }
        producto.setCodigoProducto(request.codigoProducto().trim());
        producto.setNombre(request.nombre().trim());
        producto.setDescripcion(request.descripcion());
        producto.setPrecio(request.precio());
        producto.setStock(request.stock());
        producto.setStockCritico(request.stockCritico());
        producto.setImagen(request.imagen());
        producto.setEnOferta(Boolean.TRUE.equals(request.enOferta()));
        producto.setPrecioOferta(Boolean.TRUE.equals(request.enOferta()) ? request.precioOferta() : null);
        producto.setCategoria(categoria);
    }
}
