package cl.levelupgamer.api.service;

import cl.levelupgamer.api.dto.CategoriaRequestDTO;
import cl.levelupgamer.api.exception.ResourceNotFoundException;
import cl.levelupgamer.api.model.Categoria;
import cl.levelupgamer.api.repository.CategoriaRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Objects;

@Service
public class CategoriaService {
    private final CategoriaRepository repository;
    public CategoriaService(CategoriaRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public List<Categoria> findAll() { return repository.findAll().stream().sorted((a,b) -> a.getNombre().compareToIgnoreCase(b.getNombre())).toList(); }

    @Transactional(readOnly = true)
    public Categoria findById(@NonNull Long id) { return getEntity(id); }

    @Transactional
    public Categoria create(CategoriaRequestDTO request) {
        if (repository.existsByNombreIgnoreCase(request.nombre().trim())) throw new IllegalArgumentException("La categoría ya existe");
        Categoria categoria = new Categoria();
        apply(categoria, request);
        return repository.save(Objects.requireNonNull(categoria));
    }

    @Transactional
    public Categoria update(@NonNull Long id, CategoriaRequestDTO request) {
        Categoria categoria = getEntity(id);
        repository.findByNombreIgnoreCase(request.nombre().trim()).filter(c -> !c.getId().equals(id))
                .ifPresent(c -> { throw new IllegalArgumentException("La categoría ya existe"); });
        apply(categoria, request);
        return repository.save(categoria);
    }

    @Transactional
    public void delete(@NonNull Long id) {
        Categoria categoria = getEntity(id);
        if (!categoria.getProductos().isEmpty()) throw new IllegalArgumentException("No se puede eliminar una categoría que tiene productos asociados");
        repository.delete(categoria);
    }

    private @NonNull Categoria getEntity(@NonNull Long id) {
        return Objects.requireNonNull(repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada: " + id)));
    }
    private void apply(Categoria categoria, CategoriaRequestDTO request) {
        categoria.setNombre(request.nombre().trim());
        categoria.setDescripcion(request.descripcion());
        categoria.setImagen(request.imagen());
    }
}
