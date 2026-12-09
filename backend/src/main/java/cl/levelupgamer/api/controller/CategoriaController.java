package cl.levelupgamer.api.controller;

import cl.levelupgamer.api.dto.CategoriaRequestDTO;
import cl.levelupgamer.api.model.Categoria;
import cl.levelupgamer.api.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/categorias")
public class CategoriaController {
    private final CategoriaService service;
    public CategoriaController(CategoriaService service) { this.service = service; }

    @GetMapping @PreAuthorize("hasAnyRole('ADMINISTRADOR','CLIENTE') or isAnonymous()")
    public List<Categoria> findAll() { return service.findAll(); }
    @GetMapping("/{id}") @PreAuthorize("hasAnyRole('ADMINISTRADOR','CLIENTE') or isAnonymous()")
    public Categoria findById(@PathVariable @NonNull Long id) { return service.findById(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) @PreAuthorize("hasRole('ADMINISTRADOR')")
    public Categoria create(@Valid @RequestBody CategoriaRequestDTO request) { return service.create(request); }
    @PutMapping("/{id}") @PreAuthorize("hasRole('ADMINISTRADOR')")
    public Categoria update(@PathVariable @NonNull Long id, @Valid @RequestBody CategoriaRequestDTO request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @PreAuthorize("hasRole('ADMINISTRADOR')")
    public void delete(@PathVariable @NonNull Long id) { service.delete(id); }
}
