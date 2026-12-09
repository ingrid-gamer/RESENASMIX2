package cl.levelupgamer.api.controller;

import cl.levelupgamer.api.dto.BoletaDTO;
import cl.levelupgamer.api.dto.UsuarioDTO;
import cl.levelupgamer.api.dto.UsuarioRequestDTO;
import cl.levelupgamer.api.service.BoletaService;
import cl.levelupgamer.api.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/usuarios")
public class UsuarioController {
    private final UsuarioService usuarioService;
    private final BoletaService boletaService;
    public UsuarioController(UsuarioService usuarioService, BoletaService boletaService) {
        this.usuarioService = usuarioService; this.boletaService = boletaService;
    }
    @GetMapping public List<UsuarioDTO> findAll() { return usuarioService.findAll(); }
    @GetMapping("/{id}") public UsuarioDTO findById(@PathVariable @NonNull Long id) { return usuarioService.findById(id); }
    @GetMapping("/{id}/compras") public List<BoletaDTO> compras(@PathVariable @NonNull Long id) { return boletaService.findByUsuarioId(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public UsuarioDTO create(@Valid @RequestBody UsuarioRequestDTO request) { return usuarioService.create(request); }
    @PutMapping("/{id}") public UsuarioDTO update(@PathVariable @NonNull Long id, @Valid @RequestBody UsuarioRequestDTO request) { return usuarioService.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable @NonNull Long id) { usuarioService.delete(id); }
}
