package cl.levelupgamer.api.controller;

import cl.levelupgamer.api.dto.ProductoRequestDTO;
import cl.levelupgamer.api.model.Producto;
import cl.levelupgamer.api.service.ProductoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/productos")
public class ProductoController {
    private final ProductoService service;
    public ProductoController(ProductoService service) { this.service = service; }

    @GetMapping public List<Producto> findAll(@RequestParam(required = false) Long categoriaId) {
        return categoriaId == null ? service.findAll() : service.findByCategoria(categoriaId);
    }
    @GetMapping("/ofertas") public List<Producto> ofertas() { return service.findOfertas(); }
    @GetMapping("/criticos") @PreAuthorize("hasRole('ADMINISTRADOR')")
    public List<Producto> criticos() { return service.findCriticos(); }
    @GetMapping("/{id}") public Producto findById(@PathVariable @NonNull Long id) { return service.findById(id); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED) @PreAuthorize("hasRole('ADMINISTRADOR')")
    public Producto create(@Valid @RequestBody ProductoRequestDTO request) { return service.create(request); }
    @PutMapping("/{id}") @PreAuthorize("hasRole('ADMINISTRADOR')")
    public Producto update(@PathVariable @NonNull Long id, @Valid @RequestBody ProductoRequestDTO request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @PreAuthorize("hasRole('ADMINISTRADOR')")
    public void delete(@PathVariable @NonNull Long id) { service.delete(id); }
}
