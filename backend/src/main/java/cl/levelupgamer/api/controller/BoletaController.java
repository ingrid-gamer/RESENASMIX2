package cl.levelupgamer.api.controller;

import cl.levelupgamer.api.dto.BoletaDTO;
import cl.levelupgamer.api.dto.BoletaRequestDTO;
import cl.levelupgamer.api.service.BoletaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/boletas")
public class BoletaController {
    private final BoletaService service;
    public BoletaController(BoletaService service) { this.service = service; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED) @PreAuthorize("hasAnyRole('ADMINISTRADOR','CLIENTE')")
    public BoletaDTO create(Authentication authentication, @Valid @RequestBody BoletaRequestDTO request) {
        return service.create(authentication.getName(), request);
    }
    @GetMapping @PreAuthorize("hasAnyRole('ADMINISTRADOR','VENDEDOR')")
    public List<BoletaDTO> findAll() { return service.findAll(); }
    @GetMapping("/mis-compras") @PreAuthorize("hasAnyRole('ADMINISTRADOR','CLIENTE')")
    public List<BoletaDTO> findMine(Authentication authentication) { return service.findMine(authentication.getName()); }
    @GetMapping("/{id}") @PreAuthorize("hasAnyRole('ADMINISTRADOR','VENDEDOR')")
    public BoletaDTO findById(@PathVariable @NonNull Long id) { return service.findById(id); }
}
